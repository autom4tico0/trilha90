import assert from 'node:assert/strict'
import {catalogs,names} from '../app/catalog.ts'
import {bank} from '../app/bank.ts'
import {fresh,summarize,schedule,pareto,add} from '../app/engine.ts'
import {seedProgram,readTopics,interpret,textProgram} from '../app/import.ts'
const day='2026-12-26'
const parts=interpret('Prefeitura de Santos, cargo de técnico, banca Vunesp, prova 20 de junho de 2027, matérias Português, Lógica e Informática')
assert.equal(parts.org,'Prefeitura de Santos')
assert.equal(parts.name,'técnico')
assert.equal(parts.exam,'2027-06-20')
const all=Object.values(catalogs).flat()
const parsed=readTopics(seedProgram(parts.program,all))
assert.equal(parsed.length,33)
assert(parsed.every(t=>all.some(o=>o.area===t.area&&o.title===t.title)))
assert.equal(readTopics('Língua Portuguesa: Crase; Pontuação\nMatemática: Razões; Frações').length,4)
assert.equal(bank.length,300)
assert.equal(new Set(bank.map(b=>b.id)).size,bank.length)
assert(bank.every(b=>b.explain&&b.options.length===5&&new Set(b.options).size===5&&b.options[b.answer]&&all.some(t=>t.id===b.topic)))
for(const [key,topics] of Object.entries(catalogs)){
 assert.equal(topics.length,new Set(topics.map(t=>t.id)).size)
 const p=fresh(key,'Sorocaba',key)
 p.attempts=[{topic:'p1',ok:3,n:10},{topic:'p2',ok:8,n:10},{topic:'m1',ok:9,n:10}]
 const stats=summarize(p,topics)
 const ranking=pareto(stats)
 assert.deepEqual(ranking.map(r=>r.focus),[true,true,false])
 assert.deepEqual(ranking.map(r=>r.cumulative),[70,90,100])
 const plan=schedule(p,stats,day)
 assert.equal(plan.missing,0)
 assert.equal(plan.slots[0].tasks[0].topic.id,'p1')
 assert.equal(plan.slots.at(-1).day,'2027-04-03')
 assert.equal(schedule({...p,exam:add(day,1)},stats,day).missing,topics.length)
 const weekdays=schedule({...p,days:[1,2,3,4,5]},stats,day)
 assert.equal(weekdays.slots[0].tasks.length,0)
 assert.equal(weekdays.missing,0)
}
console.log('Checks passed')
