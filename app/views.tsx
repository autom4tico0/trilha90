"use client"
import type {useOrigin} from './origin-filter'
import { ClipboardCheck,Check,CheckCircle2,ChevronDown,ChevronLeft,ChevronRight,CircleAlert,Copy,Download,ExternalLink,Flag,Info,Mic,NotebookPen,Pause,Play,Plus,RotateCcw,Search,Share2,SlidersHorizontal,Sparkles,Target,Timer,TriangleAlert,Upload,X } from 'lucide-react'
import React,{ useEffect,useMemo,useRef,useState } from 'react'
import { AppearanceSettings } from './theme'
import {CopySite} from './copy-site'
import {Availability} from './weekly-ui'
import {availability,weekPatch,totalMinutes} from './weekly'
import {VideoLesson} from './video'
import {SourceLink} from './source-link'
import {topicFor} from './papers'
import {index,type Exercise } from './bank'
import { catalogs,official,role,simplified,subjects,type Topic } from './catalog'
import { accuracy,add,diff,fmt,fresh,pareto,pct,pretty,schedule,sum,time,today,uid,type Attempt,type Card,type Plan,type State,type Summary,type Task } from './engine'
import { extract,interpret,readTopics,seedProgram,textProgram } from './import'
import { questionPage } from "./resources"
import { Progress,TaskLine,topicIcon } from './shared'
type Tools={origin:ReturnType<typeof useOrigin>,p:Plan,topics:Topic[],rows:Summary[],agenda:ReturnType<typeof schedule>,metrics:ReturnType<typeof pareto>,now:string,register:(id?:string)=>void,studyTopic:(r:Summary)=>void,study:(t:Task)=>void,questions:(id:string)=>void,quiz:(e:Exercise)=>void,exer:Exercise[],change:(patch:Partial<Plan>)=>void,go:(v:number)=>void,notify:(s:string)=>void,openSettings:()=>void,right:number,answered:number,learned:number,reviewed:number,minutes:number}
type Write={state:State,write:(fn:(s:State)=>State)=>void};
const monthsOpt={day:'2-digit',month:'short'} as const
const dmy=(v:string)=>fmt(v,monthsOpt)
const ac=(a:number,b:number)=>accuracy(a,b).replace('.',',')
const studyLink=(t:Topic,p:Plan)=>'https://www.google.com/search?q='+encodeURIComponent(t.title+' '+t.area+' '+p.board+' concurso aula')
const qLink=(t?:Topic,p?:Plan)=>'https://www.qconcursos.com/questoes-de-concursos/questoes?'+(p?.board.toUpperCase()==='FCC'?'examining_board_ids%5B%5D=1&':'')+'q='+encodeURIComponent(t?.title||'')
function Ext({href,children}:{href:string,children:React.ReactNode}){return <a target="_blank" rel="noopener noreferrer" className="link" href={href}>{children}<ExternalLink size={15}/></a>}
export function Dialog({title,children,close}:{title:string,children:React.ReactNode,close:()=>void}){
 const panel=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
  const d=panel.current!,trigger=document.activeElement,overflow=document.body.style.overflow
  d.showModal()
  document.body.style.overflow='hidden'
  return ()=>{
   d.close()
   document.body.style.overflow=overflow
   if(trigger instanceof HTMLElement&&trigger.isConnected)trigger.focus({preventScroll:true})
  }
 },[])
 useEffect(()=>{panel.current?.scrollTo(0,0)},[title])
 return <dialog aria-label={title} ref={panel} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===panel.current)close()}}><div className="modalBody"><div className="cardHead"><h2>{title}</h2><button className="icon" onClick={close} aria-label="Fechar"><X size={22}/></button></div>{children}</div></dialog>
}
export function AsideHelp(){
 return <section className="source"><h3>Sorocaba · FCC · Edital 02/2026</h3><p>Inscrições de 06/01 a 12/02/2027. Prova prevista para 04/04/2027. Telefonista pela manhã, Analista e Auditor à tarde. Conforme o item 4.7.1.1, apenas a última inscrição no mesmo período é confirmada.</p><p>São 25 questões gerais de peso 1 e 25 específicas de peso 2, com cinco opções e duração de 3 horas. A meta pessoal de 90% corresponde a 45 de 50 acertos. A FCC usa notas padronizadas e exige soma ponderada de pelo menos 150 pontos para habilitação. Confira os itens 7 a 9 e as observações do Anexo II sobre legislação e jurisprudência.</p><div className="actions"><Ext href={official}>Edital oficial</Ext><Ext href="https://recursoshumanos.sorocaba.sp.gov.br/destaques/concursos/">Retificações</Ext><Ext href="https://www.concursosfcc.com.br/">Portal da FCC</Ext></div></section>
}
export function Alert({p,agenda,now}:Pick<Tools,'p'|'agenda'|'now'>){
 return <>{p.preliminary&&<div className="warn"><Info/>Plano provisório. Confira o programa oficial e edite os tópicos em Meus concursos.</div>}
 {p.exam<=now?<div className="warn"><Flag/>O prazo de preparação terminou. Você ainda pode praticar e consultar seu histórico.</div>:agenda.missing>0&&<div className="warn"><TriangleAlert/><span>{agenda.missing} {agenda.missing===1?'tópico pendente':'tópicos pendentes'} de estudo ou revisão até a prova. {agenda.active<2?'Inclua mais dias, se possível.':<>Você reservou {pretty(agenda.capacity)} para uma carga mínima de {pretty(agenda.need)}. Amplie os dias ou minutos para separar estudo e revisão.</>}</span></div>}</>
}
export function CalendarView(x:Tools){
 const {p,agenda,now,openSettings,study,change,notify,learned,reviewed,topics}=x
 const [offset,setOffset]=useState(0),[confirm,ask]=useState('')
 const week=agenda.slots.slice(offset,offset+7)
 const projection=new Map<string,string>()
 agenda.slots.forEach(s=>s.tasks.forEach(t=>{if(t.kind==='Revisão'&&!projection.has(t.topic.id))projection.set(t.topic.id,s.day)}))
 const latest=x.rows.filter(r=>!r.review).map(r=>projection.get(r.topic.id)).filter(Boolean).sort().at(-1)
 return <><div className="pageTitle"><div><h1>Plano de estudos</h1><p>{pretty(totalMinutes(availability(p)))} por semana · {p.days.length} dias ativos · {p.estimate?'Prazo provisório':'Prova em'} {fmt(p.exam)}</p></div><button className="btn white" onClick={openSettings}><SlidersHorizontal/>Ajustar plano</button></div>
 <Alert {...x}/>
 <section className="panel pad"><div className="twin"><div><div className="between"><b>Primeiro estudo</b><span>{learned}/{topics.length}</span></div><Progress value={pct(learned,topics.length)}/></div><div><div className="between"><b>Primeira revisão</b><span>{reviewed}/{topics.length}</span></div><Progress value={pct(reviewed,topics.length)}/></div></div>
 {!agenda.missing&&<div className="notice"><CheckCircle2/>{latest?'Seguindo o plano, você revisará todos os tópicos pelo menos uma vez até '+fmt(latest)+'.':'Todos os tópicos já passaram por uma revisão.'}</div>}
 <p>O calendário é recalculado a cada registro. A primeira revisão pode entrar a partir do próximo dia disponível. Os reforços dependem dos seus erros e do tempo restante.</p></section>
 {week.length>0&&<><div className="between weekNav"><h2>{dmy(week[0].day)} a {dmy(week.at(-1)!.day)}</h2><div className="actions"><button disabled={!offset} className="icon" aria-label="Semana anterior" onClick={()=>setOffset(offset-7)}><ChevronLeft/></button><button className="link" onClick={()=>setOffset(0)}>Hoje</button><button className="icon" aria-label="Próxima semana" disabled={offset+7>=agenda.slots.length} onClick={()=>setOffset(offset+7)}><ChevronRight/></button></div></div>
 {week.map(s=><details className="panel day" key={s.day} open={s.day===now||s.day===week[0].day}><summary><div><b>{s.day===now?'Hoje':fmt(s.day,{weekday:'long'})} · {dmy(s.day)}</b><small>{s.tasks.length? s.tasks.length+(s.tasks.length===1?' atividade · ':' atividades · ')+pretty(sum(s.tasks,t=>t.min)):'Descanso'}</small></div><ChevronDown/></summary>{s.tasks.map((t,i)=><div key={i}><TaskLine task={t} future={s.day!==now} onClick={()=>{if(t.done)ask(t.done);else if(s.day===now)study(t);else x.studyTopic(x.rows.find(r=>r.topic.id===t.topic.id)!)}}/>{confirm&&confirm===t.done&&<div className="actions"><button className="link" onClick={()=>{change({sessions:p.sessions.filter(a=>a.id!==t.done)});ask('');notify('Atividade desfeita.')}}>Desfazer conclusão</button><button className="link" onClick={()=>ask('')}>Manter</button></div>}</div>)}{s.day!==now&&s.tasks.length>0&&<p>Ao abrir uma atividade futura, você pode adiantar o estudo para hoje.</p>}</details>)}</>}
 </>
}
export function Contents(x:Tools){
 const {p,topics,rows,learned,reviewed,studyTopic,questions,metrics}=x
 const [term,search]=useState(''),[status,setStatus]=useState('Todos'),[showAll,toggle]=useState(false)
 const list=rows.filter(r=>simplified(r.topic.area+' '+r.topic.title+' '+r.topic.guide).includes(simplified(term))&&(status==='Todos'||status==='Não estudados'&&!r.learn||status==='A revisar'&&r.learn&&!r.review||status==='Revisados'&&r.review||status==='Prioritários'&&metrics.some(m=>m.topic.id===r.topic.id&&m.focus)))
 return <><div className="pageTitle"><div><h1>Conteúdo programático</h1><p>{topics.length} tópicos · {learned} estudados · {reviewed} revisados</p></div>{!p.topics&&<Ext href={official+'#page=34'}>Consultar Anexo II</Ext>}</div>
 <div className="toolbar"><label className="finder"><Search/><input aria-label="Buscar tópicos" placeholder="Buscar matéria ou tópico" value={term} onChange={e=>search(e.target.value)}/></label><select aria-label="Filtrar tópicos" value={status} onChange={e=>setStatus(e.target.value)}>{['Todos','Não estudados','A revisar','Revisados','Prioritários'].map(a=><option key={a}>{a}</option>)}</select><button className="link" onClick={()=>toggle(!showAll)}>{showAll?'Recolher tudo':'Expandir tudo'}</button></div>
 {(p.topics?[1]:[2,1]).map(group=>{
 const items=list.filter(r=>p.topics||r.topic.weight===group)
 if(!items.length)return null
 return <div key={group}>{!p.topics&&<h3 className="sectionTitle">{group===2?'Conhecimentos específicos':'Conhecimentos gerais'} · Peso {group}</h3>}
 {subjects(items.map(r=>r.topic)).map(ar=>{
 const rr=items.filter(r=>r.topic.area===ar),[Icon,color]=topicIcon(rr[0].topic)
 return <details className="panel day subjects" key={ar+showAll+term+status} open={!!term||showAll||status!=='Todos'}><summary><div className={'tint '+color}><Icon/></div><div className="grow"><b>{ar}</b><small>{rr.filter(r=>r.learn).length} de {rr.length} estudados</small></div><ChevronDown/></summary>
 {rr.map(r=><div className="topicRow" key={r.topic.id}><div className="grow"><b>{r.topic.title}</b><small>{r.review?'Revisado em '+fmt(r.review):r.learn?'A revisar':'Não estudado'}{r.n?' · '+ac(r.ok,r.n)+' de acerto':''}</small></div><button className="link" onClick={()=>questions(r.topic.id)}>Questões</button><button className="btn soft" onClick={()=>studyTopic(r)}>{r.learn?(r.learn===x.now?'Praticar':'Revisar'):'Estudar'}</button></div>)}
 </details>})}</div>})}
 {!list.length&&<p className="empty">Nenhum tópico neste filtro.</p>}
 {!p.topics&&<AsideHelp/>}</>
}
export function Lesson({task:t,p,exer,change,completed,finish,quiz,questions,register,close}:Tools&{task:Task,completed:boolean,finish:(n:number,s:string)=>void,close:()=>void}){
 const topic=t.topic,id=topic.id;
 const [note,setNote]=useState(p.notes[id]||''),[elapsed,setElapsed]=useState(0),[running,run]=useState(false),[m,mins]=useState(String(t.min))
 const start=useRef(0)
 useEffect(()=>{if(!running)return;const timer=setInterval(()=>{const n=Math.floor((Date.now()-start.current)/1000);setElapsed(n);if(n>=t.min*60)run(false)},300);return()=>clearInterval(timer)},[running,t.min])
 const related=exer.filter(a=>a.topic===id)
 const q=p.draft?undefined:related.find(a=>!p.attempts.some(b=>b.question===a.id))||related.find(a=>p.attempts.filter(b=>b.question===a.id).at(-1)?.ok===0)||related[0]
 const sec=Math.max(0,t.min*60-elapsed)
 if(completed)return <div className="stack"><div className="notice"><CheckCircle2/>Atividade concluída. Seu plano foi atualizado.</div><h3>{topic.title}</h3><p>{t.kind==='Estudo'?'Revise o assunto em outro dia para verificar o que ficou na memória.':'Registre como foi a prática para orientar o próximo reforço.'}</p><button className="btn primary" onClick={()=>q?quiz(q):questions(id)}>{q?'Responder questão da prova':'Praticar questões'}</button><button className="btn white" onClick={()=>register(id)}>Registrar resultado externo</button><button className="link" onClick={close}>Voltar ao painel</button></div>
 return <div className="stack">
 <div><small>{topic.area}{p.topics?'':' · Peso '+topic.weight}</small><h2>{topic.title}</h2></div>
 <div className="timer"><Timer/><strong>{String(Math.floor(sec/60)).padStart(2,'0')}:{String(sec%60).padStart(2,'0')}</strong><button className="icon" aria-label="Reiniciar cronômetro" onClick={()=>{setElapsed(0);run(false)}}><RotateCcw size={18}/></button><button disabled={!sec} className="btn soft" onClick={()=>{if(!running)start.current=Date.now()-elapsed*1000;run(!running)}}>{running?<Pause/>:<Play/>}{running?'Pausar':elapsed?'Retomar':'Iniciar foco'}</button></div>
 <div><h3>{t.kind==='Revisão'?'Recupere de memória':'Roteiro de estudo'}</h3><p>{t.kind==='Revisão'?'Antes de consultar a anotação, responda de memória. ':''}{topic.guide}</p></div>
 <div className="actions"><Ext href={studyLink(topic,p)}>Buscar material</Ext><Ext href={questionPage(topic)||qLink(topic,p)}>Buscar questões</Ext>{!p.topics&&<Ext href={official+'#page='+(topic.weight===1?34:p.id==='aud'?40:37)}>Edital</Ext>}</div>
 <VideoLesson key={id} p={p} topic={topic} change={change} study/>
 <label>Minhas anotações<textarea rows={3} placeholder="Explique com suas palavras e anote dúvidas…" value={note} maxLength={5000} onChange={e=>setNote(e.target.value)} onBlur={()=>{if(note!==p.notes[id])change({notes:{...p.notes,[id]:note}})}}/></label>
 <label>Tempo estudado em minutos<input type="number" min={1} max={720} value={m} onChange={e=>mins(e.target.value)}/></label>
 <button className="btn primary" disabled={!Number.isInteger(+m)||+m<1||+m>720} onClick={()=>{run(false);finish(+m,note)}}><Check/>Concluir atividade</button>
 </div>
}

