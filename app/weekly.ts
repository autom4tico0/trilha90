import {add,sum,time,type Plan} from './engine'
export const weekdays=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado']
export const order=[1,2,3,4,5,6,0]
export const suggested:Record<string,number>={ti:1440,tel:900,aud:1440}
export const totalMinutes=(a:number[])=>sum(a,v=>v)
export function availability(p:Plan){
 const a=p.weekly
 if(a?.length===7&&a.every(x=>Number.isInteger(x)&&x>=0&&x<=720&&x%15===0))return a
 return weekdays.map((_,i)=>p.days.includes(i)?p.minutes:0)
}
export function distribute(minutes:number,selected:number[]){
 const days=order.filter(d=>selected.includes(d))
 if(!days.length)return weekdays.map(()=>0)
 const blocks=Math.max(days.length,Math.min(48*days.length,Math.round(minutes/15)))
 return weekdays.map((_,d)=>!days.includes(d)?0:15*(Math.floor(blocks/days.length)+Number(days.indexOf(d)<blocks%days.length)))
}
export function weekPatch(weekly:number[]){
 const days=order.filter(d=>weekly[d]>0)
 return {weekly,days,minutes:Math.max(30,15*Math.round(totalMinutes(weekly)/Math.max(1,days.length)/15))}
}
export function weekProgress(p:Plan,day:string){
 const start=add(day,-((time(day).getUTCDay()+6)%7)),end=add(start,7)
 const inside=(d:string)=>d>=start&&d<end
 const done=sum(p.sessions,s=>inside(s.day)?s.min:0)+Math.floor(sum(p.exams||[],e=>inside(e.day)?e.seconds:0)/60)
 const goal=totalMinutes(availability(p))
 return {done,goal,start,end,remaining:Math.max(0,goal-done)}
}
