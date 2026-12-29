import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {fresh,summarize} from '../app/engine.ts'
import {catalogs,names,PREF} from '../app/catalog.ts'
import {papers} from '../app/papers.ts'
import {bank} from '../app/bank.ts'
import {eligible,readFilters} from '../app/origin-filter.tsx'
import {Errors} from '../app/views.tsx'
import {startExam,finishExam} from '../app/simulations.ts'
import {validState} from '../app/validate-state.ts'
import {encodeProgress} from '../app/storage.ts'
import {createProgress} from '../app/progress.ts'

const plan=(id='ti')=>fresh(names[id],PREF,id)
const state=(p=plan())=>({active:p.id,plans:[p],shared:[],user:'Teste'})
const day='2026-12-28'

test('Filtro salvo indisponível nunca libera outra origem por conta própria',()=>{
 for(const raw of ['[["FCC"],"Todas","2022"]','[["Vunesp"],"Sorocaba","2021"]','[["Vunesp"],"Outra","2022"]','[["outra"],"Sorocaba","2022"]']){
  assert.equal(eligible('ti',readFilters(raw)).length,0,raw)
 }
 assert.equal(eligible('ti',readFilters(null)).length,50)
})
test('Caderno mantém a correção histórica mas respeita o filtro ao tentar de novo',()=>{
 for(const [job,topics] of Object.entries(catalogs)){
  const p=plan(job),q=papers[job][0]
  p.attempts.push({id:'x',day,topic:q.topic,question:q.id,pick:(q.answer+1)%5,n:1,ok:0})
  const render=exer=>renderToStaticMarkup(createElement(Errors,{p,topics,exer,rows:summarize(p,topics)}))
  const filtered=render([])
  assert.match(filtered,/Ver correção/)
  assert.doesNotMatch(filtered,/Tentar novamente|Outra do mesmo assunto/)
  assert.match(render(papers[job]),/Tentar novamente/)
 }
})
test('Confere o caderno todo antes da retomada, inclusive com rascunhos legados',()=>{
 for(const job of Object.keys(papers)){
  const p=startExam(plan(job),100)
  assert.equal(validState(state(p)),true)
  const old=structuredClone(p)
  old.draft.ids=bank.slice(0,50).map(q=>q.id)
  assert.equal(validState(state(old)),true)
  for(const id of [bank[0].id,p.draft.ids[0],papers[job==='ti'?'tel':'ti'][1].id,'']){
   const mix=structuredClone(p)
   mix.draft.ids[1]=id
   assert.equal(validState(state(mix)),false,id)
  }
 }
})
test('Recusa histórico ilegível sem descartar uma prova válida serializada',()=>{
 const p=startExam(plan(),100)
 const saved=encodeProgress(state(finishExam(p,p.draft.id,day,900)))
 assert.ok(validState(saved))
 for(const patch of [
  {weekly:'1234567'}, {weekly:[0,0,15]}, {videos:{a:{opened:1}}}, {attempts:[{topic:'p1',day,n:0,ok:0}]},
  {attempts:[[0,'a','p1',1,0,{}]]}, {attempts:[{id:'q',topic:'p1',day,n:1,ok:1,note:{}}]},
  {topics:[]}, {exam:'2027-02-30'}, {exams:[{id:'e',day,seconds:10}]}
 ])assert.equal(validState(state({...saved.plans[0],...patch})),false,JSON.stringify(patch))
})
function context(t,snapshot,remote){
 let stored=JSON.stringify(snapshot)
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>stored,setItem:(_,v)=>{stored=v}}})
 Object.defineProperty(navigator,'onLine',{configurable:true,get:()=>true})
 t.mock.method(globalThis,'fetch',async()=>Response.json(remote))
 let status
 const session=createProgress(state(),(_,s)=>{status=s})
 return {session,get stored(){return stored},get status(){return status}}
}
test('Impede que uma versão remota anterior apague o progresso do dispositivo',async t=>{
 const local={account:'A',version:4,dirty:false,data:state()}
 const c=context(t,local,{account:'A',version:3,data:state(plan('tel'))})
 await c.session.load()
 assert.equal(c.status,'conflict')
 assert.equal(c.stored,JSON.stringify(local))
})
test('Versão e sinalizador locais inválidos deixam a cópia original intacta',async t=>{
 const local={account:'A',version:-1,dirty:'sim',data:state()}
 const c=context(t,local,{account:'A',version:5,data:state()})
 await c.session.load()
 assert.equal(c.status,'damaged')
 assert.equal(c.stored,JSON.stringify(local))
})

test('Restauração recusa nomes incompatíveis, colisões e hashes incorretos antes de gravar',async t=>{
 const {mkdtempSync,writeFileSync,existsSync,rmSync}=await import('node:fs')
 const {tmpdir}=await import('node:os')
 const {join}=await import('node:path')
 const {execFileSync}=await import('node:child_process')
 const {createHash}=await import('node:crypto')
 const scratch=mkdtempSync(join(tmpdir(),'trilha-copia-'))
 t.after(()=>rmSync(scratch,{recursive:true,force:true}))
 const dest=join(scratch,'saida'),archive=join(scratch,'backup.json')
 const file=path=>({path,encoding:'utf-8',content:'ok',sha256:createHash('sha256').update('ok').digest('hex')})
 for(const colliding of [file('A'),file('a/x'),file('nul.txt'),file('sub/.Git/config'),{...file('b'),content:'erro'}]){
  writeFileSync(archive,JSON.stringify({format:'Trilha90-1',files:[file('index.html')],source:[file('a'),colliding]}))
  assert.throws(()=>execFileSync(process.execPath,['scripts/restore.mjs',archive,dest],{stdio:'pipe'}))
  assert.equal(existsSync(dest),false)
 }
})

test('Um plano arquivado preserva registros e não injeta tópicos no calendário ativo',()=>{
 const original=catalogs.ti.slice(0,2)
 const p={...plan(),id:'local',topics:[original[1]],archivedTopics:[original[0]]}
 const topic=original[0].id
 p.notes[topic]='Rever'
 p.attempts.push({id:'a',day,topic,n:5,ok:3})
 p.sessions.push({id:'s',day,topic,kind:'Estudo',min:25})
 const data=JSON.parse(JSON.stringify(encodeProgress(state(p))))
 assert.equal(validState(data),true)
 assert.equal(data.plans[0].notes[topic],'Rever')
 assert.equal(summarize(p,p.topics)[0].n,0)
 const recovered=summarize(p,original)[0]
 assert.deepEqual([recovered.n,recovered.ok,recovered.learn],[5,3,day])
})
