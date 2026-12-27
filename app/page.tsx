"use client";
import { finishExam,remaining as timeRemaining } from './simulations'
import { ThemeToggle } from './theme'
import { Simulations } from './simulated'
import { encodeProgress,decodeProgress } from './storage'
import { Bell,ClipboardCheck,BookOpen,BrainCircuit,CalendarDays,ChartNoAxesCombined,Check,ChevronDown,ChevronRight,Clock3,CloudCheck,Flag,GraduationCap,HelpCircle,LayoutDashboard,ListChecks,Menu,NotebookPen,PanelLeft,Play,Plus,Settings,SlidersHorizontal,Sparkles,Target,TriangleAlert,UsersRound,X,type LucideIcon } from 'lucide-react';
import React,{ useEffect,useMemo,useRef,useState } from "react";
import { forTopics,type Exercise } from './bank';
import { catalogs,codes,names,PREF,shifts,subjects } from './catalog';
import { accuracy,diff,fmt,fresh,pareto,pct,pretty,schedule,sum,summarize,today,uid,type Attempt,type Plan,type State,type Summary,type Task } from './engine';
import { Progress,TaskLine } from './shared';
import { Alert,AsideHelp,CalendarView,Contents,Dialog,Errors,Groups,ImportForm,Lesson,Performance,QuestionForm,QuestionHub,Quiz,SettingsForm } from './views';
const nav:[string,LucideIcon][]=[['Visão geral',LayoutDashboard],['Plano de estudos',CalendarDays],['Conteúdo',BookOpen],['Questões',ListChecks],['Desempenho',ChartNoAxesCombined],['Caderno de erros',NotebookPen],['Estudo em grupo',UsersRound],['Meus concursos',GraduationCap]]
const init=():State=>({active:'ti',user:'Susan Anderson',plans:Object.entries(names).map(([id,name])=>fresh(name,PREF,id)),shared:[]})
const key='trilha90.v1'

