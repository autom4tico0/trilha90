import {startExam,assemble} from './legacy.ts'
import assert from 'node:assert/strict'
import {catalogs,names,PREF} from '../app/catalog.ts'
import {index,bank,forTopics} from '../app/bank.ts'
import {fresh,summarize,pareto} from '../app/engine.ts'
import {optionOrder,pause,remaining,LIMIT,finishExam} from '../app/simulations.ts'
import {encodeProgress,decodeProgress} from '../app/storage.ts'

const start=1000,day='2026-12-26',state=plan=>({active:plan.id,user:'Teste',plans:[plan],shared:[]})
const roundTrip=plan=>decodeProgress(JSON.parse(JSON.stringify(encodeProgress(state(plan))))).plans[0]
const legacy={id:'legacy',day,topic:'p1',n:1,ok:1,question:'p1',pick:2}
assert.equal(new Set(bank.map(q=>q.prompt.trim().toLowerCase())).size,300)
assert.equal(index.size,450)
for(const q of bank){
 const letters=[1,4,7,10,13].map(n=>optionOrder(q.id,n).indexOf(q.answer))
 assert.equal(new Set(letters).size,5)
 for(let n=1;n<10;n++)assert.deepEqual(optionOrder(q.id,n).sort(),[0,1,2,3,4])
}
assert(bank.every(q=>q.options.length===5&&q.options.every(v=>v.trim())&&new Set(q.options.map(v=>v.trim().toLowerCase())).size===5&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<5&&q.explain.trim()))
assert.equal(index.get(legacy.question).answer,legacy.pick)
for(const [id,topics] of Object.entries(catalogs)){
 const weights=new Map(topics.map(t=>[t.id,t.weight])),pool=forTopics(topics)
 assert.equal(pool.length,150)
 assert.equal(pool.filter(q=>weights.get(q.topic)===1).length,75)
 assert.equal(pool.filter(q=>weights.get(q.topic)===2).length,75)
 assert(topics.every(t=>pool.some(q=>q.topic===t.id)))
 const base=fresh(names[id],PREF,id)
 base.attempts.push(legacy)
 assert.deepEqual(roundTrip(base),base)
 assert.deepEqual(decodeProgress(state(base)),state(base))
 let plan=base
 for(let cycle=0;cycle<3;cycle++){
  const seen=new Set()
  for(let round=0;round<3;round++){
   plan=startExam(plan,start)
   assert.equal(startExam(plan),plan)
   const d=plan.draft
   assert.equal(d.ids.length,50)
   assert.equal(new Set(d.ids).size,50)
   for(const [i,qid] of d.ids.entries()){
    assert.equal(weights.get(index.get(qid).topic),i<25?1:2)
    assert(!seen.has(qid))
    seen.add(qid)
   }
   d.picks=d.ids.map((qid,i)=>i>=48?-1:(index.get(qid).answer+Number(i<3))%5)
   d.pos=48;d.flags[27]=true
   plan.draft=pause(d,start+90000)
   plan=roundTrip(plan)
   assert.equal(plan.draft.flags[27],true)
   assert.equal(plan.draft.pos,48)
   assert.equal(remaining(plan.draft,start+LIMIT),LIMIT-90000)
   plan.draft=pause(plan.draft,start+180000)
   plan=finishExam(plan,d.id,day,start+210000)
   assert.equal(finishExam(plan,d.id,day),plan)
   const r=plan.exams.at(-1)
   assert.deepEqual([r.general,r.specific,r.correct,r.empty,r.seconds,r.expired],[22,23,45,2,120,false])
   assert.equal(plan.attempts.length,plan.exams.length*50+1)
   assert.equal(plan.attempts[0].id,'legacy')
   plan.attempts.at(-1).note='Conferir mais tarde.'
   plan.attempts.at(-1).resolved=true
   const restored=roundTrip(plan)
   assert.deepEqual(restored.attempts,plan.attempts)
   assert.deepEqual(restored.exams,plan.exams)
   plan=restored
  }
  assert.equal(seen.size,150)
 }
 const byTopic=summarize(plan,topics)
 assert.equal(byTopic.reduce((s,r)=>s+r.n,0),451)
 assert.equal(byTopic.reduce((s,r)=>s+r.ok,0),406)
 assert.equal(pareto(byTopic).reduce((s,r)=>s+r.errors,0),45)
 const expired=startExam(base,start)
 const finished=finishExam(expired,expired.draft.id,day,start+LIMIT+9999)
 assert(finished.exams[0].expired)
 assert.equal(finished.exams[0].seconds,10800)
 assert.equal(finished.exams[0].empty,50)
 assert.equal(finished.exams[0].correct,0)
 const target=pool.filter(q=>q.topic.startsWith('p')).at(-1)
 const err={id:'wrong',day,topic:target.topic,n:1,ok:0,question:target.id,pick:(target.answer+1)%5}
 assert(assemble({...base,attempts:[err]},()=>0.5).includes(target.id))
 console.log('Historical fixture only:',id,topics.length,'topics, 150 questions, 9 complete exams, no repetitions inside each 3-exam cycle. Timing, compatibility and scoring passed.')
}
const large=fresh('Analista',PREF,'ti')
let p=large
for(let i=0;i<500;i++){
 const d=startExam(p,start)
 d.draft.picks=d.draft.ids.map(qid=>index.get(qid).answer)
 p=finishExam(d,d.draft.id,day,start+60000)
}
const bytes=Buffer.byteLength(JSON.stringify({data:encodeProgress(state(p)),version:1}))
assert(bytes<1800000)
assert.equal(roundTrip(p).attempts.length,25000)
console.log('500 full attempts incl 25,000 answers recovered, serialized bytes:',bytes)

