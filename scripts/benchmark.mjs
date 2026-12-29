import { performance } from 'node:perf_hooks'
import { readdirSync,readFileSync,writeFileSync,mkdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { fresh, summarize, schedule } from '../app/engine.ts'
import { catalogs,names,PREF } from '../app/catalog.ts'
import { pendingVideos } from '../app/lessons.ts'
import { papers } from '../app/papers.ts'
import { startExam, finishExam } from '../app/simulations.ts'
import assert from 'node:assert/strict'
const cpuStart=process.cpuUsage()
const plan=fresh(names.ti,PREF,'ti'),day='2026-12-28'
plan.attempts=Array.from({length:25000},(_,i)=>({id:String(i),topic:catalogs.ti[i%catalogs.ti.length].id,day,n:1,ok:0,pick:0}))
const measure=(fn,n)=>{
 for(let i=0;i<4;i++)fn()
 const ms=Array.from({length:n},()=>{const t=performance.now();fn();return performance.now()-t}).sort((a,b)=>a-b)
 return {medianMs:+ms[Math.floor(n/2)].toFixed(2),p95Ms:+ms[Math.ceil(.95*n)-1].toFixed(2)}
}
const review=measure(()=>assert.equal(pendingVideos(plan).size,99),30)
const calendar=measure(()=>schedule(plan,summarize(plan,catalogs.ti),day,pendingVideos(plan)),20)
const exams=measure(()=>{
 for(const job of Object.keys(papers)){
  const p=startExam(fresh(names[job],PREF,job),0)
  assert.equal(finishExam(p,p.draft.id,day,120000).exams[0].empty,50)
 }
},100)
const path='dist/client/copia/assets/'
const assets=readdirSync(path).filter(f=>/\.(js|css)$/.test(f)).map(f=>readFileSync(path+f))
const sum=fn=>assets.reduce((n,b)=>n+fn(b).length,0)
const cpu=process.cpuUsage(cpuStart)
const result={review,calendar,exams,cpuMs:{user:cpu.user/1000,system:cpu.system/1000},peakRSSKiB:process.resourceUsage().maxRSS,bytes:sum(b=>b),gzip:sum(b=>gzipSync(b))}
console.log(JSON.stringify(result))
mkdirSync('outputs',{recursive:true})
writeFileSync('outputs/performance.audit.json',JSON.stringify(result,null,2))
assert.ok(assets.length>=2&&result.gzip<280*1024,'Excedeu o limite de 280 KiB de JS e CSS compactados')
assert.ok(review.p95Ms<200&&calendar.p95Ms<500&&exams.p95Ms<100,'Tempo de resposta acima do orçamento de regressão')
assert.ok(result.peakRSSKiB<384*1024,'RSS acima de 384 MiB no processo isolado')
