// Recibos sintéticos com chave efêmera, sem persistência operacional.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {generateKeyPairSync, sign} from 'node:crypto'
import {tmpdir} from 'node:os'
import {mkdtempSync,readdirSync,statSync,rmSync,symlinkSync} from 'node:fs'
import {join} from 'node:path'
import {monitor,privateLog,display} from '../harness/events.mjs'

const {privateKey,publicKey}=generateKeyPairSync('ed25519')
const input={task:'test-only',from:'source',to:'destination',fromRole:'AG14',toRole:'AG02',
  originRunId:'run-0',type:'ascendente',reason:'risco',tool:'runtime',
  selectedModel:'selector',requestedModel:'specialist',requestedEffort:'high'}
function receipt(query,overrides={},key=privateKey){
  const payload=JSON.stringify({...query,schema:'trilha90.execution.v1',source:'native',
    agentRole:'AG02',ref:'native-1',executed:true,simulated:false,type:'ascendente',
    requestedModel:'specialist',requestedEffort:'high',model:'specialist',effort:'high',capacity:2,
    origin:{agent:'source',role:'AG14',runId:'run-0',executed:true,simulated:false,model:'small',effort:'low',capacity:1},
    ...overrides})
  return {payload,signature:sign(null,Buffer.from(payload),key).toString('base64')}
}
async function attempt(change={},request={},options={},phase='completed'){
  const history=[]
  const m=monitor({write:e=>history.push(e),trustedPublicKey:publicKey,resolveExecution:q=>receipt(q,change),...options})
  const {eventId}=m.request({...input,...request})
  await m.advance(eventId,'processing')
  await m.advance(eventId,'started',{agent:request.to??input.to,runId:'run-1'})
  const event=await m.advance(eventId,phase)
  return {event,m,history}
}
test('simulação isolada valida quatro direções e mantém a seleção distinta',async()=>{
  for(const [type,fields] of Object.entries({
    ascendente:{},descendente:{capacity:0},horizontal:{},
    interno:{agentRole:'AG14',origin:{agent:'source',role:'AG14',runId:'run-0',executed:true,simulated:false,model:'specialist',effort:'medium'}}
  })){
    const {event,m,history}=await attempt({type,...fields},type==='interno'?{type,to:'source',toRole:'AG14'}:{type})
    assert.deepEqual(history.map(e=>e.confirmation),['requested','processing','pending','confirmed'])
    assert.equal(m.confirmed(event),true)
    assert.equal(m.confirmed({...event}),false)
    assert.notEqual(event.usedModel,event.selectedModel)
    assert.equal(event.assignedModel,null)
    assert.match(display(event),/🟣.*🟢/)
    assert.throws(()=>{event.usedModel='impostor'})
  }
})
test('sem ID real nem prova o sucesso da tarefa não confirma o modelo',async()=>{
  const m=monitor({write:()=>{}})
  const {eventId}=m.request(input)
  await m.advance(eventId,'processing')
  await m.advance(eventId,'started',{observation:'agent-id'})
  const event=await m.advance(eventId,'completed',{observation:'agent-completed'})
  assert.equal(event.runId,null)
  assert.equal(event.usedModel,null)
  assert.equal(event.appliedEffort,null)
  assert.equal(event.result,'completed')
  assert.equal(event.confirmation,'unknown')
  assert.equal(event.gap,'sem-id-de-execucao')
})
test('prova incompleta, simulada, estática ou de outro evento é insuficiente',async()=>{
  for(const change of [{runId:'other'},{eventId:'other'},{agent:'other'},{phase:'started'},{type:'horizontal'},
    {task:'other'},{agentRole:'AG03'},{requestedModel:'other'},{requestedEffort:'medium'},{ref:null},
    {executed:false},{simulated:true},{simulated:undefined},{model:null,assignedModel:'specialist'},
    {origin:null},{origin:{runId:'other',model:'small',agent:'source',role:'AG14',executed:true,simulated:false}},
    {capacity:undefined},{effort:undefined},{source:'config'},{source:'agent'},{schema:'old'}]){
    const {event,m}=await attempt(change)
    assert.equal(event.confirmation,'unknown',JSON.stringify(change))
    assert.equal(m.confirmed(event),false)
  }
  const {event}=await attempt({effort:null,requestedEffort:null},{requestedEffort:null})
  assert.equal(event.usedModel,'specialist')
  assert.equal(event.appliedEffort,null)
  assert.equal(event.confirmation,'unknown')
})
test('retorno simples, chave desconhecida, erro e adulteração não produzem confirmação',async()=>{
  for(const options of [{trustedPublicKey:undefined},{resolveExecution:undefined},
    {resolveExecution:()=>{throw Error('falha privada')}},
    {resolveExecution:q=>JSON.parse(receipt(q).payload)},
    {resolveExecution:q=>receipt(q,{},generateKeyPairSync('ed25519').privateKey)},
    {resolveExecution:q=>({...receipt(q),payload:receipt(q).payload+' '})}]){
    const {event}=await attempt({},{},options)
    assert.equal(event.confirmation,'unknown')
    assert.ok(!JSON.stringify(event).includes('falha privada'))
  }
})
test('divergências são retidas sem aprovar fallback, esforço ou direção incorretos',async()=>{
  for(const [change,reason] of [[{assignedModel:'alternate'},'atribuicao'],[{model:'alternate'},'modelo'],
    [{effort:'low'},'nivel'],[{capacity:1},'direcao']]){
    const {event,m}=await attempt({...change,reasonCode:'unavailable'})
    assert.equal(event.confirmation,'rejected')
    assert.deepEqual(event.divergence,[reason])
    assert.equal(event.alternativeReason,'unavailable')
    if(reason==='modelo')assert.equal(event.alternativeModel,'alternate')
    assert.equal(m.request({...input,retryOf:event.eventId}).retryOf,event.eventId)
  }
  assert.equal((await attempt({},{},{},'failed')).event.confirmation,'rejected')
  assert.equal((await attempt({type:'interno'},{type:'interno'})).event.confirmation,'rejected')
})
test('recusa autoatribuição, destino divergente, campos livres, repetição e transição ilegal',async()=>{
  const m=monitor({write:()=>{}})
  for(const bad of [{confirmation:'confirmed'},{usedModel:'specialist'},{evidence:'simulated'},{task:'sk-fake'},{task:'aluno@email.test'}]){
    assert.throws(()=>m.request({...input,...bad}))
  }
  const {eventId}=m.request(input)
  await assert.rejects(m.advance(eventId,'completed'))
  await m.advance(eventId,'processing')
  await assert.rejects(m.advance(eventId,'started',{agent:'changed'}))
  for(const runId of [eventId,input.from,input.to,input.originRunId])await assert.rejects(m.advance(eventId,'started',{runId}))
  await m.advance(eventId,'started',{runId:'once'})
  await assert.rejects(m.advance(eventId,'completed',{runId:'changed'}))
  await m.advance(eventId,'completed')
  await assert.rejects(m.advance(eventId,'completed'))
  const next=m.request(input)
  await m.advance(next.eventId,'processing')
  await assert.rejects(m.advance(next.eventId,'started',{runId:'once'}))
  assert.equal((await m.advance(next.eventId,'rejected')).confirmation,'rejected')
  assert.equal(m.latest().length,2)
})
test('histórico privado, sem regravação, link simbólico ou reaproveitamento como prova',async()=>{
  const tmp=mkdtempSync(join(tmpdir(),'trilha90-qa-'))
  try{
    const folder=join(tmp,'events'),write=privateLog(folder)
    const {event}=await attempt({},{},{write})
    assert.equal(readdirSync(folder).length,4)
    assert.throws(()=>write(event))
    if(process.platform!=='win32'){
      assert.equal(statSync(folder).mode&0o777,0o700)
      for(const f of readdirSync(folder))assert.equal(statSync(join(folder,f)).mode&0o777,0o600)
      symlinkSync(folder,join(tmp,'redirect'))
      assert.throws(()=>privateLog(join(tmp,'redirect'))(event))
    }
  }finally{rmSync(tmp,{recursive:true,force:true})}
})
test('redução requer ciclo comprovado, quatro direções, mesma atividade e aprovação técnica',async()=>{
  async function trial({differentTask=false,approve=true,duplicate=false}={}){
    const names=['detected','requested','identified','transferred','received','validated','resumed','recorded']
    const m=monitor({write:()=>{},trustedPublicKey:publicKey,resolveExecution:q=>{
      const type=q.runId
      const cycle=Object.fromEntries(names.map(name=>[name,{...q,passed:true,ref:duplicate?'x':name}]))
      const extra=type==='descendente'?{model:'small',requestedModel:'small',capacity:1,
        origin:{agent:'source',role:'AG14',runId:'run-0',model:'specialist',executed:true,simulated:false,capacity:2}}:
        type==='ascendente'?{cycle,originCheaper:true}:{model:'small',requestedModel:'small'}
      return receipt(q,{type,agentRole:type==='interno'?'AG14':'AG02',...extra})
    }})
    for(const type of ['ascendente','descendente','horizontal','interno']){
      const request={...input,type,task:differentTask?type:'same',requestedModel:type==='ascendente'?'specialist':'small'}
      if(type==='interno')Object.assign(request,{to:'source',toRole:'AG14'})
      const {eventId}=m.request(request)
      await m.advance(eventId,'processing')
      await m.advance(eventId,'started',{runId:type})
      const event=await m.advance(eventId,'completed')
      assert.ok(m.confirmed(event))
      if(approve)m.accept(event,'validated-by-test')
    }
    return m.report().canRecommendLowerModel
  }
  assert.equal(await trial(),true)
  assert.equal(await trial({differentTask:true}),false)
  assert.equal(await trial({approve:false}),false)
  assert.equal(await trial({duplicate:true}),false)
})
