'use client'
import {useState,useEffect} from 'react'
import {Check,PlayCircle,ExternalLink,WifiOff} from 'lucide-react'
import {today,uid,type Plan,type Attempt} from './engine'
import {recommendations,incorrect,byTopic} from './lessons'
import type {Topic} from './catalog'

type Props={p:Plan,topic:Topic,change:(patch:Partial<Plan>)=>void,attempt?:Attempt,study?:boolean}
export function VideoLesson({p,topic,change,attempt,study}:Props){
 const choices=recommendations(p,topic.id,attempt)
 const [chosen,choose]=useState(''),[open,toggle]=useState(false)
 const [online,connected]=useState(true),[minutes,time]=useState('0')
 useEffect(()=>{
  const refresh=()=>{connected(navigator.onLine);if(!navigator.onLine)toggle(false)}
  refresh()
  window.addEventListener('online',refresh);window.addEventListener('offline',refresh)
  return ()=>{window.removeEventListener('online',refresh);window.removeEventListener('offline',refresh)}
 },[])
 if(p.draft||p.topics||attempt&&!incorrect(attempt))return null
 const clip=choices.find(c=>c.id===chosen)??choices[0]
 const search='https://www.youtube.com/results?search_query='+encodeURIComponent(topic.title+' '+topic.area+' concurso aula')
 if(!online)return <div className="notice"><WifiOff/><span>Sem internet. A videoaula requer conexão. Volte ao assunto depois.</span></div>
 if(!clip)return <div className="videoBox"><span>Sem aula disponível para este tópico.</span>
 <a href={search} className="link" target="_blank" rel="noreferrer">Buscar aula no YouTube <ExternalLink size={15}/></a>
 {!!byTopic.get(topic.id)?.length&&<button type="button" className="link" onClick={()=>{const videos={...p.videos};for(const v of byTopic.get(topic.id)!)videos[v.id]={...videos[v.id],failed:false};change({videos})}}>Rever indicações ocultas</button>}</div>
 const history=p.videos?.[clip.id]
 const latest=attempt??p.attempts.findLast(a=>a.topic===topic.id&&incorrect(a))
 function update(patch:NonNullable<Plan['videos']>[string],min=0){
  const videos={...p.videos,[clip.id]:{...history,...patch}}
  change(min?{videos,sessions:[...p.sessions,{id:uid(),topic:topic.id,kind:'Videoaula',min,day:today()}]}:{videos})
 }
 const completed=history?.seen&&history.attempt===latest?.id
 const next=choices.find(v=>v.id!==clip.id)
 const url='https://www.youtube.com/watch?v='+clip.id+(clip.start?'&t='+clip.start+'s':'')
 const switchTo=(id:string)=>{choose(id);toggle(false);time('0')}
 return <section className="videoBox" aria-label={'Videoaula de '+topic.title}>
  <div className="between"><small>YouTube · {topic.title}</small>{history?.seen&&<small>Já assistida</small>}</div>
  <b>{clip.title}</b><small>{clip.channel}</small>
  {clip.id==="YkP9YGrv4GM"&&<small>Aula em inglês. Revise as funções das camadas FC-0 a FC-4.</small>}
  {clip.id==="znRQ-UsCnlM"&&<small>Introdução em português às redes de armazenamento. Para aprofundar o protocolo, selecione a aula de FCP.</small>}
  {topic.id==="z6"&&<small>Apoio conceitual sobre o ISS. Para a questão 43, confira a definição de estabelecimento prestador na Lei Municipal 4.994/1995 de Sorocaba.</small>}
  {open&&<iframe key={clip.id} title={'Videoaula · '+clip.title} src={'https://www.youtube-nocookie.com/embed/'+clip.id+'?playsinline=1&autoplay=0'+(clip.start?'&start='+clip.start:'')} referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>}
  <div className="actions">
   <button type="button" className="btn soft" onClick={()=>{choose(clip.id);toggle(!open);if(!open)update({opened:new Date().toISOString()})}}><PlayCircle/>{open?'Recolher aula':'Ver aula aqui'}</button>
   {choices.length>1&&<label className="clipSelect">Trocar aula<select aria-label={'Trocar aula de '+topic.title} value={clip.id} onChange={e=>switchTo(e.target.value)}>{choices.map(v=><option key={v.id} value={v.id}>{v.channel} · {v.title}</option>)}</select></label>}
  </div>
  {open&&<>
   <small>Se a aula ficar carregando, abra no YouTube ou escolha outra opção. Marque como indisponível para ocultar esta sugestão neste cargo.</small>
   <div className="actions"><a className="link" target="_blank" rel="noreferrer" href={url}>Abrir no YouTube <ExternalLink size={14}/></a>
    <button type="button" className="link" onClick={()=>{update({failed:true});switchTo(next?.id||'')}}>Vídeo indisponível</button></div>
   {!completed&&<div className="actions">{!study&&<label>Minutos assistidos<input type="number" min={0} max={720} value={minutes} onChange={e=>time(e.target.value)}/></label>}
    <button type="button" disabled={!study&&(!minutes||!Number.isInteger(+minutes)||+minutes<0||+minutes>720)} className="btn primary" onClick={()=>update({seen:today(),attempt:latest?.id},study?0:+minutes)}><Check/>Marcar como assistida</button></div>}
   {study&&<small>Registre os minutos uma única vez ao concluir a atividade.</small>}
   {completed&&<div className="actions"><small>Esta aula ajudou?</small>{[true,false].map(value=><button type="button" className="btn white" key={String(value)} aria-pressed={history?.useful===value} onClick={()=>update({useful:value})}>{history?.useful===value&&<Check/>}{value?'Sim':'Não'}</button>)}</div>}
  </>}
  {!open&&choices.length===1&&<small>Uma aula disponível para este assunto.</small>}
 </section>
}
