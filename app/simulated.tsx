"use client"
import { useEffect,useState } from 'react'
import { ArrowLeft,Check,ChevronLeft,ChevronRight,Clock3,Flag,History,Pause,Play,Sparkles,Target,TriangleAlert } from 'lucide-react'
import { forTopics,index } from './bank'
import { catalogs } from './catalog'
import { fmt,pct,today,type Plan } from './engine'
import { Progress } from './shared'
import { Dialog } from './views'
import { finishExam,optionOrder,pause,remaining,startExam,type Draft,type Report } from './simulations'

type Props={p:Plan,update:(change:(p:Plan)=>Plan)=>void,go:(view:number)=>void}
const two=(n:number)=>String(n).padStart(2,'0')
const clock=(secs:number)=>[Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60].map(two).join(':')
const top=()=>window.scrollTo({top:0,behavior:'instant'})

export function Simulations({p,update,go}:Props){
 const [selected,select]=useState('')
 const history=p.exams||[],d=p.draft,report=history.find(r=>r.id===selected)
 const display=(id:string)=>{select(id);top()}
 const finish=(id:string)=>{
  const at=Date.now()
  update(plan=>finishExam(plan,id,today(),at))
  display(id)
 }
 if(report)return <Review p={p} report={report} back={()=>display('')} go={go}/>
 if(d&&d.since!==null)return <Player key={d.id} p={p} d={d} finish={()=>finish(d.id)} edit={fn=>{
  const at=Date.now()
  if(!remaining(d,at)){finish(d.id);return}
  update(q=>q.draft?.id===d.id?{...q,draft:fn(q.draft,at)}:q)
 }}/>
 const pool=forTopics(catalogs[p.id])
 const used=new Set(p.attempts.filter(a=>a.examId).map(a=>a.question))
 const seen=pool.filter(q=>used.has(q.id)).length
 const latest=history.at(-1),previous=history.at(-2)
 const delta=latest&&previous?2*(latest.correct-previous.correct):null
 const launch=()=>{
  update(q=>q.draft?{...q,draft:pause(q.draft)}:startExam(q))
  top()
 }
 return <>
  <div className="pageTitle"><div><h1>Simulados</h1><p>{p.name} · {p.board} · {p.org}</p></div>
   <button className="btn white" onClick={()=>go(3)}>Treinar por assunto<ChevronRight/></button>
  </div>
  <div className="simHome">
   <section className="panel simCover">
    <div className="simCoverTop"><span className="simNumber">{d?'Em pausa':'Simulado '+two(history.length+1)}</span><span><Clock3 size={17}/> {d?clock(Math.ceil(remaining(d)/1000))+' restantes':'3 horas'}</span></div>
    <h2>{d?d.picks.filter(x=>x>=0).length+' de 50 respondidas':'50 questões'}</h2>
    <div className="simBlocks">
     <div><b>25 gerais</b><small>Português e raciocínio lógico · Peso 1</small></div>
     <div><b>25 específicas</b><small>Conhecimentos do cargo · Peso 2</small></div>
    </div>
    <div className="actions"><button onClick={launch} className="btn primary"><Play fill="currentColor"/>{d?'Retomar simulado':'Iniciar simulado'}</button><span className="simGoal"><Target size={19}/> Meta de 45 acertos</span></div>
   </section>
   <section className="panel simStats">
    <div className="cardHead"><h2>Seu progresso</h2><History size={21}/></div>
    {latest?<><small>Último simulado · {fmt(latest.day)}</small><div className="simAccuracy"><strong>{latest.correct*2}%</strong><span>{latest.correct}/50 acertos</span></div>
    {delta!==null&&<p>{delta===0?'Mesmo resultado do anterior':(delta>0?'+':'')+delta+' pontos percentuais em relação ao anterior'}</p>}</>:<>
    <div className="simAccuracy"><strong>90%</strong><span>Meta de acerto</span></div>
    <p>Aqui você poderá comparar seus resultados a cada simulado.</p></>}
    <div className="between progressLabel"><span>Questões já usadas em simulados</span><b>{seen}/{pool.length}</b></div><Progress value={pct(seen,pool.length)}/>
    <small>{pool.length-seen?pool.length-seen+' ainda inéditas neste cargo':'Banco completo percorrido'}</small>
   </section>
  </div>
  <section className="panel pad simInfo"><Sparkles size={23}/><div><h3>Como o próximo simulado é montado</h3>
   <p>{seen<pool.length?'Os três primeiros simulados deste cargo percorrem as 150 questões sem repetir enunciados.':'Você já percorreu o banco deste cargo. As novas rodadas reforçam suas dificuldades e alternam os assuntos.'} As questões são autorais e têm cinco alternativas. A ordem das opções muda a cada ciclo. A correção comentada fica disponível após a entrega.</p>
   <p>O tempo continua correndo se você sair. Use “Pausar” antes de fechar a página. Ao fim das 3 horas, questões em branco contam como erros.</p></div></section>
  <section className="panel pad"><div className="cardHead"><h2>Histórico de simulados</h2><small>{history.length} {history.length===1?'concluído':'concluídos'}</small></div>
   {!history.length&&<p>Ao concluir seu primeiro simulado, você poderá rever cada resposta aqui.</p>}
   {history.slice().reverse().map((r,i)=><button className="simRecord" key={r.id} onClick={()=>display(r.id)}>
    <span className="grow"><b>Simulado {two(history.length-i)}</b><small>{fmt(r.day)} · {clock(r.seconds)}</small></span>
    <span className="simRecordDetail"><b>{r.general}/25</b><small>Gerais</small></span><span className="simRecordDetail"><b>{r.specific}/25</b><small>Específicas</small></span>
    <span><b className={r.correct>=45?'greenTxt':''}>{r.correct*2}%</b><small>{r.correct}/50</small></span><ChevronRight/>
   </button>)}
  </section>
 </>
}