function TopicSelect({topics,value,onChange,optional=false}:{topics:Topic[],value:string,onChange:(s:string)=>void,optional?:boolean}){
 return <label>Tópico<select value={value} onChange={e=>onChange(e.target.value)} required={!optional}><option value="">{optional?'Todos os tópicos':'Escolha o assunto'}</option>{subjects(topics).map(ar=><optgroup key={ar} label={ar}>{topics.filter(t=>t.area===ar).map(t=><option key={t.id} value={t.id}>{t.title}</option>)}</optgroup>)}</select></label>
}
export function QuestionHub({p,origin,topics,register,quiz,exer,preset,go,change}:Tools&{preset:string}){
 const [item,set]=useState(preset),[filter,choose]=useState(''),[mode,toggle]=useState('Todas')
 const t=topics.find(x=>x.id===item)
 const isFCC=p.board.toUpperCase()==='FCC'
 const bucket=topics.filter(t=>!filter||t.area===filter)
 const bySubject=questionPage(t||bucket.find(t=>t.area===filter))
 const list=exer.filter(b=>(!item||b.topic===item)&&(!filter||bucket.some(x=>x.id===b.topic)))
 const results=useMemo(()=>new Map(p.attempts.filter(a=>a.question).map(a=>[a.question,a])),[p.attempts])
 const recent=(id:string)=>results.get(id)
 const [limit,more]=useState(15)
 const shown=list.slice().sort((a,b)=>Number(!!recent(a.id))-Number(!!recent(b.id))).filter(b=>mode==='Todas'||(mode==='Inéditas'?!recent(b.id):recent(b.id)?.ok===0))
 return <><div className="pageTitle"><div><h1>Questões</h1><p>Treine aqui ou registre os resultados de outros bancos.</p></div><div className="actions">{!p.topics&&<button className="btn primary" onClick={()=>go(8)}><ClipboardCheck/>{p.draft?'Voltar ao simulado':'Simulado de 50 questões'}</button>}<button className="btn white" onClick={()=>register(item)}><Plus/>Registrar questões</button></div></div>
 {!p.topics&&origin.controls}
 <div className="panel pad twin"><label>Matéria<select value={filter} onChange={e=>{choose(e.target.value);set('');more(15)}}><option value="">Todas as matérias</option>{subjects(topics).map(a=><option key={a}>{a}</option>)}</select></label><TopicSelect topics={bucket} value={item} onChange={id=>{set(id);more(15)}} optional/></div>
 <section className="panel pad"><div className="cardHead"><h2>Bancos de questões</h2></div>
 <div className="actions resourceLinks">{bySubject&&<Ext href={bySubject}>Questões da matéria</Ext>}<Ext href={t?qLink(t,p):isFCC?'https://www.qconcursos.com/questoes-de-concursos/bancas/fcc/':qLink()}>Qconcursos {t?'· busca por tópico':isFCC?'· FCC':''}</Ext>{p.id==='ti'&&<Ext href="https://www.pciconcursos.com.br/provas/analista-de-sistema">PCI · Provas de analista</Ext>}<Ext href={isFCC?'https://www.tecconcursos.com.br/bancas/fcc':'https://www.tecconcursos.com.br/'}>TEC Concursos {isFCC?'· FCC':''}</Ext><Ext href={'https://www.google.com/search?q='+encodeURIComponent('questões de concurso '+p.board+' '+(t?.title||filter||p.name)+' gabarito')}>Outras questões</Ext></div><p>Os links abrem em outra aba e podem exigir cadastro. Selecione o assunto no banco e use “Registrar questões” ao voltar.</p></section>
 {t&&<VideoLesson key={t.id} p={p} topic={t} change={change}/>}
 {p.draft&&<div className="warn">Treino e aulas suspensos até entregar o simulado deste cargo.</div>}
 <div className="pageTitle sub"><div><h2>Questões de provas anteriores · {shown.length}</h2><p>Abra o PDF original e marque a resposta aqui.</p></div><select aria-label="Filtrar tentativas" value={mode} onChange={e=>{toggle(e.target.value);more(15)}}>{['Todas','Inéditas','Errei'].map(v=><option key={v}>{v}</option>)}</select></div>
 {shown.slice(0,limit).map(b=>{const a=recent(b.id);return <button key={b.id} disabled={!!p.draft} className="panel questionRow" onClick={()=>quiz(b)}><div className="grow"><small>{topicFor(b.topic,topics).title} · Vunesp 2022 · {a?(a.pick===-1?'Em branco':a.ok?'Acertou':'Errou'):'Inédita'}</small><b>{b.prompt}</b></div><ChevronRight/></button>})}
 {shown.length>limit&&<button className="btn soft" onClick={()=>more(limit+15)}>Ver mais questões</button>}
 {!shown.length&&<div className="panel pad"><h3>{list.length?'Nenhuma questão neste filtro':'Treine com os bancos acima'}</h3><p>{list.length?'Mude o filtro para ver todas as questões.':'Ainda não há questões verificadas para esta seleção. Use os links de prática ou escolha outro assunto.'}</p><button className="link" onClick={()=>{set('');choose('');toggle('Todas')}}>Limpar filtros</button></div>}
 </>
}
export function QuestionForm({now,topics,selected,commit}:Tools&{selected:string,commit:(v:Attempt)=>void}){
 const [item,set]=useState(selected),[n,total]=useState(''),[ok,right]=useState(''),[note,annotate]=useState('')
 const valid=!!item&&!!n&&ok!==''&&Number.isInteger(+n)&&Number.isInteger(+ok)&&+n>0&&+n<=10000&&+ok>=0&&+ok<=+n
 return <form className="stack" onSubmit={e=>{e.preventDefault();if(valid)commit({id:uid(),day:now,topic:item,n:+n,ok:+ok,note})}}>
 <p>Lance um assunto por vez para que o plano consiga identificar suas dificuldades.</p><TopicSelect topics={topics} value={item} onChange={set}/>
 <div className="twin"><label>Total de questões<input required type="number" placeholder="Ex. 10" min={1} max={10000} value={n} onChange={e=>total(e.target.value)}/></label><label>Acertos<input required type="number" placeholder="Ex. 8" min={0} max={+n||10000} value={ok} onChange={e=>right(e.target.value)}/></label></div>
 {valid&&<div className="notice"><Target/>{ac(+ok,+n)} de acerto · {+n- +ok} {+n- +ok===1?'erro':'erros'}</div>}{n&&ok&&+ok>+n&&<small className="redTxt">Acertos não podem exceder o total.</small>}
 <label>Fonte e observações (opcional)<textarea rows={3} value={note} maxLength={1200} onChange={e=>annotate(e.target.value)} placeholder="O que gerou a dúvida? Qual regra precisa rever?"/></label>
 <button className="btn primary" type="submit" disabled={!valid}><Check/>Salvar resultado</button></form>
}
export function Quiz({item,record,last,close,now,exer,topics,quiz,p,change}:Tools&{item:Exercise,record:(a:Attempt)=>void,last:Attempt,close:()=>void}){
 const [selected,select]=useState<number>()
 const answered=last.question===item.id
 const topic=topicFor(item.topic,topics)
 const fresh=exer.filter(e=>e.id!==item.id&&!p.attempts.some(a=>a.question===e.id))
 const next=fresh.find(e=>e.topic===item.topic)??fresh[0]
 if(p.draft||!item.source||!exer.includes(item))return <p>O treino está indisponível. Consulte o histórico ou finalize o simulado.</p>
 return <div className="stack"><small>{topic.title}</small><h3>{item.prompt}</h3><SourceLink item={item} corrected={answered}/><div className="letters options">{item.options.map((v,i)=><button key={i} aria-pressed={selected===i} disabled={answered} onClick={()=>select(i)} className={'option '+(answered?i===item.answer?'correct':i===selected?'incorrect':'':i===selected?'selected':'')}><strong>{v}</strong></button>)}</div>
 {answered?<><div className={last.ok?'notice':'warn'}>{last.ok?<CheckCircle2/>:<CircleAlert/>}<div><b>{last.ok?'Você acertou!':'Resposta correta · '+'ABCDE'[item.answer]}</b><p>{item.explain}</p></div></div>{!last.ok&&<VideoLesson p={p} topic={topic} attempt={last} change={change}/>}<div className="actions">{next&&<button className="btn primary" onClick={()=>quiz(next)}>{next.topic===item.topic?'Outra do mesmo assunto':'Próxima inédita de outro assunto'}</button>}<button className="btn white" onClick={close}>Encerrar</button></div></>:<button className="btn primary" disabled={selected===undefined} onClick={()=>record({id:uid(),question:item.id,pick:selected,topic:item.topic,n:1,ok:Number(selected===item.answer),day:now})}>Confirmar resposta</button>}</div>
}
export function Performance({go,p,metrics,rows,right,answered,reviewed,topics,register,studyTopic,change,notify}:Tools){
 const ids=subjects(topics)
 const totalErrors=answered-right
 const standalone=p.attempts.filter(a=>!a.examId)
 const [period,range]=useState('7'),[ask,confirm]=useState(''),[expand,all]=useState(false)
 const visible=expand?metrics:metrics.slice(0,8)
 const selected=metrics.filter(r=>r.focus);
 const days=Array.from({length:+period},(_,i)=>add(today(),i-Number(period)+1))
 const track=days.map(day=>{const list=p.attempts.filter(a=>a.day===day);return {day,n:sum(list,a=>a.n),ok:sum(list,a=>a.ok)}})
 return <><div className="pageTitle"><div><h1>Desempenho</h1><p>{right} {right===1?'acerto':'acertos'} · {totalErrors} {totalErrors===1?'erro':'erros'} · {reviewed} de {topics.length} tópicos revisados</p></div><button className="btn primary" onClick={()=>register()}><Plus/>Registrar questões</button></div>
 <section className="panel pad"><div className="cardHead"><h2>Acertos · {ac(right,answered)}</h2><select aria-label="Período" value={period} onChange={e=>range(e.target.value)}><option value="7">7 dias</option><option value="14">14 dias</option><option value="30">30 dias</option></select></div>
 <p>{answered?right/answered>=.9?'Meta de 90% atingida no acumulado de treinos.':((.9-right/answered)*100).toFixed(1).replace('.',',')+' pontos percentuais até a meta de 90%.':'A meta de treino é 90%. Responda questões para acompanhar sua evolução.'}</p>
 <div className="trend"><div className="goalRule"><span>90%</span></div>{track.map(({day,n,ok},i)=><div className="barCol" key={day} title={fmt(day)+' · '+ok+'/'+n}><i style={{height:n?Math.max(1,100*ok/n)+'%':'0%'}} className={ok/n>=.9?'great':''}>{n>0&&+period<=14&&<em>{pct(ok,n)}%</em>}</i><small>{i%Math.ceil(+period/7)===0?day.slice(-2)+'/'+day.slice(5,7):''}</small></div>)}</div><small>Acerto diário · Barras verdes indicam a meta alcançada. Dias sem questões ficam em branco.</small></section>
 <section className="panel pad"><h2>Diagrama de Pareto</h2>
 {metrics.length?<><p>{selected.length===1?'O tópico destacado concentra':'Os '+selected.length+' tópicos destacados concentram'} {pct(sum(selected,r=>r.errors),sum(metrics,r=>r.errors))}% dos erros nos tópicos do edital. O plano prioriza esse grupo nos reforços, sem deixar de lado o restante.</p>
 <div className="paretoKey"><b>Erros por tópico</b><span>Percentual acumulado</span></div>
 <div className="pareto">{visible.map((r,i)=><button className="paretoBar" key={r.topic.id} onClick={()=>studyTopic(r)}><span>{r.topic.title}</span><div><i style={{width:r.errors/metrics[0].errors*100+'%',backgroundColor:r.focus?'var(--chart-violet)':'var(--chart-muted)'}}/><em style={{left:r.cumulative+'%'}}/>{i>0&&<svg viewBox="0 0 100 100" preserveAspectRatio="none"><line x1={visible[i-1].cumulative} y1={0} x2={r.cumulative} y2={100} vectorEffect="non-scaling-stroke" stroke="var(--chart-line)" strokeWidth={2}/></svg>}</div><strong>{r.errors}</strong><b>{Math.round(r.cumulative)}%</b></button>)}</div>
 {metrics.length>8&&<button className="link" onClick={()=>all(!expand)}>{expand?'Mostrar menos':'Todos os tópicos'}</button>}
 </>:<div className="empty"><Target/><p>{answered?'Nenhum erro registrado nos tópicos do edital.':'Assim que houver erros, você verá quais assuntos somam 80% deles. A proporção de assuntos pode ser maior ou menor que 20%.'}</p></div>}
 </section>
 <section className="panel pad"><h2>Por matéria</h2>{ids.map(id=>{const rs=rows.filter(r=>r.topic.area===id),n=sum(rs,r=>r.n),ok=sum(rs,r=>r.ok);return <div key={id} className="matrix"><div className="grow"><b>{id}</b><small>{ok} {ok===1?'acerto':'acertos'} · {n-ok} {n-ok===1?'erro':'erros'}</small></div><Progress value={pct(ok,n)}/><b>{ac(ok,n)}</b></div>})}</section>
 {!!p.exams?.length&&<section className="panel pad"><div className="cardHead"><h2>Simulados · {p.exams.length}</h2><button className="link" onClick={()=>go(8)}>Ver histórico</button></div><p>Último resultado · {p.exams.at(-1)!.correct}/50 acertos ({p.exams.at(-1)!.correct*2}%)</p></section>}
 <section className="panel pad"><h2>Treinos avulsos e registros externos</h2>{!standalone.length&&<p>Nenhum registro ainda.</p>}{standalone.reverse().map(a=><div className="matrix" key={a.id}><div className="grow"><small>{fmt(a.day)} · {a.question?index.get(a.question)?.source?'Vunesp 2022':'Arquivo autoral':'Registro externo'}</small><b>{topicFor(a.topic,p.archivedTopics?.length?[...topics,...p.archivedTopics]:topics).title}</b>{a.note&&<p>{a.note}</p>}</div><strong>{a.ok}/{a.n}</strong>{ask===a.id?<div className="actions"><button className="link redTxt" onClick={()=>{change({attempts:p.attempts.filter(x=>x.id!==a.id)});confirm('');notify('Registro removido.')}}>Excluir</button><button className="link" onClick={()=>confirm('')}>Cancelar</button></div>:<button className="icon" aria-label="Remover registro" onClick={()=>confirm(a.id)}><X size={17}/></button>}</div>)}</section></>
}
export function Errors({p,rows,topics,exer,quiz,change,studyTopic,go}:Tools){
 const [show,toggle]=useState(false),[limit,more]=useState(15)
 if(p.draft)return <section className="panel pad"><h2>Caderno de erros</h2><p>Entregue o simulado para rever as correções.</p><button className="btn soft" onClick={()=>go(8)}>Voltar ao simulado</button></section>
 const list=p.attempts.filter(a=>a.n>a.ok&&!!a.resolved===show).slice().reverse()
 return <><div className="pageTitle"><div><h1>Caderno de erros</h1><p>Revise a causa de cada erro e tente outra vez.</p></div><button className="btn white" onClick={()=>{toggle(!show);more(15)}}>{show?'Ver pendentes':'Ver resolvidos'}</button></div>
 {!list.length&&<div className="panel empty"><NotebookPen/><h3>{show?'Nenhum erro marcado como resolvido':'Nenhum erro pendente'}</h3><button onClick={()=>go(3)} className="link">Praticar questões</button></div>}
 {list.slice(0,limit).map(a=>{const r=rows.find(r=>r.topic.id===a.topic),topic=topicFor(a.topic,p.archivedTopics?.length?[...topics,...p.archivedTopics]:topics),b=index.get(a.question||'')
 const next=exer.find(e=>e.topic===a.topic&&e.id!==a.question&&!p.attempts.some(x=>x.question===e.id))
 return <section className="panel pad" key={a.id}><small>{fmt(a.day)} · {a.examId&&'Simulado · '}{a.n-a.ok} de {a.n} {a.n===1?'incorreta':'incorretas'}</small><h3>{topic.title}</h3>{b&&<><p>{b.prompt}</p><SourceLink item={b} corrected/><details><summary>Ver correção</summary><p>{a.pick===-1?'Você deixou em branco.':'Sua resposta · '+b.options[a.pick!]}<br/>Gabarito · {b.options[b.answer]}</p><p>{b.explain}</p></details></>}<VideoLesson p={p} topic={topic} change={change} attempt={a}/><textarea rows={2} key={a.id} aria-label={"Anotação sobre "+topic.title} placeholder="Por que errei? Como evitar repetir?" defaultValue={a.note||''} maxLength={1200} onBlur={e=>change({attempts:p.attempts.map(k=>k.id===a.id?{...k,note:e.target.value}:k)})}/>
 <div className="actions">{next&&<button className="btn soft" onClick={()=>quiz(next)}>Outra do mesmo assunto</button>}{b?.source&&exer.includes(b)?<button className="btn soft" onClick={()=>quiz(b)}>Tentar novamente</button>:r?<button className="btn soft" onClick={()=>studyTopic(r)}>Retomar assunto</button>:null}<button className="link" onClick={()=>change({attempts:p.attempts.map(k=>k.id===a.id?{...k,resolved:!k.resolved}:k)})}>{show?'Reabrir':'Marcar como resolvido'}</button></div></section>})}
 {list.length>limit&&<button className="btn soft" onClick={()=>more(limit+15)}>Ver mais registros</button>}</>
}

