import assert from 'node:assert/strict'
import test from 'node:test'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {readFileSync} from 'node:fs'
import {unzipSync} from 'fflate'
import {fresh,summarize,schedule} from '../app/engine.ts'
import {names,PREF,catalogs} from '../app/catalog.ts'
import {papers,paperInfo} from '../app/papers.ts'
import {LIMIT,startExam,pause,optionOrder,finishExam} from '../app/simulations.ts'
import {clips,byTopic,recommendations,pendingVideos,groupedErrors} from '../app/lessons.ts'
import {VideoLesson} from '../app/video.tsx'
import {weekPatch,weekProgress,availability,distribute,order,totalMinutes} from '../app/weekly.ts'
import {encodeProgress,decodeProgress} from '../app/storage.ts'
import {cleanCopy} from '../app/copy-site.tsx'
const day='2026-12-28'
const plan=k=>fresh(names[k],PREF,k)
const saved=p=>decodeProgress(JSON.parse(JSON.stringify(encodeProgress({plans:[p],active:p.id,user:'Teste',shared:[]})))).plans[0]
for(const [job,topics] of Object.entries(catalogs)){
 test(job+' | prova real, blocos, relógio, retomada e correção',()=>{
  const pool=papers[job],base=plan(job),at=+new Date(day+'T12:00:00Z')
  const p=startExam(base,at)
  assert.equal(new Set(p.draft.ids).size,50)
  for(const [i,q] of pool.entries()){
   assert.equal(q.id,p.draft.ids[i]);assert.equal(q.source.n,i+1);assert.equal(q.source.job,job)
   assert.ok(q.source.url.startsWith('https://')&&q.source.key.startsWith('https://'))
   assert.deepEqual(optionOrder(q.id,14),[0,1,2,3,4]);assert.ok(q.answer>=0&&q.answer<=4)
  }
  p.draft.picks=pool.map(q=>q.answer)
  p.draft.picks[0]=(pool[0].answer+1)%5
  p.draft.picks[49]=-1
  const id=p.draft.id
  assert.deepEqual(recommendations(p,'p1'),[])
  p.draft=pause(p.draft,at+60000)
  assert.deepEqual(recommendations(saved(p),'p1'),[])
  const result=finishExam(saved(p),id,day,at+120000)
  const r=result.exams[0]
  assert.equal(r.seconds,60);assert.equal(r.general,paperInfo[job].general-1)
  assert.equal(r.correct,48);assert.equal(r.empty,1)
  assert.deepEqual(groupedErrors(result.attempts,result),[['p1',1]])
  assert.equal(weekProgress(result,day).done,1)
  assert.deepEqual(saved(result),JSON.parse(JSON.stringify(result)))
  assert.equal(finishExam(result,id,day),result)
  const timed=startExam(result,at)
  assert.ok(finishExam(timed,timed.draft.id,day,at+LIMIT).exams.at(-1).expired)
 })
 test(job+' | 40h para 20h, descanso, saldo e histórico',()=>{
  const p=plan(job)
  assert.equal(totalMinutes(availability(p)),630)
  Object.assign(p,weekPatch(distribute(2400,order)))
  p.sessions.push({id:'1',day,topic:'p1',kind:'Estudo',min:320})
  const next=saved({...p,...weekPatch(distribute(1200,[1,2,3,4,5]))})
  assert.equal(weekProgress(next,day).remaining,880)
  const agenda=schedule(next,summarize(next,topics),day)
  assert.equal(agenda.slots[0].tasks.length,1)
  assert.equal(agenda.slots[5].tasks.length,0)
  const pending=agenda.slots.slice(0,7).flatMap(s=>s.tasks).filter(t=>!t.done)
  assert.ok(pending.reduce((n,t)=>n+t.min,0)<=880)
  assert.equal(weekProgress(next,'2027-01-03').done,320)
  assert.equal(weekProgress(next,'2027-01-04').done,0)
  assert.equal(totalMinutes(availability(p)),2400)
  const reduced={...next,...weekPatch([0,30,45,0,0,60,0])}
  assert.equal(weekProgress(reduced,day).remaining,0)
  assert.equal(schedule(reduced,summarize(reduced,topics),day).slots.slice(0,7).flatMap(s=>s.tasks).length,1)
 })
}
test('catálogo, variação, falhas, sem pista e sem reprodução automática',()=>{
 assert.equal(new Set(clips.map(v=>v.id)).size,clips.length)
 assert.ok(clips.every(c=>/^[\w-]{11}$/.test(c.id)&&c.channel&&c.title))
 const p=plan('tel'),topic=catalogs.tel.find(t=>t.id==='p6')
 const a={id:'x',question:papers.tel[14].id,topic:topic.id,n:1,ok:0,day,pick:0}
 const markup=attempt=>renderToStaticMarkup(createElement(VideoLesson,{attempt,p,topic,change:()=>{}}))
 assert.equal(markup({...a,pick:-1}),'');assert.equal(markup({...a,ok:1}),'')
 p.attempts.push(a)
 assert.match(markup(a),/Ver aula aqui/);assert.doesNotMatch(markup(a),/iframe/)
 const first=recommendations(p,topic.id,a)[0].id
 p.attempts.push({...a,id:'y'})
 assert.notEqual(recommendations(p,topic.id,a)[0].id,first)
 p.videos={[first]:{seen:day,attempt:'x'}}
 assert.ok(pendingVideos(p).has(topic.id))
 p.videos[first].attempt='y'
 assert.equal(pendingVideos(p).size,0)
 assert.deepEqual(saved(p),p)
 for(const v of byTopic.get(topic.id))p.videos[v.id]={failed:true}
 assert.match(markup(a),/Buscar aula no YouTube/);assert.doesNotMatch(markup(a),/Ver aula aqui/)
 p.draft=startExam(p).draft
 assert.equal(markup(a),'')
})
test('reinserção da aula no tempo livre sem alterar a nota',()=>{
 const p=plan('ti')
 p.attempts.push({id:'err',topic:'p1',day,n:1,ok:0,pick:0})
 p.sessions.push({id:'s',topic:'p1',kind:'Estudo',min:30,day:'2026-12-21'},{id:'r',topic:'p1',kind:'Revisão',min:15,day:'2026-12-22'})
 const slots=schedule(p,summarize(p,catalogs.ti),day,pendingVideos(p)).slots
 assert.equal(slots.flatMap(x=>x.tasks).filter(t=>t.kind==='Videoaula').length,1)
 assert.equal(p.attempts[0].ok,0)
})
test('Copiar site valida hashes, recusa corrupção e exclui os dados de progresso',async()=>{
 const old=global.fetch
 let corrupt=false
 try{
  global.fetch=async(url,opts)=>{
   assert.equal(opts.credentials,'same-origin')
   assert.equal(url.origin,'https://trilha.test')
   return new Response(corrupt&&url.pathname.endsWith('.css')?'corrompido':readFileSync('dist/client'+url.pathname))
  }
  const bundle=unzipSync(await cleanCopy(new URL('https://trilha.test/copia/')))
  const list=JSON.parse(Buffer.from(bundle['trilha90-manifest.json']))
  assert.equal(Object.keys(bundle).length,list.length+1)
  for(const {path} of list)assert.ok(readFileSync('dist/client/copia/'+path).equals(bundle[path]))
  assert.match(Buffer.from(bundle['index.html']).toString(),/trilha-portable/)
  corrupt=true;await assert.rejects(cleanCopy(new URL('https://trilha.test/copia/')),/Verificação falhou/)
 }finally{global.fetch=old}
})

