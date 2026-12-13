import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
const [, , url, expr] = process.argv;
const port = 9800 + Math.floor(Math.random() * 100);
const chrome = spawn("chromium", ["--headless=new","--no-sandbox","--disable-gpu","--hide-scrollbars",
  `--remote-debugging-port=${port}`,`--user-data-dir=${mkdtempSync("/tmp/cdp-")}`,"--window-size=1440,1200","about:blank"],{stdio:"ignore"});
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
let ws,id=0;const pending=new Map();
const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}))});
for(let i=0;i<60;i++){try{const t=await(await fetch(`http://127.0.0.1:${port}/json`)).json();const p=t.find(t=>t.type==="page");if(p){ws=new WebSocket(p.webSocketDebuggerUrl);break}}catch{}await sleep(250)}
await new Promise(r=>ws.onopen=r);
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id))pending.get(m.id)(m.result??m.error)};
await send("Page.enable");await send("Page.navigate",{url});await sleep(800);
const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});
console.log(JSON.stringify(r?.result?.value ?? r, null, 1));
ws.close();chrome.kill();