type Playing={p:Plan,d:Draft,finish:()=>void,edit:(fn:(d:Draft,at:number)=>Draft)=>void}
function Player({p,d,finish,edit}:Playing){
 const [now,setTime]=useState(()=>Date.now()),[ask,confirm]=useState(false)
 const left=remaining(d,now)
 useEffect(()=>{
  const tick=()=>setTime(Date.now())
  const timer=setInterval(tick,500)
  document.addEventListener('visibilitychange',tick)
  return ()=>{clearInterval(timer);document.removeEventListener('visibilitychange',tick)}
 },[])
 useEffect(()=>{if(left===0)finish()},[left===0])
 const pos=d.pos,question=index.get(d.ids[pos])!,pick=d.picks[pos]
 const t=catalogs[p.id].find(t=>t.id===question.topic)!
 const total=d.picks.filter(i=>i>=0).length,marked=d.flags.filter(Boolean).length
 const jump=(at:number)=>{edit(v=>({...v,pos:at}));top()}
 const choose=(option:number)=>edit(v=>({...v,picks:v.picks.map((a,i)=>i===pos?option:a)}))
 const firstBlank=d.picks.findIndex(n=>n===-1),firstFlag=d.flags.indexOf(true)
 return <>
  <div className="simToolbar"><h1>Simulado {two((p.exams?.length||0)+1)}</h1>
   <div className={'simClock '+(left<600000?'redTxt':'')} role="timer" aria-label="Tempo restante"><Clock3 size={19}/>{clock(Math.ceil(left/1000))}</div>
   <button className="btn white" onClick={()=>{edit(pause);top()}}><Pause/>Pausar</button>
  </div>
  <div className="simPlay">
   <section className="panel pad simQuestion">
    <div className="cardHead"><span className="simNumber">Questão {two(pos+1)} de 50</span>
     <button className={'link '+(d.flags[pos]?'flagged':'')} aria-pressed={d.flags[pos]} onClick={()=>edit(v=>({...v,flags:v.flags.map((x,i)=>i===pos?!x:x)}))}><Flag size={17} fill={d.flags[pos]?'currentColor':'none'}/>{d.flags[pos]?'Marcada':'Revisar'}</button>
    </div>
    <small>{pos<25?'Gerais':'Específicas'} · {t.area}</small>
    <h2 key={pos} aria-live="polite">{question.prompt}</h2>
    <div className="options" role="group" aria-label="Alternativas">
     {optionOrder(question.id,(p.exams?.length||0)+1).map((i,letter)=><button key={pos+'-'+i} aria-pressed={pick===i} className={'option '+(pick===i?'selected':'')} onClick={()=>choose(i)}><strong>{'ABCDE'[letter]}</strong><span>{question.options[i]}</span></button>)}
    </div>
    <button className="link clearPick" disabled={pick<0} onClick={()=>choose(-1)}>Limpar resposta</button>
    <div className="between"><button className="btn white" disabled={!pos} onClick={()=>jump(pos-1)}><ChevronLeft/>Anterior</button>
    {pos<49?<button className="btn primary" onClick={()=>jump(pos+1)}>Próxima<ChevronRight/></button>:<button className="btn primary" onClick={()=>confirm(true)}><Check/>Entregar</button>}</div>
   </section>
   <section className="panel pad simSheet">
    <div className="cardHead"><h2>Cartão de respostas</h2><b>{total}/50</b></div>
    <Progress value={total*2}/>
    {['Gerais','Específicas'].map((label,j)=><div key={label}><h3>{label}</h3><div className="simGrid">
     {Array.from({length:25},(_,k)=>{const i=j*25+k
      return <button key={i} aria-current={pos===i?'step':undefined} aria-label={'Questão '+(i+1)+(d.picks[i]<0?', em branco':', respondida')+(d.flags[i]?', marcada':'')} className={(d.picks[i]>=0?'filled ':'')+(pos===i?'current':'')} onClick={()=>jump(i)}>{two(i+1)}{d.flags[i]&&<i/>}</button>})}
    </div></div>)}
    <div className="simJumps"><button disabled={firstBlank<0} onClick={()=>jump(firstBlank)}>{50-total} em branco</button><button disabled={firstFlag<0} onClick={()=>jump(firstFlag)}><i/>{marked} para revisar</button></div>
    <button className="btn soft" onClick={()=>confirm(true)}>Finalizar simulado</button>
   </section>
  </div>
  {ask&&<Dialog title="Entregar simulado?" close={()=>confirm(false)}><div className="stack">
   <p>Você respondeu {total} de 50 questões{marked?' e marcou '+marked+' para revisar':''}. Após a entrega, as respostas ficam salvas no histórico.</p>
   {total<50&&<div className="warn"><TriangleAlert/><span>{50-total} em branco. Cada questão sem resposta contará como erro.</span></div>}
   <div className="actions"><button className="btn primary" onClick={finish}>Entregar e corrigir</button><button className="btn white" onClick={()=>confirm(false)}>Voltar ao simulado</button></div>
  </div></Dialog>}
 </>
}


