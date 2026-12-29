// Public resources only. Never send accounts, user searches, answers or cookies.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {clips} from '../app/lessons.ts'
import {catalogs,official} from '../app/catalog.ts'
import {papers,keyUrl,appealUrl} from '../app/papers.ts'
import {questionPage} from '../app/resources.ts'

const hosts=new Set(['noticias.sorocaba.sp.gov.br','arquivos.qconcursos.com','recursoshumanos.sorocaba.sp.gov.br','www.concursosfcc.com.br','www.pciconcursos.com.br','www.qconcursos.com','www.tecconcursos.com.br','www.youtube.com'])
const docUrls=[official,appealUrl,keyUrl,...Object.values(papers).map(rows=>rows[0].source.url.split('#')[0])]
const portalUrls=[...new Set([...Object.values(catalogs).flat().map(questionPage),...Array.from(readFileSync('app/views.tsx','utf8').matchAll(/href="(https:\/\/[^"]+)"/g),m=>m[1])].filter(Boolean))]
const resources=[...docUrls.map(url=>({url,kind:'pdf'})),...portalUrls.map(url=>({url,kind:'portal'})),...clips.map(({id})=>({id,kind:'youtube',url:'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v='+id+'&format=json'}))]
async function inspect({url,kind,id}){
 const t=performance.now()
 const u=new URL(url)
 if(u.protocol!=='https:'||!hosts.has(u.hostname)||u.username||u.password||u.port)throw Error('Origem não prevista')
 const state=(result,code=0)=>({kind,target:id??url,code,result,ms:Math.round(performance.now()-t)})
 let res
 try{
  res=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(14000),credentials:'omit'})
  const c=res.status
  if(c>=300&&c<400){
   const dest=new URL(res.headers.get('location')||url,url)
   return state(dest.protocol==='https:'&&dest.href!==url?'revisar-redirecionamento':'redirecionamento-invalido',c)
  }
  if(c===401||c===403||c===451)return state('restrito',c)
  if(c===404||c===410)return state('ausente-na-consulta',c)
  if(c===429||c>=500)return state('temporario',c)
  if(!res.ok)return state('inconclusivo',c)
  if(id){
   const meta=await res.json()
   return state(meta.type==='video'&&meta.provider_name==='YouTube'&&meta.html?.includes('/embed/'+id)?'metadados':'incorporacao-inconclusiva',c)
  }
  if(kind==='pdf'){
   const reader=res.body.getReader()
   const {value}=await reader.read()
   await reader.cancel()
   return state(value&&new TextDecoder().decode(value.slice(0,5))==='%PDF-'?'pdf':'conteudo-invalido',c)
  }
  return state('http',c)
 }catch{return state('inconclusivo')}
 finally{await res?.body?.cancel().catch(()=>{})}
}
const results=[]
let cursor=0
await Promise.all(Array.from({length:4},async()=>{
 while(cursor<resources.length){
  const item=resources[cursor++]
  results.push(await inspect(item))
  await new Promise(resolve=>setTimeout(resolve,300))
 }
}))
const counts=Object.create(null)
for(const r of results)counts[r.result]=(counts[r.result]??0)+1
mkdirSync('outputs',{recursive:true})
writeFileSync('outputs/links.audit.json',JSON.stringify({counts,results:results.sort((a,b)=>a.target.localeCompare(b.target))},null,2))
console.log(counts)
if(results.some(r=>!['metadados','pdf','http'].includes(r.result)))console.warn('Revisar outputs/links.audit.json. HTTP e oEmbed não comprovam reprodução. Sem remoção automática.')
if(results.some(r=>['ausente-na-consulta','redirecionamento-invalido','conteudo-invalido'].includes(r.result)))process.exitCode=1

// Only report access to the login barrier as restricted. Do not follow a sign-in redirect.
const statusURL='https://trilha90-homologacao.solarjewel128.chatgpt.site/'
const start=performance.now()
let availability={status:'inconclusivo'}
try{
 const res=await fetch(statusURL,{redirect:'manual',credentials:'omit',signal:AbortSignal.timeout(15000)})
 const body=res.status===200?await res.text():''
 const status=res.status===200&&body.includes('trilha-portable')?'html':
  [301,302,303,307,308,401,403].includes(res.status)?'restrito':res.status>=500?'falha':'inconclusivo'
 availability={status,code:res.status,ms:Math.round(performance.now()-start)}
 if(status==='falha')process.exitCode=1
}catch{console.warn('Sem resposta verificável da homologação')}
console.log('Homologação',availability)
writeFileSync('outputs/availability.audit.json',JSON.stringify(availability))
