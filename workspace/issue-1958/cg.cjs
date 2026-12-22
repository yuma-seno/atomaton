const ts=require('/home/runner/work/atomaton/atomaton/node_modules/typescript');const fs=require('fs'),path=require('path');
process.chdir('/home/runner/work/atomaton/atomaton/src');
const walkd=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?(e.name==='testing'||e.name==='content'?[]:walkd(path.join(d,e.name))):/\.ts$/.test(e.name)&&!/\.test\.ts|\.d\.ts/.test(e.name)?[path.join(d,e.name)]:[]);
const files=walkd('.').map(f=>path.resolve(f));
const p=ts.createProgram(files,{allowImportingTsExtensions:true,noEmit:true,module:99,target:99,moduleResolution:100,types:[]});const tc=p.getTypeChecker();
const rel=f=>path.relative(process.cwd(),f);
const nodes=new Map();const decl2=new Map();
for(const sf of p.getSourceFiles()){if(!files.includes(sf.fileName))continue;
 const top={name:'<top>',file:rel(sf.fileName),line:1,out:new Set(),reads:[]};nodes.set(top.file+':<top>',top);decl2.set(sf,top);
 const v=n=>{let name,d=n;
  if(ts.isFunctionDeclaration(n)&&n.name)name=n.name.text;
  else if(ts.isVariableDeclaration(n)&&ts.isSourceFile(n.parent.parent.parent))name=n.name.getText();
  if(name){const l=sf.getLineAndCharacterOfPosition(n.getStart()).line+1;const o={name,file:rel(sf.fileName),line:l,out:new Set(),reads:[]};nodes.set(o.file+':'+name,o);decl2.set(n,o);}
  ts.forEachChild(n,v)};v(sf);}
for(const sf of p.getSourceFiles()){if(!files.includes(sf.fileName))continue;
 const v=(n,cur)=>{if(decl2.has(n))cur=decl2.get(n);
  if(ts.isImportDeclaration(n)||ts.isExportDeclaration(n))return;
  if(ts.isIdentifier(n)){let s=ts.isShorthandPropertyAssignment(n.parent)?tc.getShorthandAssignmentValueSymbol(n.parent):tc.getSymbolAtLocation(n);
   if(s&&s.flags&ts.SymbolFlags.Alias)s=tc.getAliasedSymbol(s);
   const d=s&&s.valueDeclaration;const t=d&&decl2.get(d);if(t&&t!==cur&&n.parent!==d)cur.out.add(t);
   if(/^(gh|ghAs|ghRead|ghReadAs|ghJson|ghPaginated|ghJsonPaged|ghGraphql|ghGraphqlRead|ghBytes)$/.test(n.text)&&cur.file!=='adapters/github/gh.ts'){
     const par=n.parent;const l=sf.getLineAndCharacterOfPosition(n.getStart()).line+1;
     let txt=(ts.isCallExpression(par)&&par.expression===n?par.getText():'(ref) '+par.getText()).replace(/\s+/g,' ').slice(0,130);
     cur.reads.push({l,fn:n.text,txt})}}
  ts.forEachChild(n,c=>v(c,cur))};v(sf,decl2.get(sf));}
module.exports={nodes};