export function Groups({state,write,p,notify,metrics,topics}:Tools&Write){
 const [front,question]=useState(''),[back,answer]=useState(''),[author,name]=useState(''),[paste,setPaste]=useState(''),[mode,choose]=useState(false),[copyText,manual]=useState('')
 const addCard=(a:string,f:string,b:string)=>{const card={id:uid(),author:a.slice(0,70),front:f.trim().slice(0,1000),back:b.trim().slice(0,2000)};write(v=>({...v,shared:[card,...v.shared]}));question('');answer('');setPaste('');notify('Cartão adicionado ao grupo.')}
 const invite=(s:Card)=>'Trilha90 • '+s.author+'\nPergunta • '+s.front+'\nResposta • '+s.back
 async function share(text:string,copy=false){
  if(!copy&&navigator.share){try{await navigator.share({text});return}catch(e){if(e instanceof Error&&e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(text);notify('Copiado. Envie o texto para seu grupo.')}catch{manual(text)}
 }
 const fromText=()=>{const m=paste.match(/Trilha90 • ([^\n]+)\nPergunta • ([\s\S]+?)\nResposta • ([\s\S]+)/);if(!m)return notify('Cole o texto completo do cartão, incluindo a resposta.');addCard(m[1],m[2],m[3])}
 const focus=metrics[0]?.topic||topics[0]
 return <><div className="pageTitle"><div><h1>Estudo em grupo</h1><p>Troque perguntas por mensagem. Só o cartão escolhido sai do painel.</p></div></div>
 <div className="panel pad"><div className="cardHead"><h2>{mode?'Receber cartão':'Criar cartão'}</h2><button className="link" onClick={()=>choose(!mode)}>{mode?'Criar cartão':'Importar cartão'}</button></div>
 {mode?<div className="stack"><label>Texto recebido<textarea rows={5} value={paste} onChange={e=>setPaste(e.target.value)} placeholder="Cole aqui o cartão Trilha90 completo."/></label><button className="btn primary" disabled={!paste.trim()} onClick={fromText}>Adicionar à coleção</button></div>:<div className="stack">
 <p>Crie uma pergunta e peça que alguém responda antes de conferir o verso. Para incluir uma sugestão do grupo, preencha o campo de autoria.</p>
 <label>Pergunta<textarea rows={2} maxLength={1000} value={front} onChange={e=>question(e.target.value)}/></label>
 <button className="link" onClick={()=>{question('Como você explicaria “'+focus.title+'” com um exemplo?');answer(p.notes[focus.id]||'')}}><Sparkles size={16}/>Usar sugestão do plano</button>
 <label>Resposta<textarea rows={3} maxLength={2000} value={back} onChange={e=>answer(e.target.value)}/></label><label>Autoria (opcional)<input placeholder={state.user.split(' ')[0]} maxLength={70} value={author} onChange={e=>name(e.target.value)}/></label>
 <button className="btn primary" disabled={!front.trim()||!back.trim()} onClick={()=>addCard(author.trim()||state.user.split(' ')[0],front,back)}>Salvar cartão</button></div>}</div>
 {copyText&&<label>Copie este texto para compartilhar<textarea readOnly onFocus={e=>e.target.select()} value={copyText}/></label>}
 <h2 className="sectionTitle">Coleção compartilhável · {state.shared.length}</h2>
 {state.shared.map(c=><div className="panel pad" key={c.id}><small>Por {c.author}</small><h3>{c.front}</h3><details><summary>Mostrar resposta</summary><p>{c.back}</p></details><div className="actions"><button className="btn soft" onClick={()=>share(invite(c))}><Share2/>Compartilhar cartão</button><button className="link" onClick={()=>share(c.front,true)}><Copy size={16}/>Copiar só a pergunta</button></div></div>)}</>
}
export function SettingsForm({p,now,write,state,close,status,clearLocal,notify}:Tools&Write&{close:()=>void,status:string,clearLocal:()=>void}){
 const [nick,user]=useState(state.user),[weekly,update]=useState(()=>availability(p)),[exam,date]=useState(p.exam)
 const valid=!!nick.trim()&&weekly.some(Boolean)&&!!exam&&diff(now,exam)<=3660
 const exportData=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Trilha90-'+now+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return <form className="stack" onSubmit={e=>{e.preventDefault();if(!valid)return;write(v=>({...v,user:nick.trim(),plans:v.plans.map(x=>x.id===p.id?{...x,...weekPatch(weekly),exam,estimate:p.estimate&&p.exam===exam}:x)}));close();notify('Horários atualizados. Seu plano foi recalculado.')}}>
 <AppearanceSettings/>
 <label>Seu nome<input required maxLength={60} value={nick} onChange={e=>user(e.target.value)}/></label>
 <h3>{p.name}</h3><Availability p={p} now={now} values={weekly} onChange={update}/>
 <label>{p.estimate?'Prazo provisório':'Data da prova'}<input type="date" required max={add(now,3660)} value={exam} onChange={e=>date(e.target.value)}/></label>
 <small>Os horários e a meta valem apenas para este cargo. Seu histórico será mantido.</small>
 <button type="submit" className="btn primary" disabled={!valid}>Salvar alterações</button><div className="divider"/>
 <CopySite/>
 <h3>Dados de estudo</h3><p>{status==='local'?'O progresso fica neste navegador.':'Os registros ficam vinculados à sua conta, com uma cópia neste navegador.'} Exporte o histórico de todos os seus planos em JSON.</p><button type="button" className="btn white" onClick={exportData}><Download/>Exportar meus dados</button>{status==='conflict'&&<button type="button" className="link" onClick={()=>{if(window.confirm('Substituir o histórico deste navegador pelo da conta? Exporte a cópia local antes de continuar.'))clearLocal()}}>Carregar dados da conta</button>}</form>
}
type Dictation={
 lang:string, continuous:boolean, interimResults:boolean,
 start():void, stop():void, abort():void,
 onresult:(event:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void,
 onerror:()=>void, onend:()=>void
}
type DictationWindow=Window & {SpeechRecognition?:new()=>Dictation,webkitSpeechRecognition?:new()=>Dictation}
export function ImportForm({now,original,save,selectPlan}:{now:string,original?:Plan,save:(p:Plan)=>void,selectPlan:(id:string)=>void}){
 const [name,job]=useState(original?.name||''),[org,employer]=useState(original?.org||''),[board,banca]=useState(original?.board||''),[exam,date]=useState(original?.exam||''),[words,speak]=useState(''),[recording,listen]=useState(false),[message,feedback]=useState(''),[busy,wait]=useState(false)
 const [raw,text]=useState(original?.topics?.map(t=>t.area+': '+(t.guide.includes(' • ')?t.guide.split(' • ')[0]:t.title)).join('\n')||''),[checked,check]=useState(!original?.preliminary&&!!original),[full,keep]=useState('')
 const [confirm,ok]=useState(false),[estimate,markEstimate]=useState(!!original?.estimate)
 const templates=useMemo(()=>Object.values(catalogs).flat(),[])
 const mic=useRef<Dictation>(null)
 const topicList=useMemo(()=>readTopics(raw),[raw])
 const mapped=role(name+' '+words)
 const local=simplified(name+' '+org+' '+words).includes('sorocaba')&&mapped
 const apply=(v:string)=>{
  const info=interpret(v)
  if(info.name)job(info.name.slice(0,140))
  if(info.org)employer(info.org.slice(0,130))
  if(info.board)banca(info.board.slice(0,70))
  if(info.exam){date(info.exam);markEstimate(false)}
  else if(!exam){date(add(now,90));markEstimate(true)}
  if(info.program){text(seedProgram(info.program,templates));check(false)}
  const key=role(v)
  if(key&&simplified(v).includes('sorocaba')&&!original&&!info.program){selectPlan(key);return}
  if(!key&&!info.program&&!raw){text(seedProgram('',templates));check(false)}
  feedback(info.program?'Confira os tópicos sugeridos a partir das matérias que você informou.':key?'Usamos o cargo semelhante em Sorocaba como referência até você incluir o programa oficial.':'Sugestão inicial de Português e Lógica. Importe o edital para substituir esta base pelo programa do seu cargo.')
 }
 useEffect(()=>()=>mic.current?.abort(),[])
 const dictate=()=>{
   const {SpeechRecognition,webkitSpeechRecognition}=window as DictationWindow
   const Rec=SpeechRecognition||webkitSpeechRecognition
   if(!Rec){feedback('Este navegador não oferece ditado. Use o microfone do teclado ou digite o pedido.');return}
   if(recording){mic.current?.stop();return}
   try{
    const r=mic.current=new Rec();r.lang='pt-BR';r.continuous=false;r.interimResults=false;
    r.onresult=e=>{const s=e.results[0]?.[0]?.transcript;if(s){speak(s);apply(s)}}
    r.onerror=()=>feedback('Não foi possível captar a voz. Verifique o microfone ou digite o pedido.')
    r.onend=()=>listen(false);feedback('');listen(true);r.start()
   }catch{listen(false);feedback('Não foi possível ativar o microfone. Digite o pedido.')}
 }
 const file=async(f?:File)=>{
   if(!f)return;if(f.size>30000000){feedback('Use um documento de até 30 MB.');return}
   wait(true);feedback('Lendo o documento…')
   try{const content=await extract(f)
    if(!content.trim())throw Error()
    keep(content);const excerpt=textProgram(content,name);text(excerpt);check(false)
    const d=content.match(/(?:prova[s]? (?:objetiva[s]?)?|aplica[çc][ãa]o)[\s\S]{0,130}?(\d\d)\/(\d\d)\/(20\d\d)/i)
    if(d&&(!exam||estimate)){date(d[3]+'-'+d[2]+'-'+d[1]);markEstimate(false)}
    feedback('Confira a data, os títulos e os limites do trecho. Remova cargos e regras que não fazem parte da sua prova.')
   }catch{feedback('Não consegui extrair o texto. Para PDF digitalizado, cole o conteúdo programático manualmente.')}finally{wait(false)}
 }
 const items=topicList.length?topicList:catalogs[mapped]||[]
 const imported=items.map((t,i)=>{
  const match=templates.find(tmp=>tmp.title===t.title&&tmp.area===t.area)
  return match?{...match,weight:1}:{...t,id:'t'+i+'-'+simplified(t.title).slice(0,25)}
 })
 if(original){
  const old=[...original.topics||[],...original.archivedTopics||[]]
  const keys=new Set<string>()
  for(const t of imported){
   const match=old.find(k=>k.title===t.title&&k.area===t.area)
   t.id=match?.id||t.id
   while(keys.has(t.id)||(!match&&old.some(o=>o.id===t.id)))t.id+='_'
   keys.add(t.id)
  }
 }
 const orphan=original?.topics?.filter(t=>!imported.some(i=>i.id===t.id)&&(original.attempts.some(a=>a.topic===t.id)||original.sessions.some(a=>a.topic===t.id)||original.notes[t.id]))||[]
 const valid=name.trim()&&exam&&Number.isFinite(+time(exam))&&add(exam,0)===exam&&diff(now,exam)>0&&diff(now,exam)<=3660&&items.length&&items.length<=400&&!busy&&(!orphan.length||confirm)
 function submit(){
   if(!valid)return
   const base=original||fresh(name.trim(),org.trim(),uid(),exam,board.trim())
   const archivedTopics=[...base.archivedTopics||[],...orphan].filter(t=>!imported.some(i=>i.id===t.id))
   save({...base,org:org.trim()||'Meu concurso',board:board.trim()||'Banca a confirmar',name:name.trim(),topics:imported,exam,estimate,preliminary:!checked||!topicList.length,archivedTopics})
 }
 return <div className="stack">
 <label>Fale ou escreva seu concurso<textarea rows={3} value={words} onChange={e=>speak(e.target.value)} placeholder="Prefeitura de Santos, cargo de técnico, banca Vunesp, prova 20 de junho de 2027, matérias Português, Lógica e Informática"/></label>
 <div className="actions"><button className="btn soft" onClick={dictate}><Mic/>{recording?'Parar ditado':'Falar'}</button><button className="btn white" disabled={!words.trim()} onClick={()=>apply(words)}>Preencher dados</button></div>
 {message&&<div className="notice"><Info/>{message}</div>}
 <label>Cargo ou concurso<input value={name} maxLength={140} onChange={e=>job(e.target.value)}/></label>
 <label>Órgão<input value={org} maxLength={130} onChange={e=>employer(e.target.value)}/></label>
 <div className="twin"><label>Banca<input value={board} maxLength={70} onChange={e=>banca(e.target.value)}/></label><label>{estimate?'Prazo provisório':'Data da prova'}<input type="date" value={exam} min={add(now,1)} max={add(now,3660)} onChange={e=>{date(e.target.value);markEstimate(false)}}/></label></div>
 {estimate&&<small>Sem data informada, o plano usa um prazo provisório de 90 dias. Preencha a data oficial quando confirmada.</small>}
 {local&&!original&&<button className="btn soft" onClick={()=>selectPlan(mapped)}>Abrir plano de Sorocaba já disponível</button>}
 <div className="actions"><label className="btn white file"><Upload/>Importar PDF ou TXT<input type="file" accept=".pdf,.txt" onChange={e=>{file(e.target.files?.[0]);e.target.value=''}}/></label>
 <Ext href={'https://www.google.com/search?q='+encodeURIComponent('edital conteúdo programático '+org+' '+name+' '+board+' filetype:pdf')}>Procurar edital</Ext></div>
 {full&&<button className="link" onClick={()=>text(textProgram(full,name))}>Extrair de novo para este cargo</button>}
 <label>Programa de estudos<textarea rows={6} value={raw} onChange={e=>{text(e.target.value);ok(false)}} placeholder={'Uma matéria por linha, com tópicos separados por ponto e vírgula.\nPortuguês: crase; pontuação\nMatemática: porcentagem; frações'}/></label>
 <small>PDFs com texto selecionável são lidos neste aparelho. A divisão é automática e pode precisar de correções.</small>
 {!topicList.length&&mapped&&<p>Sem outro programa, usaremos como referência os tópicos de {catalogs[mapped].length} blocos do cargo equivalente em Sorocaba. O plano ficará provisório.</p>}
 {items.length>0&&<details><summary>Conferir {items.length} tópicos</summary><ol>{items.map((t,i)=><li key={i}>{t.area} · {t.title}</li>)}</ol></details>}
 {items.length>400&&<small>Restrinja o trecho ao seu cargo, com até 400 tópicos por plano.</small>}
 {topicList.length>0&&<label className="check"><input type="checkbox" checked={checked} onChange={e=>check(e.target.checked)}/>Conferi estes tópicos com o edital oficial.</label>}
 {orphan.length>0&&<label className="check"><input type="checkbox" checked={confirm} onChange={e=>ok(e.target.checked)}/>Arquivar {orphan.length} tópicos fora do plano. Os registros e as anotações serão preservados.</label>}
 <button className="btn primary" disabled={!valid} onClick={submit}>{original?'Atualizar plano':'Gerar plano de estudos'}</button></div>
}

