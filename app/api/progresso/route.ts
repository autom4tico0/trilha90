import { getChatGPTUser } from "../../chatgpt-auth";
import { env } from "cloudflare:workers";
export const dynamic = "force-dynamic";
const reply=(o:unknown,status=200)=>Response.json(o,{status,headers:{"Cache-Control":"private, no-store"}});
export async function GET() {
 const user=await getChatGPTUser();
 if(!user) return reply({local:true},401);
 const row=await env.DB!.prepare('SELECT data,version FROM progress WHERE owner=?').bind(user.userId).first<{data:string,version:number}>();
 return reply({data:row?JSON.parse(row.data):null,version:row?.version||0});
}
export async function POST(req:Request) {
 const user=await getChatGPTUser();
 if(!user) return reply({},401);
 if(req.headers.get("x-trilha")!=="app" || !req.headers.get('content-type')?.startsWith('application/json'))return reply({},403);
 const body=await req.text();
 if(new TextEncoder().encode(body).length>1800000)return reply({},413);
 const {data,version}=JSON.parse(body);
 if (!Number.isSafeInteger(version) || version<0 || !Array.isArray(data?.plans) || !data.plans.length) return reply({},400);
 const serialized=JSON.stringify(data);
 const ret=version===0?
    await env.DB!.prepare('INSERT OR IGNORE INTO progress(owner,data,version) VALUES(?,?,1)').bind(user.userId,serialized).run():
    await env.DB!.prepare('UPDATE progress SET data=?, version=version+1 WHERE owner=? AND version=?').bind(serialized,user.userId,version).run();
 return ret.meta.changes===1?reply({version:version+1}):reply({conflict:true},409);
}
