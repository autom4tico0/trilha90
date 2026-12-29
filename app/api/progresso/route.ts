import { validState } from '../../validate-state'
import { getChatGPTUser } from "../../chatgpt-auth";
import { env } from "cloudflare:workers";
export const dynamic = "force-dynamic";
const reply=(o:unknown,status=200)=>Response.json(o,{status,headers:{"Cache-Control":"private, no-store"}});
// Bind pending device edits to the same signed-in account without storing
// the identifier in the browser. Existing clients can still post v1 data.
async function accountKey(id:string) {
 const digest=await crypto.subtle.digest("SHA-256", new TextEncoder().encode("trilha90/"+id));
 return Array.from(new Uint8Array(digest), b=>b.toString(16).padStart(2,"0")).join("");
}
export async function GET() {
 const user=await getChatGPTUser();
 if(!user) return reply({local:true},401);
 const row=await env.DB!.prepare('SELECT data,version FROM progress WHERE owner=?').bind(user.userId).first<{data:string,version:number}>();
 return reply({account:await accountKey(user.userId),data:row?JSON.parse(row.data):null,version:row?.version||0});
}
export async function POST(req:Request) {
 const user=await getChatGPTUser();
 if(!user) return reply({},401);
 if(req.headers.get("x-trilha")!=="app" || req.headers.get('sec-fetch-site')==='cross-site' ||
    req.headers.get('content-type')?.split(';',1)[0].trim().toLowerCase()!=='application/json')return reply({},403);
 // Drain the request before replying, without buffering more than the D1 budget.
 const reader=req.body?.getReader()
 if(!reader)return reply({},400)
 const decoder=new TextDecoder()
 let size=0,body=''
 while(true){
  const {done,value}=await reader.read()
  if(done)break
  size+=value.byteLength
  if(size<=1800000)body+=decoder.decode(value,{stream:true})
 }
 if(size>1800000)return reply({},413)
 body+=decoder.decode()
 let payload
 try{payload=JSON.parse(body)}catch{return reply({},400)}
 if(!payload||typeof payload!=='object')return reply({},400)
 const {data,version,account}=payload;
 if(account!==undefined && account!==await accountKey(user.userId))return reply({conflict:true},409);
 if (!Number.isSafeInteger(version) || version<0 || !validState(data)) return reply({},400);
 const serialized=JSON.stringify(data);
 const ret=version===0?
    await env.DB!.prepare('INSERT OR IGNORE INTO progress(owner,data,version) VALUES(?,?,1)').bind(user.userId,serialized).run():
    await env.DB!.prepare('UPDATE progress SET data=?, version=version+1 WHERE owner=? AND version=?').bind(serialized,user.userId,version).run();
 return ret.meta.changes===1?reply({version:version+1}):reply({conflict:true},409);
}