test('Todos os cadernos têm indicação após erro, com alternativa para TI 45 e Auditor 43',()=>{
 for(const [job,rows] of Object.entries(papers)){
  for(const q of rows){
   const a={question:q.id,topic:q.topic,n:1,ok:0,pick:(q.answer+1)%5}
   const options=recommendations({attempts:[a]},q.topic,a)
   assert.ok(options.length,q.id)
   if(['PMSO2102-007-45','PMSO2102-010-43'].includes(q.id)){
    assert.equal(options[0].id,job==='ti'?'YkP9YGrv4GM':'TLMy-miWcEE')
    assert.notEqual(recommendations({attempts:[a,a]},q.topic,a)[0].id,options[0].id)
   }
  }
 }
})

test('O roteiro corresponde às indicações e aos blocos do acervo atual',()=>{
 const roadmap=readFileSync('ROTEIRO.md','utf8')
 assert.ok(roadmap.includes(clips.length+' vídeos em '+byTopic.size+' tópicos'),'Atualize os totais do catálogo no roteiro')
 for(const [job,topics] of Object.entries(catalogs)){
  const row=roadmap.split('\n').find(s=>s.startsWith('| '+names[job]+' |'))
  assert.ok(row,names[job])
  const columns=row.split('|').map(s=>s.trim())
  const pool=papers[job],general=paperInfo[job].general
  const covered=topics.filter(t=>byTopic.get(t.id)?.length).length
  const count=pool.filter(q=>recommendations(plan(job),q.topic,{n:1,ok:0,question:q.id,pick:(q.answer+1)%5}).length).length
  assert.equal(columns[2],covered+' de '+topics.length,names[job])
  assert.equal(columns[4],general+' gerais e '+(pool.length-general)+' específicas',names[job])
  assert.equal(columns[5],count+' de '+pool.length,names[job])
 }
})

test('As fontes não se misturam e a seleção de bancas respeita os três cargos',async()=>{
 const {eligible,readFilters}=await import('../app/origin-filter.tsx')
 for(const job of Object.keys(catalogs)){
  assert.equal(eligible(job,readFilters('[2,"Sorocaba"]')).length,0)
  assert.equal(eligible(job,readFilters('[["FCC"],"Todas","2022"]')).length,0)
  const both=readFilters('[["FCC","Vunesp"],"Sorocaba","2022"]')
  assert.deepEqual(eligible(job,both),papers[job])
  assert.equal(eligible(job,{...both,year:'2021'}).length,0)
  assert.equal(eligible(job,{...both,city:'Outra'}).length,0)
  assert.equal(eligible(job,readFilters('corrompido')).length,50)
 }
})
test('A contagem incremental preserva a rotação no histórico com respostas em branco',()=>{
 const p=plan('ti')
 for(const i of [0,1,2,3,4,5,6,7,8,9]){
  for(const q of papers.ti){
   const a={topic:q.topic,question:q.id,n:1,ok:0,pick:i%3===2?-1:1}
   p.attempts.push(a)
   const n=p.attempts.filter(x=>x.topic===q.topic&&x.pick!==-1).length
   assert.deepEqual(recommendations(p,q.topic,a,n),recommendations(p,q.topic,a))
  }
 }
})
