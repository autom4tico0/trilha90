// O supervisor é a fronteira de confiança. O arquivo de saída é só histórico.
// Uma integração nativa consulta o runtime em processo controlado pelo supervisor.
// O CLI não permite injetar adaptadores, modelos efetivos ou laudos via JSON.
import {randomUUID,verify} from 'node:crypto'
import {mkdirSync,lstatSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {strict as assert} from 'node:assert'

const states = {
  requested:'⚪ Solicitado', processing:'🟠 Em processamento', pending:'🔵 Aguardando comprovação',
  confirmed:'🟢 Confirmado', unknown:'🟡 Não verificável', rejected:'🔴 Rejeitado ou malsucedido'
}
const steps = {
  requested:['processing','rejected'], processing:['started','rejected'],
  started:['completed','failed'], completed:[], failed:[], rejected:[]
}
const types = ['ascendente','descendente','horizontal','interno']
const levels = ['none','minimal','low','medium','high','xhigh','max','ultra','persistent']
const id = /^[A-Za-z0-9_./-]{1,96}$/
const model = /^[a-z0-9][a-z0-9._:-]{0,71}$/i
const read = (value,pattern) => {
  assert.ok(typeof value==='string' && pattern.test(value) && !/(?:^|[./])sk-|ghp_|github_pat_|Bearer|@|\.\./i.test(value),'Identificador inválido')
  return value
}
const optional = (v,pattern) => v==null ? null : read(v,pattern)
const one = (v,list) => { assert.ok(list.includes(v),'Opção inválida'); return v }
const fields = (data,keys) => assert.ok(data && Object.keys(data).every(k=>keys.includes(k)),'Campo não autorizado')
const role = /^AG(0[1-9]|1[0-4])$/
const eventKey = /^[a-f0-9-]{36}$/
const supported = ['native','runtime','api']
const reasons = ['risco','complexidade','especialidade','economia','falha','revisao','inventario','validacao','contexto']
const tools = ['collaboration.spawn_agent','collaboration.followup_task','runtime','api','manual']
const phases = {requested:'requested',processing:'processing',started:'pending',completed:'unknown',failed:'unknown',rejected:'rejected'}

// Apenas campos previamente filtrados pelo monitor chegam ao disco. Criação exclusiva.
export function privateLog(folder='.trilha90-events'){
  return entry=>{
    mkdirSync(folder,{recursive:true,mode:0o700})
    const dir=lstatSync(folder)
    assert.ok(dir.isDirectory() && !dir.isSymbolicLink(),'Diretório de eventos inseguro')
    if(process.platform!=='win32')assert.ok((dir.mode&0o077)===0 && dir.uid===process.getuid(),'Proteja o diretório de eventos')
    const name=read(entry.eventId,eventKey)+'-'+one(entry.phase,Object.keys(steps))+'.json'
    writeFileSync(join(folder,name),JSON.stringify(entry)+'\n',{flag:'wx',mode:0o600})
  }
}

// Confie apenas no coletor do ambiente configurado fora do projeto, com chave pública
// fixada pelo supervisor. Nunca aceite chave, ordem de capacidade ou prova da tarefa.
function authenticate(receipt,key){
  if(!receipt || !key || key.type!=='public' || key.asymmetricKeyType!=='ed25519')return null
  const {payload,signature}=receipt
  if(typeof payload!=='string' || payload.length>8192 ||
    typeof signature!=='string' || signature.length>128)return null
  if(!verify(null,Buffer.from(payload),key,Buffer.from(signature,'base64')))return null
  const proof=JSON.parse(payload)
  return proof?.schema==='trilha90.execution.v1'?proof:null
}

function status(event,proof){
  // Nunca derivar o ID nativo do ID local ou do nome do agente.
  if(!proof || !event.runId || !supported.includes(proof.source) ||
    proof.eventId!==event.eventId || proof.runId!==event.runId ||
    proof.agent!==event.to || proof.task!==event.task || proof.executed!==true ||
    proof.agentRole!==event.toRole || proof.requestedModel!==event.requestedModel ||
    proof.requestedEffort!==event.requestedEffort || proof.type!==event.type ||
    proof.simulated!==false || proof.phase!==event.phase){
    event.gap='sem-metadados-correlacionados'
    return
  }
  const assigned=optional(proof.assignedModel,model)
  const used=optional(proof.model,model)
  const effort=proof.effort==null?null:one(proof.effort,levels)
  const from=proof.origin
  const origin=from && from.agent===event.from && from.role===event.fromRole && from.runId &&
    from.runId===event.originRunId && from.runId!==event.runId && from.runId!==from.agent &&
    from.executed===true && from.simulated===false && from.model
  const original=origin?read(from.model,model):null
  const prior=origin && from.effort!=null?one(from.effort,levels):null
  const originId=origin?read(from.runId,id):null
  const evidenceRef=read(proof.ref,id)
  const divergence=[]
  if(event.phase==='failed')divergence.push('execucao-falhou')
  if(assigned && assigned!==event.requestedModel)divergence.push('atribuicao')
  if(used && used!==event.requestedModel)divergence.push('modelo')
  if(effort && event.requestedEffort && effort!==event.requestedEffort)divergence.push('nivel')
  // A direção depende da capacidade observada, nunca da grafia do modelo.
  let direction=null
  if(original && used){
    if(event.type==='interno'){
      if(original!==used || event.from!==event.to || event.fromRole!==event.toRole)direction=false
      else if(prior && effort)direction=prior!==effort
    }else if(event.type==='horizontal'){
      direction=event.from!==event.to && event.fromRole!==event.toRole
    }else if(original===used)direction=false
    else if(Number.isSafeInteger(proof.capacity) && Number.isSafeInteger(from.capacity)){
      direction=event.type==="ascendente"?proof.capacity>from.capacity:proof.capacity<from.capacity
    }
  }
  if(direction===false)divergence.push('direcao')
  const returns=['detected','requested','identified','transferred','received','validated','resumed','recorded']
  const trace=returns.map(step=>proof.cycle?.[step])
  const cycle=event.type==='ascendente' && proof.originCheaper===true &&
    new Set(trace.map(row=>row?.ref)).size===returns.length &&
    trace.every(row=>row?.eventId===event.eventId && row?.runId===event.runId &&
      row?.task===event.task && row?.passed===true && typeof row?.ref==='string' && id.test(row.ref))
  const incomplete=!used || direction===null || !effort
  Object.assign(event,{
    cycleVerified:cycle && !incomplete && !divergence.length,assignedModel:assigned,usedModel:used,appliedEffort:effort,originModel:original,
    originEffort:prior,originRunId:originId??event.originRunId,alternativeModel:used!==event.requestedModel?used:null,
    evidence:proof.source,evidenceRef,directionVerified:direction===true,
    divergence,alternativeReason:divergence.length?optional(proof.reasonCode,id):null,
    gap:incomplete?'metadados-incompletos':null,
    confirmation:divergence.length?'rejected':incomplete?'unknown':'confirmed'
  })
}

export function monitor({resolveExecution,trustedPublicKey,write=privateLog(),onChange=()=>{}}={}){
  const events=new Map(), runs=new Set(), busy=new Set(), accepted=new Set()
  function commit(event){
    event.label=states[event.confirmation]
    event.at=new Date().toISOString()
    Object.freeze(event.divergence)
    Object.freeze(event)
    write(event)
    events.set(event.eventId,event)
    onChange(event)
    return event
  }
  function request(input){
    fields(input,['originRunId','from','to','fromRole','toRole','selectedModel','requestedModel','requestedEffort',
      'type','reason','task','tool','retryOf'])
    const retryOf=optional(input.retryOf,eventKey)
    if(retryOf){
      const last=events.get(retryOf)
      assert.ok(last && last.task===input.task && !steps[last.phase].length && last.confirmation!=='confirmed','Retentativa inválida')
    }
    return commit({
      eventId:randomUUID(),retryOf,createdAt:new Date().toISOString(),phase:'requested',
      from:read(input.from,id),to:read(input.to,id),fromRole:read(input.fromRole,role),toRole:read(input.toRole,role),
      selectedModel:optional(input.selectedModel,model),originModel:null,originRunId:optional(input.originRunId,id),originEffort:null,
      requestedModel:read(input.requestedModel,model),assignedModel:null,usedModel:null,alternativeModel:null,
      requestedEffort:input.requestedEffort==null?null:one(input.requestedEffort,levels),appliedEffort:null,
      runId:null,type:one(input.type,types),reason:one(input.reason,reasons),task:read(input.task,id),
      tool:one(input.tool,tools),evidence:null,evidenceRef:null,confirmation:'requested',
      result:null,cycleVerified:false,divergence:[],alternativeReason:null,directionVerified:false,gap:null,observedAt:null
    })
  }
  async function advance(eventId,phase,details={}){
    const prev=events.get(eventId)
    assert.ok(prev && steps[prev.phase].includes(phase) && !busy.has(eventId),'Transição inválida')
    fields(details,['runId','agent','observedAt','observation'])
    if(details.observedAt)assert.ok(new Date(details.observedAt).toISOString()===details.observedAt,'Horário inválido')
    const runId=optional(details.runId,id)??prev.runId
    const agent=optional(details.agent,id)??prev.to
    if(details.agent)assert.ok(phase==='started' && agent===prev.to,'Agente divergente da solicitação')
    if(runId){
      assert.ok(['started','completed','failed'].includes(phase) && runId!==agent && runId!==prev.from && runId!==eventId && runId!==prev.originRunId &&
        (!prev.runId || prev.runId===runId),'Identificador de execução inválido')
      if(!prev.runId)assert.ok(!runs.has(runId),'Execução já vinculada')
    }
    const observation=details.observation==null?prev.evidence:
      one(details.observation,['agent-id','agent-running','agent-completed','agent-failed','request-rejected','manual'])
    const event={...prev,to:agent,runId,phase,confirmation:phases[phase],evidence:observation,
      observedAt:details.observedAt??null,result:steps[phase].length?null:phase}
    busy.add(eventId)
    if(runId)runs.add(runId)
    try{
      if(['completed','failed'].includes(phase)){
        event.gap=runId?'sem-adaptador-confiavel':'sem-id-de-execucao'
        if(resolveExecution && trustedPublicKey && runId){
          try{
            const signal=AbortSignal.timeout(10000)
            const timeout=new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(signal.reason),{once:true}))
            const query=Object.freeze({eventId,runId,agent,task:event.task,phase})
            const receipt=await Promise.race([resolveExecution(query,signal),timeout])
            status(event,authenticate(receipt,trustedPublicKey))
          }catch{event.gap='consulta-invalida-ou-indisponivel'}
        }
      }
      return commit(event)
    }catch(error){
      if(runId && !prev.runId && events.get(eventId)===prev)runs.delete(runId)
      throw error
    }finally{busy.delete(eventId)}
  }
  function accept(event,validationRef){
    assert.ok(events.get(event.eventId)===event && event.phase==='completed' && event.confirmation==='confirmed')
    read(validationRef,id)
    accepted.add(event.eventId)
  }
  function report(){
    const list=Array.from(events.values())
    const byState=Object.fromEntries(Object.keys(states).map(k=>[k,list.filter(e=>e.confirmation===k).length]))
    const directions=Object.fromEntries(types.map(k=>[k,list.filter(e=>e.type===k && e.confirmation==='confirmed').length]))
    const trial=list.find(e=>e.cycleVerified)
    const eligible=trial && list.every(e=>accepted.has(e.eventId) && e.task===trial.task &&
      (e.originModel===trial.originModel || e.usedModel===trial.originModel))
    return {attempts:list.length,byState,directions,models:list.filter(e=>e.usedModel).length,
      efforts:list.filter(e=>e.appliedEffort).length,divergences:list.filter(e=>e.divergence.length).length,
      canRecommendLowerModel:Boolean(eligible) && Object.values(directions).every(Boolean)}
  }
  return {request,advance,accept,report,latest:()=>Array.from(events.values()),
    confirmed:event=>events.get(event?.eventId)===event && event?.phase==='completed' && event.confirmation==='confirmed'}
}

export function display(event){
  return ['🟣',event.task,event.type,event.from+' → '+event.to,
    'pedido '+event.requestedModel+'/'+(event.requestedEffort??'n/d'),
    'uso '+(event.usedModel??'n/d')+'/'+(event.appliedEffort??'n/d'),
    event.reason,event.label,event.divergence.join(','),event.gap].filter(Boolean).join(' · ')
}