function Review({p,report:r,back,go}:{p:Plan,report:Report,back:()=>void,go:Props['go']}){
 const [filter,setFilter]=useState(r.correct===50?'all':'errors')
 const serial=p.exams!.findIndex(q=>q.id===r.id)+1
 const attempts=p.attempts.filter(a=>a.examId===r.id)
 const visible=attempts.map((a,i)=>({a,i})).filter(({a})=>filter==='all'||(filter==='empty'?a.pick===-1:!a.ok))
 const wrong=50-r.correct-r.empty
 return <>
  <button className="link" onClick={back}><ArrowLeft size={16}/>Todos os simulados</button>
  <div className="pageTitle sub"><div><h1>Resultado do simulado {two(serial)}</h1><p>{fmt(r.day)} · {clock(r.seconds)} {r.expired?'· Tempo esgotado':''}</p></div></div>
  <div className="panel pad simResult">
   <div className="simRing" style={{background:'conic-gradient('+(r.correct>=45?'#1aae92':'#7351eb')+' '+r.correct*2+'%, var(--chart-track) 0)'}}><div><strong>{r.correct*2}%</strong><small>{r.correct}/50 acertos</small></div></div>
   <div className="grow"><h2>{r.correct>=45?'Meta de 90% atingida!':45-r.correct===1?'Faltou 1 acerto para a meta':'Faltaram '+(45-r.correct)+' acertos para a meta'}</h2>
    <p>{r.correct} certas · {wrong} erradas · {r.empty} em branco</p>
    <div className="simParts">{[r.general,r.specific].map((n,i)=><div key={i}><div className="between progressLabel"><span>{i?'Específicas':'Gerais'} · Peso {i+1}</span><b>{n}/25</b></div><Progress value={n*4}/></div>)}</div>
    <p className="small">Percentual de acerto simples. A FCC usa notas padronizadas para a classificação.</p>
   </div>
  </div>
  <div className="simNext"><span>Resultado incluído no seu desempenho e nas prioridades de revisão.</span><div className="actions">
   {r.correct<50&&<button className="btn white" onClick={()=>go(5)}>Caderno de erros</button>}
   <button className="btn soft" onClick={()=>go(4)}>Ver desempenho</button></div></div>
  <div className="pageTitle sub"><h2>Gabarito comentado · {visible.length}</h2><select aria-label="Filtrar gabarito" value={filter} onChange={e=>setFilter(e.target.value)}>
   <option value="errors">Erros e em branco ({50-r.correct})</option><option value="empty">Em branco ({r.empty})</option><option value="all">Todas (50)</option>
  </select></div>
  {!visible.length&&<p className="panel pad">Nenhuma questão neste filtro.</p>}
  {visible.map(({a,i})=>{
   const q=index.get(a.question!)!,t=catalogs[p.id].find(t=>t.id===a.topic)!
   return <details key={a.id} className="panel answerKey">
    <summary><span className={'simBadge '+(a.ok?'right':'wrong')}>{two(i+1)}</span><span className="grow"><small>{a.ok?'Acertou':a.pick===-1?'Em branco':'Errou'} · {t.title}</small><b>{q.prompt}</b></span><ChevronRight/></summary>
    <div className="options">{optionOrder(q.id,serial).map((k,letter)=><div key={k} className={'option '+(k===q.answer?'correct':a.pick===k?'incorrect':'')}><strong>{'ABCDE'[letter]}</strong><span>{q.options[k]}{k===q.answer&&<b> · Gabarito</b>}{k===a.pick&&<b> · Sua resposta</b>}</span></div>)}</div>
    <div className="notice"><Sparkles/><p>{q.explain}</p></div>
   </details>
  })}
  <button className="btn white" onClick={back}><ArrowLeft/>Voltar aos simulados</button>
 </>
}

