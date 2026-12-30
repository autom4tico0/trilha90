// O único responsável por executar ações é o host autorizado. Os planos recebidos
// não são executáveis. Cada rodada é recalculada com o catálogo e as reservas atuais.
import assert from 'node:assert/strict'
import {plan} from './routing.mjs'
import {monitor} from './events.mjs'

export function supervisor(host){
  const events=monitor(host)
  let busy=false
  async function execute(decision){
    if(decision.status!=='recommended')return decision
    const {recommendation:r,taskId,handoff}=decision
    if(r.kind==='tool'){
      if(!host.runCheck)return {taskId,status:'blocked',reason:'check-unavailable'}
      const evidence=await host.runCheck(r.capabilityId,handoff)
      return {taskId,status:evidence?.passed===true && evidence.ref?'validated':'failed',evidence}
    }
    if(!host.dispatch || !host.route)return {taskId,status:'blocked',reason:'no-native-bridge'}
    const route=host.route(taskId)
    const {eventId}=events.request({...route,task:taskId,requestedModel:r.capabilityId,
      requestedEffort:r.level,toRole:r.role})
    if(route.to===r.excludedActorId || (r.actorId && route.to!==r.actorId)){
      return {taskId,status:'blocked',reason:'agent-mismatch',event:await events.advance(eventId,'rejected')}
    }
    await events.advance(eventId,'processing')
    let worker
    try{
      worker=await host.dispatch({eventId,taskId,model:r.capabilityId,effort:r.level,handoff,agent:route.to})
    }catch{
      return {taskId,status:'blocked',event:await events.advance(eventId,'rejected',{observation:'request-rejected'})}
    }
    try{
      if(!worker || !worker.agent || worker.agent!==route.to || worker.agent===r.excludedActorId ||
        (r.actorId && worker.agent!==r.actorId)){
        return {taskId,status:'blocked',reason:'agent-mismatch',event:await events.advance(eventId,'rejected')}
      }
      await events.advance(eventId,'started',{agent:worker.agent,runId:worker.runId,observation:'agent-id'})
      let output
      try{output=await worker.result()}catch{
        return {taskId,status:'failed',event:await events.advance(eventId,'failed',{observation:'agent-failed'})}
      }
      const event=await events.advance(eventId,'completed',{observation:'agent-completed'})
      if(event.divergence.length)return {taskId,status:'blocked',reason:'review-divergence',event}
      // Validação técnica independente da identidade. Um aceite crítico requer ambos.
      const review=await host.validate?.({taskId,handoff,worker:worker.agent,output,event})
      const critical=handoff.approval==='independent-review-required'
      const accepted=review?.passed===true && Boolean(review.evidenceRef)
      const independent=review?.reviewer && review.reviewer!==worker.agent && events.confirmed(event)
      const valid=accepted && (!critical || independent)
      if(valid && events.confirmed(event))events.accept(event,review.evidenceRef)
      return {taskId,status:valid?'validated':'pending-review',
        evidenceRef:review?.evidenceRef??null,event}
    }finally{await worker?.close?.()}
  }
  async function run(snapshot){
    assert.ok(!busy,'Rodada em andamento')
    busy=true
    try{
      const round=plan(snapshot)
      const work=await Promise.allSettled(round.decisions.map(execute))
      const results=work.map((result,i)=>result.status==='fulfilled'?result.value:{
        taskId:round.decisions[i].taskId,status:'blocked',reason:'check-host-and-checkpoint'})
      return {results,report:events.report()}
    }finally{busy=false}
  }
  return {run,latest:events.latest}
}
