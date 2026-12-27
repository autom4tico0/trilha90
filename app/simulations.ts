import { forTopics,index } from './bank'
import { catalogs } from './catalog'
import { summarize,today,uid,type Attempt,type Plan } from './engine'

export const LIMIT=3*60*60*1000
export type Draft={
 id:string,ids:string[],picks:number[],flags:boolean[],pos:number,spent:number,since:number|null
}
export type Report={
 id:string,day:string,seconds:number,general:number,specific:number,correct:number,empty:number,expired:boolean
}

// Only completed simulations spend a question's place in the current cycle.
// Single exercises and external results still inform the next selection.
export function assemble(plan:Plan,random=Math.random){
 const topics=catalogs[plan.id]
 if(plan.topics||!topics)throw new Error('O cargo não tem um modelo de prova.')
 const byTopic=new Map(summarize(plan,topics).map(row=>[row.topic.id,row]))
 const count=new Map<string,number>(),last=new Map<string,Attempt>()
 const previous=plan.exams?.at(-1)?.id
 for(const a of plan.attempts){
  if(!a.question)continue
  if(a.examId)count.set(a.question,(count.get(a.question)||0)+1)
  last.set(a.question,a)
 }
 const pool=forTopics(topics).map(q=>{
  const r=byTopic.get(q.topic)!,a=last.get(q.id)
  const group=r.topic.weight===2?'specific':q.topic[0]==='p'?'pt':'math'
  const value=(a?(a.ok===0?4:0):2)+Math.min(2,r.need)+(a?.examId&&a.examId===previous?-.8:0)+random()
  return {id:q.id,area:r.topic.area,topic:q.topic,group,used:count.get(q.id)||0,value}
 })
 function draw(group:string,n:number){
  const candidates=pool.filter(e=>e.group===group)
  if(candidates.length<n)throw new Error('Banco insuficiente para o bloco.')
  const total=candidates.length,areas=new Map<string,number>(),taken=new Map<string,number>(),seen=new Set<string>()
  for(const q of candidates)areas.set(q.area,(areas.get(q.area)||0)+1)
  const chosen=[]
  for(let i=0;i<n;i++){
   // Proportional representation per subject, with a preference for weak topics.
   const rank=(q:typeof candidates[number])=>q.value+(n*areas.get(q.area)!/total-(taken.get(q.area)||0))*2-(seen.has(q.topic)?4:0)
   candidates.sort((a,b)=>a.used-b.used||rank(b)-rank(a))
   const q=candidates.shift()!
   chosen.push(q.id)
   taken.set(q.area,(taken.get(q.area)||0)+1)
   seen.add(q.topic)
  }
  for(let i=chosen.length-1;i>0;i--){
   const j=Math.floor(random()*(i+1))
   ;[chosen[i],chosen[j]]=[chosen[j],chosen[i]]
  }
  return chosen
 }
 // The training split uses all 38 Portuguese and 37 reasoning items in three tests.
 const pt=(plan.exams?.length||0)%3===1?12:13
 return [...draw('pt',pt),...draw('math',25-pt),...draw('specific',25)]
}

// A stable permutation keeps the correction identical to the question as seen
// in that sitting. Every subsequent cycle moves each answer to a different letter.
export function optionOrder(question:string,serial:number){
 const cycle=Math.floor((serial-1)/3)
 const stride=1+Array.from(question).reduce((a,c)=>a+c.charCodeAt(0),0)%4
 return [0,1,2,3,4].map(n=> (n+(cycle*stride)%5)%5)
}
export function startExam(plan:Plan,at=Date.now()):Plan{
 if(plan.draft)return plan
 const ids=assemble(plan)
 return {...plan,draft:{id:uid(),ids,picks:ids.map(()=>-1),flags:ids.map(()=>false),pos:0,spent:0,since:at}}
}
export function remaining(d:Draft,at=Date.now()){
 return Math.max(0,LIMIT-d.spent-(d.since===null?0:Math.max(0,at-d.since)))
}
export function pause(d:Draft,at=Date.now()):Draft{
 return d.since===null?{...d,since:at}:{...d,spent:LIMIT-remaining(d,at),since:null}
}
export function finishExam(plan:Plan,id:string,day:string,at=Date.now()):Plan{
 const d=plan.draft
 if(!d||d.id!==id||plan.exams?.some(x=>x.id===id))return plan
 const left=remaining(d,at)
 if(!left&&d.since!==null)day=today(new Date(d.since+LIMIT-d.spent))
 const records:Attempt[]=d.ids.map((question,i)=>{
  const q=index.get(question)!,pick=d.picks[i]
  return {id:id+'.'+question,day,topic:q.topic,n:1,ok:Number(pick===q.answer),question,pick,examId:id}
 })
 const correct=records.filter(a=>a.ok).length,general=records.slice(0,25).filter(a=>a.ok).length
 const report:Report={id,day,general,specific:correct-general,correct,empty:d.picks.filter(i=>i<0).length,
  seconds:Math.ceil((LIMIT-left)/1000),expired:left===0}
 return {...plan,draft:undefined,exams:[...plan.exams||[],report],attempts:[...plan.attempts,...records]}
}

