'use client'
import {useState} from 'react'
import {CalendarDays,SlidersHorizontal} from 'lucide-react'
import {pretty,pct,type Plan} from './engine'
import {distribute,weekProgress,order,suggested,totalMinutes,weekdays} from './weekly'
import {Progress} from './shared'
export function WeekMeter({p,now,openSettings}:{p:Plan,now:string,openSettings:()=>void}){
 const {done,goal,remaining}=weekProgress(p,now)
 return <section className="panel goalMeter">
  <div className="cardHead"><h2>Meta semanal</h2><button className="link" onClick={openSettings}><SlidersHorizontal size={16}/>Ajustar horários</button></div>
  <div className="between"><span><strong>{pretty(done)}</strong> de {pretty(goal)}</span><small>{remaining?pretty(remaining)+' restantes':'Meta atingida'}</small></div>
  <Progress value={Math.min(100,pct(done,goal))}/>
  <small>Segunda a domingo · {p.name}</small>
 </section>
}
export function Availability({p,now,values,onChange}:{p:Plan,now:string,values:number[],onChange:(next:number[])=>void}){
 const [custom,expand]=useState(()=>new Set(values.filter(Boolean)).size>1)
 const active=order.filter(i=>values[i]>0),total=totalMinutes(values),rec=suggested[p.id]
 const setDay=(d:number,n:number)=>onChange(values.map((x,i)=>i===d?n:x))
 const balance=(n:number)=>onChange(distribute(n,active.length?active:order))
 const {done,remaining}=weekProgress({...p,weekly:values},now)
 return <section className="availability">
  <div className="between"><label htmlFor="weeklyRange">Disponibilidade semanal</label><strong aria-live="polite">{pretty(total)}</strong></div>
  <input id="weeklyRange" type="range" min={15*(active.length||7)} max={720*(active.length||7)} step="15" value={total} aria-valuetext={pretty(total)} onChange={e=>balance(+e.target.value)}/>
  <div className="between"><small>Por semana</small><div className="actions">{[15,20,24,40].filter(h=>h<=12*(active.length||7)).map(h=><button key={h} type="button" className="link" aria-pressed={total===h*60} onClick={()=>balance(h*60)}>{h}h</button>)}</div></div>
  {rec&&<button type="button" className="link" onClick={()=>onChange(distribute(rec,active.length*720>=rec?active:order))}>Usar sugestão de {pretty(rec)} por semana{active.length*720<rec?' nos 7 dias':''}</button>}
  <div className="dow">{order.map(i=><button type="button" key={i} aria-label={weekdays[i]} aria-pressed={!!values[i]} onClick={()=>setDay(i,values[i]?0:Math.max(30,Math.round((total/(active.length||1)||90)/15)*15))}>{weekdays[i].slice(0,3)}</button>)}</div>
  <small>A barra reparte as horas entre os dias ativos. Desmarcar um dia retira suas horas. Para manter a meta, ajuste a barra depois de escolher os dias.</small>
  <button className="link" type="button" aria-expanded={custom} onClick={()=>expand(!custom)}><CalendarDays size={16}/>{custom?'Recolher horários':'Ajustar cada dia'}</button>
  {custom&&order.map(i=><label key={i} className="dayChoice">{weekdays[i]}<select value={values[i]} onChange={e=>setDay(i,+e.target.value)}>{Array.from({length:49},(_,j)=><option key={j} value={j*15}>{j?pretty(j*15):'Descanso'}</option>)}</select></label>)}
  {!total?<small role="alert">Escolha pelo menos um dia para estudar.</small>:Math.max(...values)<30?<small role="alert">Reserve pelo menos um bloco de 30 minutos para estudar um assunto novo.</small>:<small aria-live="polite">{pretty(done)} registrados nesta semana. {remaining?'Faltam '+pretty(remaining)+' para a nova meta.':'Meta atingida.'}</small>}
 </section>
}
