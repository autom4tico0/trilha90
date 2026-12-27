import type { Attempt,Plan,State } from './engine'

// A simulation keeps one date and one long ID per report. Exercise text never
// needs to be duplicated in personal progress. Standalone v1 records stay intact.
type Row=[number,string,string,number,number,string?,boolean?]
type StoredPlan=Omit<Plan,'attempts'>&{attempts:(Attempt|Row)[]}
type StoredState=Omit<State,'plans'>&{plans:StoredPlan[]}
export function encodeProgress(state:State):StoredState{
 return {...state,plans:state.plans.map(p=>{
  const positions=new Map(p.exams?.map((e,i)=>[e.id,i]))
  return {...p,attempts:p.attempts.map((a):Attempt|Row=>{
   const i=a.examId?positions.get(a.examId):undefined
   if(i===undefined||!a.question||a.pick===undefined)return a
   const row:Row=[i,a.question,a.topic,a.pick,a.ok]
   if(a.note!==undefined||a.resolved!==undefined)row.push(a.note||'')
   if(a.resolved!==undefined)row.push(a.resolved)
   return row
  })}
 })}
}
export function decodeProgress(data:StoredState):State{
 return {...data,plans:data.plans.map(p=>({...p,attempts:p.attempts.map((a):Attempt=>{
  if(!Array.isArray(a))return a
  const [i,question,topic,pick,ok,note,resolved]=a
  const e=p.exams![i]
  return {id:e.id+'.'+question,day:e.day,topic,n:1,ok,question,pick,examId:e.id,...(note!==undefined?{note}:{}),...(resolved!==undefined?{resolved}:{})}
 })}))}
}

