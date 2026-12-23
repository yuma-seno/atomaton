const S="/home/runner/work/atomaton/atomaton/.github/atomaton-runtime/tools/mcp/shell.ts";
const p=Bun.spawn(["bun","run",S],{stdin:"pipe",stdout:"pipe",stderr:"ignore",env:{...process.env}});
const waits=new Map<number,(v:any)=>void>(); let buf="";
(async()=>{const d=new TextDecoder();for await(const c of p.stdout){buf+=d.decode(c,{stream:true});let i;while((i=buf.indexOf("\n"))>=0){const m=JSON.parse(buf.slice(0,i));buf=buf.slice(i+1);waits.get(m.id)?.(m);}}})();
let id=0; const rpc=(method:string,params:any)=>new Promise<any>(r=>{waits.set(++id,r);p.stdin.write(JSON.stringify({jsonrpc:"2.0",id,method,params})+"\n");p.stdin.flush();});
const rss=()=>{try{return require("fs").readFileSync(`/proc/${p.pid}/status`,"utf8").match(/VmRSS:\s+(\d+ kB)/)![1]}catch{return "dead"}};
const run=async(command:string,t:number,limit=60)=>{const s=Date.now();const r=await Promise.race([rpc("tools/call",{name:"bash",arguments:{command,timeout_seconds:t}}),Bun.sleep(limit*1000).then(()=>null)]);
 let o="NO ANSWER";if(r){const x=r.result.content[0].text;try{const j=JSON.parse(x);o=`${j.status} ${j.exit_code} stdout=${j.stdout.length} ${j.note??""}`}catch{o=x.slice(0,200)}}
 console.log(JSON.stringify(command),((Date.now()-s)/1000).toFixed(1)+"s",o,"rss",rss())};
await rpc("initialize",{protocolVersion:"2024-11-05",capabilities:{},clientInfo:{name:"d",version:"1"}});
for(const c of (await import(process.argv[2]!)).default){await run(c[0],c[1],c[2]);await run("echo after",5,20);}
p.kill(9);process.exit(0);
