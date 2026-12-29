// Public resources only. Never send accounts, user searches, answers or cookies.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {clips} from '../app/lessons.ts'
import {catalogs,official} from '../app/catalog.ts'
import {papers,keyUrl,appealUrl} from '../app/papers.ts'
import {questionPage} from '../app/resources.ts'

const hosts=new Set(['noticias.sorocaba.sp.gov.br','arquivos.qconcursos.com','recursoshumanos.sorocaba.sp.gov.br','www.concursosfcc.com.br','www.pciconcursos.com.br','www.qconcursos.com','www.tecconcursos.com.br','www.youtube.com'])
// Baseline verified against the numbered booklets, answer key, appeals and notice.
// A document change requires review before replacing an expected digest.
const expected=new Map(Object.entries({
 "https://arquivos.qconcursos.com/prova/arquivo_gabarito/89657/vunesp-2022-prefeitura-de-sorocaba-sp-analista-de-sistemas-i-gabarito.pdf": "f52988356aa9f9855a696e3aeb038a563c9d513865d2bad5c30435829da09ee3",
 "https://noticias.sorocaba.sp.gov.br/wp-content/uploads/2022/06/noticias.sorocaba.sp.gov.br-3006-14-de-junho-de-2022-edital-de-divulgacao-analise-de-recurso-e-classificacao-previa-concurso-publico-01-2022-1.pdf": "5ee73386c247d25d3e407f1eb7b295b368ce09bc1e52c43a1920cfe345d43837",
 "https://noticias.sorocaba.sp.gov.br/wp-content/uploads/2026/12/4101-18-DE-DEZEMBRO-DE-2026-Edital-no-02_2026-Abertura-de-Inscricoes.pdf": "a74a25ef1953925cdb29018f74839f4a22d15f87b4849ebce89c713086cb701e",
 "https://arquivos.qconcursos.com/prova/arquivo_prova/89657/vunesp-2022-prefeitura-de-sorocaba-sp-analista-de-sistemas-i-prova.pdf": "5f77c8e8c76f534c4c3276d0f11d8068bf3476d6272c5e4904927f28aa94b90a",
 "https://arquivos.qconcursos.com/prova/arquivo_prova/89655/vunesp-2022-prefeitura-de-sorocaba-sp-telefonista-atendente-prova.pdf": "687e82572004b267d366359ee5f4e7c9239b4d6785ab2c3fb97340f867ee43a7",
 "https://arquivos.qconcursos.com/prova/arquivo_prova/89656/vunesp-2022-prefeitura-de-sorocaba-sp-auditor-fiscal-de-tributos-municipais-prova.pdf": "0b6e34a0c71117d7fe867737aa8f1f439d01fa854c0442aebb4a0952e39b9fe9"
}))
const docUrls=[official,appealUrl,keyUrl,...Object.values(papers).map(rows=>rows[0].source.url.split('#')[0])]
const portalUrls=[...new Set([...Object.values(catalogs).flat().map(questionPage),...Array.from(readFileSync('app/views.tsx','utf8').matchAll(/["'](https:\/\/[^"'?]+)["']/g),m=>m[1])].filter(Boolean))]
const resources=[...docUrls.map(url=>({url,kind:'pdf'})),...portalUrls.map(url=>({url,kind:'portal'})),...clips.map(({id})=>({id,kind:'youtube',url:'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v='+id+'&format=json'}))]
async function inspect({url,kind,id}){
 const t=performance.now()
 const u=new URL(url)
 if(u.protocol!=='https:'||!hosts.has(u.hostname)||u.username||u.password||u.port)throw Error('Origem não prevista')
 const state=(result,code=0,details={})=>({...details,kind,target:id??url,code,result,ms:Math.round(performance.now()-t)})
 let res
 try{
  res=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(14000),credentials:'omit'})
  const c=res.status
  if(c>=300&&c<400){
   const dest=new URL(res.headers.get('location')||url,url)
   return state(dest.protocol==='https:'&&dest.href!==url?'revisar-redirecionamento':'redirecionamento-invalido',c)
  }
  if(c===401||c===403||c===451)return state('restrito',c,id?{note:'privacidade ou incorporação a confirmar'}:{})
  if(c===404||c===410)return state('ausente-na-consulta',c)
  if(c===429||c>=500)return state('temporario',c)
  if(!res.ok)return state('inconclusivo',c)
  if(id){
   const meta=await res.json()
   if(meta.type!=='video'||meta.provider_name!=='YouTube'||!meta.html?.includes('/embed/'+id))return state('incorporacao-inconclusiva',c)
   const clip=clips.find(v=>v.id===id)
   const normalize=s=>s?.normalize('NFC').trim()
   const changed=normalize(meta.author_name)!==normalize(clip.channel)||normalize(meta.title)!==normalize(clip.title)
   return state('metadados',c,{changed})
  }
  if(kind==='pdf'){
   const digest=createHash('sha256')
   let size=0,prefix=Buffer.alloc(0)
   for await(const chunk of res.body){
    size+=chunk.length
    if(size>16*1024*1024)return state('limite-de-tamanho',c)
    if(prefix.length<5)prefix=Buffer.concat([prefix,chunk.subarray(0,5-prefix.length)])
    digest.update(chunk)
   }
   if(prefix.toString()!=='%PDF-')return state('conteudo-invalido',c)
   const sha256=digest.digest('hex')
   return state(expected.get(url)===sha256?'pdf':'documento-alterado',c,{sha256,size})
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
  let result=await inspect(item)
  if(result.result==='inconclusivo'||result.code>=500){
   await new Promise(resolve=>setTimeout(resolve,1200))
   result={...await inspect(item),first:result}
  }
  results.push(result)
  await new Promise(resolve=>setTimeout(resolve,300))
 }
}))
const counts=Object.create(null)
for(const r of results)counts[r.result]=(counts[r.result]??0)+1
mkdirSync('outputs',{recursive:true})
writeFileSync('outputs/links.audit.json',JSON.stringify({counts,results:results.sort((a,b)=>a.target.localeCompare(b.target))},null,2))
console.log(counts)
const changed=results.filter(r=>r.changed)
if(changed.length)console.warn('::warning::Conferir mudança de título ou canal em '+changed.length+' vídeos.')
if(!counts.metadados||!counts.pdf)process.exitCode=1
if(results.some(r=>!['metadados','pdf','http'].includes(r.result)))console.warn('Revisar outputs/links.audit.json. HTTP e oEmbed não comprovam reprodução. Sem remoção automática.')
if(results.some(r=>['documento-alterado','limite-de-tamanho','ausente-na-consulta','redirecionamento-invalido','conteudo-invalido'].includes(r.result)))process.exitCode=1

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
if(availability.status==='inconclusivo')console.warn('::warning::Não foi possível classificar a disponibilidade da homologação.')
console.log('Homologação',availability)
writeFileSync('outputs/availability.audit.json',JSON.stringify(availability))
