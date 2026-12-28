import { index } from './bank'
import { papers,paperInfo } from './papers'
import { today,uid,type Attempt,type Plan } from './engine'

export const LIMIT=3*60*60*1000
export type Draft={
 id:string,ids:string[],picks:number[],flags:boolean[],pos:number,spent:number,since:number|null
}
export type Report={
 id:string,day:string,seconds:number,general:number,specific:number,correct:number,empty:number,expired:boolean,generalCount?:number
}

// A stable permutation keeps the correction identical to the question as seen
// in that sitting. Every subsequent cycle moves each answer to a different letter.
export function optionOrder(question:string,serial:number){
 if(index.get(question)?.source)return [0,1,2,3,4]
 const cycle=Math.floor((serial-1)/3)
 const stride=1+Array.from(question).reduce((a,c)=>a+c.charCodeAt(0),0)%4
 return [0,1,2,3,4].map(n=> (n+(cycle*stride)%5)%5)
}
export function startExam(plan:Plan,at=Date.now()):Plan{
 if(plan.draft)return plan
 const pool=papers[plan.id]
 if(plan.topics||!pool||pool.length!==50||pool.some(q=>q.source?.job!==plan.id)||new Set(pool.map(q=>q.id)).size!==50)throw Error('Prova anterior incompleta')
 const ids=pool.map(q=>q.id)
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
 const historical=!!index.get(d.ids[0])?.source,cut=historical?paperInfo[plan.id].general:25
 const correct=records.filter(a=>a.ok).length,general=records.slice(0,cut).filter(a=>a.ok).length
 const report:Report={id,day,...(historical?{generalCount:cut}:{}),general,specific:correct-general,correct,empty:d.picks.filter(i=>i<0).length,
  seconds:Math.ceil((LIMIT-left)/1000),expired:left===0}
 return {...plan,draft:undefined,exams:[...plan.exams||[],report],attempts:[...plan.attempts,...records]}
}

