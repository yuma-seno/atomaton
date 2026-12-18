#!/usr/bin/env node
import fs from 'node:fs'; import readline from 'node:readline';
const log=process.env.FAKE_LOG||'/tmp/atomaton-workspace/acp/log.jsonl';
const rl=readline.createInterface({input:process.stdin});
const send=o=>process.stdout.write(JSON.stringify(o)+'\n');
let n=0;
rl.on('line',l=>{let m;try{m=JSON.parse(l)}catch{return}
 fs.appendFileSync(log,JSON.stringify({method:m.method,len:l.length,params:m.params})+'\n');
 if(m.id===undefined||!m.method)return;
 if(m.method==='initialize')return send({jsonrpc:'2.0',id:m.id,result:{protocolVersion:1,agentCapabilities:{promptCapabilities:{image:true,embeddedContext:true}},authMethods:[]}});
 if(m.method==='session/new')return send({jsonrpc:'2.0',id:m.id,result:{sessionId:'s'+(++n)}});
 if(m.method==='session/prompt'){const sid=m.params.sessionId;
  send({jsonrpc:'2.0',method:'session/update',params:{sessionId:sid,update:{sessionUpdate:'agent_message_chunk',content:{type:'text',text:(process.env.FAKE_TEXT||'SUMMARY or done.')}}}});
  return send({jsonrpc:'2.0',id:m.id,result:{stopReason:'end_turn',usage:{inputTokens:Number(process.env.FAKE_TOKENS||190000),outputTokens:5,totalTokens:190005}}});}
 send({jsonrpc:'2.0',id:m.id,result:{}});});