type Status='loading'|'local'|'saved'|'saving'|'error'|'conflict'|'volatile';
function useProgress(){
 const [state,set]=useState<State>(init),[status,statusSet]=useState<Status>('loading')
 const mem=useRef({version:0,cloud:false,busy:false,pending:null as State|null,hold:false,current:state})
 const data=mem.current;
 const cache=(v:State,dirty:boolean)=>{
  try{localStorage.setItem(key,JSON.stringify({version:data.version,data:encodeProgress(v),dirty}));return true}catch{return false}
 }
 useEffect(()=>{
  let current=true
  async function load(){
   let local:any
   try{local=JSON.parse(localStorage.getItem(key)||'null')}catch{}
   const apply=(raw:State)=>{const st=decodeProgress(raw);data.current=st;set(st)}
   try{
    const response=await fetch('/api/progresso',{cache:'no-store',signal:AbortSignal.timeout(8500)})
    if(!current)return
    if(response.status===401){if(local?.data)apply(local.data);statusSet('local');return}
    if(!response.ok)throw Error()
    const remote=await response.json() as {data:State|null,version:number};if(!current)return;
    data.cloud=true;data.version=remote.version
    if(local?.dirty&&local.data){
      apply(local.data);
      if(remote.version!==local.version&&JSON.stringify(remote.data)!==JSON.stringify(local.data)){data.hold=true;statusSet('conflict');return}
      if(remote.version===local.version){data.pending=data.current;void flush();return}
    }else if(remote.data)apply(remote.data)
    else if(local?.data&&!local.version){apply(local.data);data.pending=data.current;void flush();return}
    cache(data.current,false);statusSet('saved')
   }catch{if(current){if(local?.data)apply(local.data);data.version=local?.version||0;statusSet('error')}}
  } void load();return()=>{current=false}
 },[])
 async function flush(){
  if(data.busy||!data.pending||!data.cloud||data.hold)return
  data.busy=true;statusSet('saving')
  try{
   while(data.pending){
    const toSend=data.pending;data.pending=null
    const res=await fetch('/api/progresso',{method:'POST',headers:{'content-type':'application/json','x-trilha':'app'},body:JSON.stringify({version:data.version,data:encodeProgress(toSend)}),keepalive:JSON.stringify(toSend).length<18000})
    if(res.status===409){data.hold=true;statusSet('conflict');return}
    if(!res.ok)throw Error()
    data.version=(await res.json() as {version:number}).version
    cache(data.current,!!data.pending)
   }statusSet('saved')
  }catch{statusSet('error')}finally{data.busy=false}
 }
 const write=(mutate:(cur:State)=>State)=>{
  const v=mutate(data.current);data.current=v;set(v);
  const ok=cache(v,status!=='local')
  if(!data.cloud){if(!ok)statusSet('volatile');return}
  data.pending=v;void flush()
 }
 return {state,status,write}
}
const blank={id:'',topic:'',day:'',n:0,ok:0}
export default function Home(){
 const {state,status,write}=useProgress()
 const [view,setView]=useState(0),[modal,show]=useState(''),[open,setOpen]=useState(false),[slim,setSlim]=useState(false),[pick,setPick]=useState(false)
 const [message,say]=useState(''),[task,setTask]=useState<Task>(),[selected,select]=useState(''),[exercise,setQuiz]=useState<Exercise>(),[last,lastSet]=useState<Attempt>(blank),[now,setNow]=useState(''),[hour,setHour]=useState(0),[editId,editSet]=useState('')
 const [savedFilter,setFilter]=useState(''),[completed,setCompleted]=useState(false)
 const [read,setRead]=useState(false)
 const toastTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined)
 const notify=(v:string)=>{say(v);clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>say(''),3600)}
 useEffect(()=>{const tick=()=>{setNow(today());setHour(Number(new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',hourCycle:'h23',timeZone:'America/Sao_Paulo'}).format(new Date())))}
 tick();const interval=setInterval(tick,60000);return()=>clearInterval(interval)},[])
 useEffect(()=>{const esc=(e:KeyboardEvent)=>{if(e.key==='Escape'){setPick(false);setOpen(false)}}
 window.addEventListener('keydown',esc);return()=>window.removeEventListener('keydown',esc)},[])
 // The live player submits its own exam and displays the correction. Also
 // expire timers when another view is open or the user returns after leaving.
 useEffect(()=>{
  if(status==='loading')return
  const running=state.plans.filter(q=>q.draft&&q.draft.since!==null&&!(view===8&&q.id===state.active))
  if(!running.length)return
  const expire=()=>{
   const at=Date.now()
   const ids=new Set(running.filter(q=>timeRemaining(q.draft!,at)===0).map(q=>q.draft!.id))
   if(!ids.size)return
   write(v=>({...v,plans:v.plans.map(q=>q.draft&&ids.has(q.draft.id)&&!timeRemaining(q.draft,at)?finishExam(q,q.draft.id,today(),at):q)}))
   notify('Tempo esgotado. Confira o resultado em Simulados.')
  }
  const timer=setTimeout(expire,Math.min(...running.map(q=>timeRemaining(q.draft!)))+10)
  document.addEventListener('visibilitychange',expire)
  return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',expire)}
 },[state.plans,state.active,view,status==='loading'])
 const p=state.plans.find(v=>v.id===state.active)??state.plans[0]
 const topics=p.topics||catalogs[p.id];
 const rows=useMemo(()=>summarize(p,topics),[p.sessions,p.attempts,topics])
 const metrics=useMemo(()=>pareto(rows),[rows])
 const agenda=useMemo(()=>now?schedule(p,rows,now):null,[p.exam,p.minutes,p.days,rows,now])
 if(!now||!agenda||status==='loading')return <div className="loading"><img src="/favicon.svg" alt="" width={42}/>Preparando sua trilha…</div>
 const days=diff(now,p.exam)
 const learned=rows.filter(r=>r.learn).length,reviewed=rows.filter(r=>r.review).length;
 const answered=sum(rows,r=>r.n),right=sum(rows,r=>r.ok),minutes=sum(p.sessions,s=>s.min)+Math.floor(sum(p.exams||[],r=>r.seconds)/60)
 const tasks=agenda.slots[0]?.tasks||[],todo=tasks.filter(t=>!t.done),timeLeft=sum(todo,t=>t.min)
 const unresolved=p.attempts.filter(a=>a.n>a.ok&&!a.resolved).length
 const go=(i:number)=>{setFilter('');setView(i);show('');setPick(false);setOpen(false);window.scrollTo({top:0,behavior:'instant'})}
 const usePlan=(id:string)=>{write(v=>({...v,active:id}));go(0)}
 const update=(fn:(plan:Plan)=>Plan)=>write(v=>({...v,plans:v.plans.map(q=>q.id===p.id?fn(q):q)}))
 const change=(patch:Partial<Plan>)=>update(q=>({...q,...patch}))
 const close=()=>show('')
 const register=(id='')=>{select(id);show('record')}
 const study=(t:Task)=>{setTask(t);setCompleted(false);show('study')}
 const studyTopic=(r:Summary)=>study({topic:r.topic,kind:!r.learn?'Estudo':r.learn===now?'Prática':'Revisão',min:r.learn?15:30})
 const record=(a:Attempt)=>{lastSet(a);update(q=>({...q,attempts:[...q.attempts,a]}))}
 const quiz=(b:Exercise)=>{setQuiz(b);lastSet(blank);show('quiz')}
 const exer=forTopics(topics)
 const questions=(id:string)=>{go(3);setFilter(id)}
 const addPlan=()=>{editSet('');setPick(false);setOpen(false);show('new')}
 const savePlan=(plan:Plan)=>{write(v=>({...v,active:plan.id,plans:editId?v.plans.map(a=>a.id===editId?plan:a):[...v.plans,plan]}));go(0);notify('Plano de estudos atualizado.')}
 const tools={p,topics,rows,agenda,metrics,now,register,studyTopic,study,questions,quiz,exer,change,go,notify,openSettings:()=>show('settings'),right,answered,learned,reviewed,minutes}
 const header=<div className="navhead"><img src="/favicon.svg" alt=""/><strong>Trilha<span>90</span></strong><button className="icon mobileOnly" onClick={()=>setOpen(false)} aria-label="Fechar menu"><X/></button></div>
 const first=state.user.trim().split(' ')[0]
 const remaining=p.estimate?Math.max(days,0)+' dias no plano provisório':days<=0?'Prova '+(days===0?'hoje':'encerrada'):days===1?'Prova amanhã':days+' dias para a prova'
 const alert=days<=0||agenda.missing>0||p.preliminary
 const shortDate=fmt(now,{weekday:'long',day:'numeric',month:'long'})
 return <div className={'frame'+(open?' opened':'')+(slim?' slim':'')}>
 {open&&<button className="scrim sidebarCover" aria-label="Fechar menu" onClick={()=>setOpen(false)}/>}
 <aside>{header}<nav>
 {nav.map(([label,Icon],i)=><React.Fragment key={label}>{(i===0||i===5)&&<h4>{i===0?'Menu':'Organização'}</h4>}<button title={label} onClick={()=>go(i)} className={'navlink '+(view===i?'active':'')} aria-current={view===i?'page':undefined}><Icon/><span>{label}</span>{i===5&&unresolved>0&&<em>{unresolved}</em>}</button>{i===3&&!p.topics&&<button title="Simulados" onClick={()=>go(8)} className={'navlink '+(view===8?'active':'')} aria-current={view===8?'page':undefined}><ClipboardCheck/><span>Simulados</span>{p.draft&&<i className="examDot"/>}</button>}</React.Fragment>)}
 </nav><div className="spacer"/>
 <div className="bottomTools">
 <button className="navlink" title="Configurações" onClick={()=>{setOpen(false);show('settings')}}><Settings/><span>Configurações</span></button>
 <button className="navlink" title="Como funciona" onClick={()=>{setOpen(false);show('help')}}><HelpCircle/><span>Como funciona</span></button>
 </div></aside>
 <main>
 <header><div className="topinner">
 <button className="icon mobileOnly" onClick={()=>setOpen(true)} aria-label="Abrir menu"><Menu/></button>
 <button className="icon desktopOnly collapse" onClick={()=>setSlim(!slim)} aria-label="Alternar menu"><PanelLeft size={20}/></button>
 <div className="switcher"><button className="switchButton" onClick={()=>setPick(!pick)} aria-expanded={pick}><span className="org">{p.org||'Meus concursos'}</span><ChevronRight className="org" size={16}/><strong>{p.name}</strong><ChevronDown size={17}/></button>
 {pick&&<><button className="scrim menuCover" aria-label="Fechar concursos" onClick={()=>setPick(false)}/><div className="popover"><b>Escolher concurso</b>{state.plans.map(x=><button key={x.id} onClick={()=>usePlan(x.id)}><div>{x.name}<small>{x.org} · {x.board}</small></div>{x.id===p.id&&<Check size={16}/>}</button>)}<button onClick={addPlan}><Plus size={17}/>Novo concurso</button></div></>}</div>
 <div className="spacer"/><span className="date"><CalendarDays size={18}/><span>{shortDate}</span></span>
 <button className="icon notify" onClick={()=>{setRead(true);show('news')}} aria-label="Avisos">{!read&&<i/>}<Bell size={21}/></button>
 <ThemeToggle/>
 <button className="avatar" aria-label="Perfil e configurações" onClick={()=>show('settings')}>{state.user.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()}</button>
 </div></header>
 <div className="workspace" key={p.id}>
 {['conflict','error','volatile'].includes(status)&&<div className="warn"><TriangleAlert/>{status==='conflict'?'Há outra versão na conta. Seu progresso local foi preservado. Exporte uma cópia nas configurações antes de carregar a versão da conta.':status==='error'?'Sincronização indisponível. Mantenha esta aba e exporte uma cópia nas configurações.':'Armazenamento indisponível. Exporte seus dados antes de sair.'}<button className="link" onClick={()=>show('settings')}>Configurações</button></div>}
 {view===0?<><section className="hero">
 <div className="heroText"><button className="countdown" onClick={()=>{setRead(true);show('news')}}><Flag size={15}/>{remaining}</button>
 <h1>{hour<12?'Bom dia':hour<18?'Boa tarde':'Boa noite'}, {first}!</h1>
 <p>{todo.length?<>Você tem <b>{todo.length} {todo.length===1?'atividade':'atividades'}</b> para hoje, num total de {pretty(timeLeft)}.</>:days<=0?'Continue praticando ou escolha um novo concurso.':tasks.length?'Plano de hoje concluído. Que tal praticar mais um pouco?':'Hoje é dia de descanso. Você pode aproveitar para praticar.'}</p>
 <div className="actions"><button className="btn primary" onClick={()=>todo.length?study(todo[0]):go(3)}><Play size={17} fill="currentColor"/>{todo.length?(tasks.some(t=>t.done)?'Continuar estudo':'Iniciar estudo'):'Praticar questões'}</button><button className="btn white" onClick={()=>register()}><Plus size={20}/>Registrar questões</button></div></div></section>
 {p.draft&&<button className="panel simResume" onClick={()=>go(8)}><ClipboardCheck/><b>{p.draft.since===null?'Simulado pausado':'Simulado em andamento'}</b><span>{p.draft.picks.filter(v=>v>=0).length}/50</span><ChevronRight/></button>}
 {alert&&<Alert {...tools}/>}
 <div className="stats">
 <Stat icon={BookOpen} title="Edital estudado" value={pct(learned,topics.length)+'%'} color="purple" action={()=>go(2)}><span>{learned} de {topics.length} tópicos</span></Stat>
 <Stat icon={ListChecks} title="Questões resolvidas" value={answered.toLocaleString('pt-BR')} color="blue" action={()=>go(3)}><span className="greenTxt">{right} {right===1?'acerto':'acertos'}</span><span className="mid">·</span><span className="redTxt">{answered-right} {answered-right===1?'erro':'erros'}</span></Stat>
 <Stat icon={Target} title="Taxa de acerto" value={accuracy(right,answered).replace('.',',')} color="teal" action={()=>go(4)}><span>Meta de 90%</span></Stat>
 <Stat icon={Clock3} title="Tempo de estudo" value={minutes?pretty(minutes):'0h 00min'} color="orange" action={()=>go(1)}><span>{pretty(sum(p.sessions.filter(s=>s.day===now),s=>s.min)+Math.floor(sum(p.exams||[],r=>r.day===now?r.seconds:0)/60))} hoje</span></Stat>
 </div>
 <div className="dashboard">
 <section className="panel today"><div className="cardHead"><h2>Plano de hoje</h2><button className="link" onClick={()=>go(1)}>Ver plano completo</button></div>
 <div className="between progressLabel"><span>{tasks.length-todo.length} de {tasks.length} atividades</span><b>{pct(tasks.length-todo.length,tasks.length)}%</b></div><Progress value={pct(tasks.length-todo.length,tasks.length)}/>
 <div className="taskList">{tasks.map((t,i)=><TaskLine key={i} task={t} onClick={()=>t.done?go(1):study(t)}/>)}
 {!tasks.length&&<p className="empty">Sem atividades agendadas. Consulte o plano para organizar os próximos dias.</p>}</div></section>
 <Week {...tools}/>
 </div>
 {!p.topics&&!p.draft&&<section className="panel insight"><div className="tint blue"><ClipboardCheck/></div><div><h3>Simulado de 50 questões</h3><p>25 gerais e 25 específicas · 3 horas · Meta de 45 acertos</p></div><button className="link" onClick={()=>go(8)}>Ver simulados</button></section>}
 <section className="panel insight"><div className="tint purple"><Sparkles/></div><div><h3>{metrics.length?'Prioridade de revisão':'Estratégia de Pareto'}</h3><p>{metrics.length?metrics[0].topic.title+' concentra '+pct(metrics[0].errors,answered-right)+'% dos seus erros. Faça uma nova rodada de questões sobre esse tema.':'Registre seus resultados para identificar os tópicos que concentram mais erros e ajustar o tempo de revisão.'}</p></div><button className="link" onClick={()=>go(4)}>Ver desempenho</button></section>
 </>:<>
 {view===1&&<CalendarView {...tools}/>}
 {view===2&&<Contents {...tools}/>}
 {view===3&&<QuestionHub {...tools} key={savedFilter} preset={savedFilter}/>}
 {view===8&&!p.topics&&<Simulations p={p} update={update} go={go}/>}
 {view===4&&<Performance {...tools}/>}
 {view===5&&<Errors {...tools}/>}
 {view===6&&<Groups state={state} write={write} {...tools}/>}
 {view===7&&<><div className="pageTitle"><div><h1>Meus concursos</h1><p>Cada cargo tem seu próprio plano e histórico.</p></div><button className="btn primary" onClick={addPlan}><Plus/>Novo concurso</button></div>
 {state.plans.map(v=><section className="panel rowBlock" key={v.id}><div className="tint purple"><GraduationCap/></div><div className="grow"><small>{v.org} · {v.board} {codes[v.id]&&'· Cargo '+codes[v.id]}</small><h3>{v.name}</h3><p>{fmt(v.exam)} {v.estimate&&'· Prazo provisório'} {shifts[v.id]&&' · '+shifts[v.id]} · {(v.topics||catalogs[v.id]).length} tópicos {v.preliminary&&!v.estimate?'· Plano provisório':''}</p></div>
 {v.topics&&<button className="link" onClick={()=>{editSet(v.id);show('new')}}>Editar edital</button>}
 <button className={'btn '+(v.id===p.id?'soft':'white')} onClick={()=>usePlan(v.id)}>{v.id===p.id?'Plano atual':'Abrir plano'}</button></section>)}
 <AsideHelp/></>}
 </>}
 <footer><span>{p.board} · {p.topics?'Plano personalizado':'Sorocaba • Edital nº 02/2026'}</span><button className="link small" onClick={()=>show('settings')}><CloudCheck size={16}/>{{saved:'Sincronizado',saving:'Salvando…',local:'Salvo neste navegador',error:'Pendente',volatile:'Sem armazenamento',conflict:'Conflito',loading:'Carregando…'}[status]}</button></footer>
 </div></main>
 {modal&&<Dialog title={({study:task?.kind||'Estudo',settings:'Configurações',help:'Como funciona',news:'Avisos do concurso',new:editId?'Editar edital':'Novo concurso',record:'Registrar questões',quiz:'Questão de treino'} as Record<string,string>)[modal]} close={close}>
 {modal==='settings'&&<SettingsForm {...tools} state={state} write={write} status={status} close={close} clearLocal={()=>{localStorage.removeItem(key);location.reload()}}/>}
 {modal==='help'&&<><h3>Da leitura à revisão</h3><p>Escolha seu cargo no topo e ajuste os dias disponíveis. O plano reserva 30 minutos para cada assunto novo e blocos de 15 minutos para revisão ou prática.</p><p>Conclua cada tarefa para atualizar o calendário. Volte ao assunto em outro dia, tente explicar sem olhar e registre suas dificuldades.</p><h3>Simulados de Sorocaba</h3><p>Em Simulados, faça uma prova de 50 questões. O resultado entra no desempenho assim que você entregar. As respostas incorretas e em branco entram no caderno de erros. Cada cargo tem um histórico independente.</p><h3>Prioridade adaptativa</h3><p>O plano usa o peso dos blocos da prova e seus erros. O gráfico de Pareto mostra os assuntos que somam 80% dos erros. Eles têm preferência em quatro de cada cinco blocos livres quando há temas disponíveis. O quinto alterna os assuntos.</p><p>Os resultados dos bancos externos precisam ser lançados em Registrar questões. Para criar outro plano, abra Meus concursos e selecione Novo concurso.</p><AsideHelp/></>}
 {modal==='news'&&<><div className="notice"><Flag/>{p.estimate?'Prazo provisório · ':'Prova de '}{p.name} · {fmt(p.exam)} {shifts[p.id]}</div><Alert {...tools}/><p>Você tem {todo.length} {todo.length===1?'atividade pendente':'atividades pendentes'} hoje e {unresolved} {unresolved===1?'registro aberto':'registros abertos'} no caderno de erros.</p>{!p.topics&&<AsideHelp/>}<button className="btn primary" onClick={()=>go(1)}>Consultar meu plano</button></>}
 {modal==='new'&&<ImportForm original={state.plans.find(a=>a.id===editId)} now={now} save={savePlan} usePlan={usePlan}/>}
 {modal==='record'&&<QuestionForm {...tools} selected={selected} commit={(a:Attempt)=>{record(a);close();notify('Resultado registrado. O plano foi recalculado.')}}/>}
 {modal==='study'&&task&&<Lesson {...tools} task={task} close={close} completed={completed} finish={(m:number,note:string)=>{
 const id=task.topic.id;update(q=>({...q,notes:{...q.notes,[id]:note},sessions:[...q.sessions,{id:uid(),topic:id,day:now,kind:task.kind,min:m}]}));setCompleted(true)
 }}/>}
 {modal==='quiz'&&exercise&&<Quiz key={exercise.id} {...tools} item={exercise} record={record} last={last} close={close}/>}
 </Dialog>}
 {message&&<div role="status" className="toast"><Check size={18}/>{message}</div>}
 </div>
}
function Stat({title,value,icon:Icon,color,action,children}:{title:string,value:string,icon:LucideIcon,color:string,action:()=>void,children:React.ReactNode}){
 return <button className="panel stat" onClick={action}><div><span className={'tint '+color}><Icon/></span><span>{title}</span></div><strong>{value}</strong><small>{children}</small></button>
}
function Week({agenda,p,openSettings}:any){
 const list:Task[]=agenda.slots.slice(0,7).flatMap((s:any)=>s.tasks)
 const labels=p.topics?subjects(p.topics):['Específicos','Português','Raciocínio lógico']
 const arr=labels.map((name:string,i:number)=>({name,value:sum(list.filter(t=>p.topics?t.topic.area===name:i===0?t.topic.weight===2:t.topic.id[0]===(i===1?'p':'m')),t=>t.min)}))
 const d=arr.length>3?[...arr.slice(0,2),{name:'Outros',value:sum(arr.slice(2),v=>v.value)}]:arr
 const total=sum(d,e=>e.value)
 let acc=0
 const segs=d.map(e=>{const start=acc;const size=total?e.value/total*100:0;acc+=size;return {...e,start,size,percent:Math.round(acc)-Math.round(start)}})
 const colors=['var(--chart-violet)','var(--chart-blue)','var(--chart-teal)']
 return <section className="panel week"><div className="cardHead"><h2>Tempo por matéria</h2><button className="icon" onClick={openSettings} aria-label="Ajustar meu tempo"><SlidersHorizontal size={19}/></button></div><p>Planejado para os próximos 7 dias</p>
 <div className="pieHolder"><div className="donut"><svg viewBox="0 0 120 120" aria-label="Distribuição do tempo"><circle cx="60" cy="60" r="50" stroke="var(--chart-track)" strokeWidth="15" fill="none"/>{segs.map((e,i)=>e.size>0&&<circle key={i} cx="60" cy="60" r="50" pathLength="100" fill="none" stroke={colors[i]} strokeWidth="15" strokeDasharray={Math.max(.1,e.size-(e.size===100?0:.9))+' 100'} strokeDashoffset={-e.start} transform="rotate(-90 60 60)"/>)}</svg><div><b>{pretty(total).replace('min','').replace(' ','')}</b><small>na semana</small></div></div>
 <div className="legend">{segs.map((e,i)=><div key={i} title={pretty(e.value)}><i style={{background:colors[i]}}/><span>{e.name}</span><b>{e.percent}%</b></div>)}</div></div>
 <div className="weekHint"><BrainCircuit size={19}/>{p.topics?'Ajustado ao seu tempo e rendimento':'Ajustado aos pesos da prova e aos erros'}</div>
 </section>
}
