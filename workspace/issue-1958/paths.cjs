const {nodes}=require('./cg.cjs');const fs=require('fs');
const R=new Set();for(const l of fs.readFileSync(__dirname+'/reads.txt','utf8').split('\n')){const m=l.match(/^(\S+):\d+ (\S+) \|(.*)/);if(m&&!/"(POST|PATCH|DELETE|PUT)"|--method DELETE|mutation/.test(m[3]))R.add(m[1]+':'+m[2])}
const key=o=>o.file+':'+o.name;
const eps=process.argv.slice(2);
for(const e of eps){const roots=[...nodes.values()].filter(o=>o.file===e);if(!roots.length){console.log('NOFILE',e);continue}
 const par=new Map(roots.map(r=>[r,null]));const q=[...roots];
 while(q.length){const c=q.shift();for(const t of c.out)if(!par.has(t)){par.set(t,c);q.push(t)}}
 console.log('## '+e);
 for(const [o] of par)if(R.has(key(o))){let ch=[],x=o;while(x){ch.unshift(x.name);x=par.get(x)}console.log('  '+o.name+'@'+o.line+' <- '+ch.slice(0,-1).join('>'))}}
