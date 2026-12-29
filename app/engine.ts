import {availability,weekProgress} from './weekly'
import type { Draft,Report } from './simulations';
import type { Topic } from './catalog';
export type TaskType='Estudo'|'Revisão'|'Prática'|'Videoaula';
export type Session={id:string,day:string,topic:string,kind:TaskType,min:number}
export type Attempt={id:string,day:string,topic:string,n:number,ok:number,question?:string,pick?:number,note?:string,resolved?:boolean,examId?:string};
export type Plan={id:string,name:string,org:string,board:string,exam:string,minutes:number,days:number[],weekly?:number[],videos?:Record<string,{seen?:string,opened?:string,useful?:boolean,failed?:boolean,attempt?:string}>,archivedDraft?:Draft,archivedTopics?:Topic[],topics?:Topic[],sessions:Session[],attempts:Attempt[],notes:Record<string,string>,preliminary?:boolean,estimate?:boolean,draft?:Draft,exams?:Report[]}
export type State={plans:Plan[],active:string,user:string, shared:Card[]}
export type Card={id:string,front:string,back:string,author:string}
export const uid=()=>crypto.randomUUID();
export const today=(date=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
export const time=(day:string)=>new Date(day+'T12:00:00Z');
export const add=(day:string,i:number)=>new Date(+time(day)+i*86400000).toISOString().slice(0,10);
export const diff=(a:string,b:string)=>Math.round((+time(b)-+time(a))/86400000);
export const fmt=(day:string,options:Intl.DateTimeFormatOptions={day:'2-digit',month:'2-digit',year:'numeric'})=>time(day).toLocaleDateString('pt-BR',{...options,timeZone:'UTC'});
export const pretty=(m:number)=>m>=60?Math.floor(m/60)+'h'+(m%60?' '+m%60+'min':''):m+' min';
export const pct=(a:number,b:number)=> b?Math.round(100*a/b):0;
export const accuracy=(a:number,b:number)=>b?Math.floor(1000*a/b)/10+'%':'—';
export const sum=<T,>(arr:T[],cb:(t:T)=>number)=>arr.reduce((s,t)=>s+cb(t),0);
export function fresh(name:string,org:string,id:string,exam="2027-04-04",board="FCC"):Plan{
 return {name,org,id,exam,board,days:[0,1,2,3,4,5,6],minutes:90,sessions:[],attempts:[],notes:{}};
}
export type Summary={topic:Topic,n:number,ok:number,errors:number,learn:string,review:string,last:string,round:number,need:number};
export function summarize(p:Plan,topics:Topic[]){
 const rows:Record<string,Summary>=Object.create(null);
 for(const t of topics)rows[t.id]={topic:t,n:0,ok:0,errors:0,learn:'',review:'',last:'',round:0,need:0};
 for(const a of p.attempts){
  const r=rows[a.topic];if(!r)continue;
  r.n+=a.n;r.ok+=a.ok;r.errors+=a.n-a.ok;
  r.need=r.need*0.65+(a.n-a.ok)/a.n;
 }
 for(const s of p.sessions){
  const r=rows[s.topic];if(!r)continue;
  if(s.kind==='Estudo'&&!r.learn)r.learn=s.day;
  if(s.kind==='Revisão'&&r.learn){r.review=s.day;r.round++}
  r.last=s.day
 }
 return Object.values(rows)
}
export function pareto(rows:Summary[]){
 const ranked=rows.filter(r=>r.errors>0).sort((a,b)=>b.errors-a.errors||b.topic.weight-a.topic.weight);
 const errors=sum(ranked,r=>r.errors);
 let acc=0;
 return ranked.map(r=>{const focus=acc<0.8*errors;acc+=r.errors;return {...r,focus,cumulative:acc/errors*100}})
}
export type Task={topic:Topic,kind:TaskType,min:number,done?:string,focus?:boolean}
export type Slot={day:string,tasks:Task[],available:boolean}
export function schedule(plan:Plan,all:Summary[],now:string,pendingVideo:ReadonlySet<string>=new Set()){
 const rows=all.map(r=>({...r})), focus=new Set(pareto(rows).filter(r=>r.focus).map(r=>r.topic.id));
 const days=Math.max(0,diff(now,plan.exam));
 const slots:Slot[]=[];
 const done=plan.sessions.filter(s=>s.day===now);
 const used=sum(done,s=>s.min)+Math.floor(sum(plan.exams||[],e=>e.day===now?e.seconds:0)/60)
 const limits=availability(plan),progress=weekProgress(plan,now)
 let remainingWeek=progress.remaining
 const daily=new Map<string,number>(),lessons=new Set<string>()
 for(let i=0;i<Math.min(days,3660);i++){
  const day=add(now,i);
  const allowance=Math.max(0,limits[time(day).getUTCDay()]-(day===now?used:0))
  const room=day<progress.end?Math.min(allowance,remainingWeek):allowance
  if(day<progress.end)remainingWeek-=room
  daily.set(day,room)
  slots.push({day,tasks:i?[]:done.flatMap(s=>{const r=rows.find(r=>r.topic.id===s.topic);return r?[{topic:r.topic,kind:s.kind,min:s.min,done:s.id}]:[]}),available:room>=15})
 }
 const active=slots.filter(s=>s.available);
 const need=sum(rows,r=>!r.learn?45:!r.review?15:0);
 const capacity=sum(active,s=>daily.get(s.day)!)
 let capacityLeft=capacity
 const counter:Record<string,number>=Object.create(null);
 for(const s of plan.sessions)counter[s.topic]=(counter[s.topic]||0)+1;
 let extra=plan.sessions.filter(s=>s.kind==='Prática').length+sum(all,r=>Math.max(0,r.round-1));
 const groups=new Map<string,number>();
 const group=(t:Topic)=>plan.topics?t.area:t.weight===2?'esp':t.area;
 for(const s of plan.sessions){
   const item=all.find(r=>r.topic.id===s.topic);if(item){const g=group(item.topic);groups.set(g,(groups.get(g)||0)+s.min)}
 }
 const deficit=(r:Summary)=>(groups.get(group(r.topic))||0)/(plan.topics?r.topic.weight:r.topic.weight===2?4:1);
 const score=(r:Summary)=>r.need*2+Math.min(r.errors,10)/10+(focus.has(r.topic.id)?1:0);
 const rank=(a:Summary,b:Summary)=>score(b)-score(a)||deficit(a)-deficit(b)||b.topic.weight-a.topic.weight;
 const pool=rows.filter(r=>!r.learn);
 for(const [index,slot] of active.entries()){
  const left=active.length-index,day=slot.day;
  let room=daily.get(day)!;capacityLeft-=room
  const covered=new Set(slot.tasks.map(t=>t.topic.id));
  const areaUsed=new Set(slot.tasks.map(t=>t.topic.area));
  const put=(r:Summary,kind:TaskType,min:number)=>{
   slot.tasks.push({topic:r.topic,kind,min,focus:focus.has(r.topic.id)});
   covered.add(r.topic.id);areaUsed.add(r.topic.area);room-=min;
   counter[r.topic.id]=(counter[r.topic.id]||0)+1;
   const g=group(r.topic);groups.set(g,(groups.get(g)||0)+min);
   if(kind==='Estudo'){r.learn=day;pool.splice(pool.indexOf(r),1)}
   if(kind==='Revisão'){r.review=day;r.round++}
   r.last=day
  }
  const due=rows.filter(r=>r.learn&&!r.review&&r.learn<day).sort((a,b)=>a.learn.localeCompare(b.learn)||rank(a,b))
  const mandatory=pool.length*45+due.length*15;
  const tight=mandatory>=0.72*(Math.max(0,room)+capacityLeft);
  // Schedule first passes early, preserving at least one later day for recall.
  const target=tight?Math.ceil(pool.length/Math.max(1,left-1)):Math.ceil(pool.length/Math.max(1,Math.floor((left-1)*0.76)));
  // At low daily capacity, rotate groups of new lessons and recalls instead of leaving all recalls to the last day.
  const catchUp=due.length && (left===1||room<=30&&(due.length>=2||left<=2)||due.length*15>=Math.max(0,room)+capacityLeft)
  if(catchUp){
    for(const r of due){if(room<15)break;if(!covered.has(r.topic.id))put(r,'Revisão',15)}
  }
  function nextNew(){
   pool.sort((a,b)=>rank(a,b)||Number(areaUsed.has(a.topic.area))-Number(areaUsed.has(b.topic.area)));
   const next=pool.find(r=>!covered.has(r.topic.id));
   if(!next)return false;
   put(next,'Estudo',30);return true
  }
  for(let i=0;i<target&&room>=30&&pool.length;i++)if(!nextNew())break;
  for(const r of due){if(room<15)break;if(!covered.has(r.topic.id))put(r,'Revisão',15)}
  // Use spare time for spaced recall and concentrated practice. Every fifth block rotates.
  const firstDelay=add(day,-6),past=add(day,-14);
  if(room>=15&&!tight&&!plan.draft){
   const video=rows.filter(r=>r.need>0&&r.learn&&!lessons.has(r.topic.id)&&!covered.has(r.topic.id)&&pendingVideo.has(r.topic.id)).sort(rank)[0]
   if(video){put(video,'Videoaula',15);lessons.add(video.topic.id)}
  }
  const isDue=(r:Summary)=>r.review<=(r.round===1?firstDelay:past);
  while(room>=15&&covered.size<all.length){
   const candidates=rows.filter(r=>r.learn&&r.review&&!covered.has(r.topic.id));

   if(room>=30&&pool.length&&(!candidates.length||tight||!candidates.some(r=>isDue(r)||r.need>0))){
    if(nextNew())continue
   }
   const prefer=extra%5!==4&&focus.size>0;
   const pending=(a:Summary,b:Summary)=>Number(prefer&&focus.has(b.topic.id))-Number(prefer&&focus.has(a.topic.id))||
    Number(isDue(b))-Number(isDue(a))||(counter[a.topic.id]||0)-(counter[b.topic.id]||0)||
    a.last.localeCompare(b.last)||rank(a,b);
   const r=candidates.reduce<Summary|undefined>((best,t)=>!best||pending(t,best)<0?t:best,undefined);
   if(!r){const q=rows.filter(r=>r.learn&&!covered.has(r.topic.id)).sort(rank)[0];if(q){put(q,'Prática',15);extra++;continue}break}
   put(r,isDue(r)?'Revisão':'Prática',15);extra++
  }
 }
 const missing=rows.filter(r=>!r.learn||!r.review).length;
 return {slots,missing,capacity,need,active:active.length}
}
