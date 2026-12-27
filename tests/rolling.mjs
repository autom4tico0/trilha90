import {catalogs,names} from '../app/catalog.ts'
import {fresh,summarize,schedule,pareto,add} from '../app/engine.ts'
import assert from 'node:assert/strict'
for(const [job,topics] of Object.entries(catalogs)){
 const start='2026-12-26'
 const p=fresh(names[job],'Prefeitura de Sorocaba',job)
 for(let i=0;i<99;i++){
  const day=add(start,i)
  const {slots,missing}=schedule(p,summarize(p,topics),day)
  const tasks=slots[0].tasks
  assert.equal(missing,0,job+' faltando estudo ou revisão em '+day)
  assert.equal(new Set(tasks.map(s=>s.topic.id)).size,tasks.length)
  assert(tasks.reduce((a,b)=>a+b.min,0)<=90)
  p.sessions.push(...tasks.map((t,j)=>({id:i+'x'+j,day,topic:t.topic.id,kind:t.kind,min:t.min})))
  if(i%3===0&&tasks.length)p.attempts.push({n:10,ok:5+(i%6),day,topic:tasks[0].topic.id,id:'test'+i})
 }
 const stats=summarize(p,topics)
 assert(stats.every(r=>r.learn&&r.review>r.learn&&r.review<p.exam));
 console.log(job,stats.length,'todos revisados no teste diário',p.sessions.length,'atividades')
}
