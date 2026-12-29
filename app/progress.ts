import {validState} from './validate-state'
import type { State } from './engine'
import { encodeProgress, decodeProgress } from './storage'

export const portable = typeof document !== 'undefined' && !!document.querySelector('meta[name="trilha-portable"]')
export const progressKey = portable ? 'trilha90.copia.v1' : 'trilha90.v1'
const offlineKey = 'trilha90.offline'
type Snapshot = { data: ReturnType<typeof encodeProgress>, version: number, dirty: boolean, account?: string }
type Remote = { data: Snapshot['data'] | null, version: number, account: string }
export type Status = 'damaged' | 'loading' | 'local' | 'saved' | 'saving' | 'error' | 'conflict' | 'volatile' | 'offline' | 'locked' | 'otherAccount'

function validRemote(remote:Remote){
  return !!remote && typeof remote.account==='string' && !!remote.account &&
    Number.isSafeInteger(remote.version) && (remote.data===null ? remote.version===0 :
      remote.version>0 && validState(remote.data))
}

function readCopy(): Snapshot | null {
  try { return JSON.parse(localStorage.getItem(progressKey) || 'null') } catch { return null }
}

export function offlineEnabled(copy = readCopy()) {
  try { return !!copy?.account && localStorage.getItem(offlineKey) === copy.account }
  catch { return false }
}

export function allowOffline(enable: boolean) {
  const copy = readCopy()
  if (enable && !copy?.account) return false
  try {
    if (enable) localStorage.setItem(offlineKey, copy!.account!)
    else localStorage.removeItem(offlineKey)
    return offlineEnabled(copy) === enable
  } catch { return false }
}

// The local envelope stays compatible with v1. Dirty copies retain their base
// version until D1 acknowledges the write, even after a conflict or a restart.
export function createProgress(initial: State, render: (value: State, status: Status) => void) {
  let current = initial
  let status: Status = 'loading'
  let account: string | undefined
  let version = 0
  let dirty = false
  let busy = false
  let disposed = false
  let localOnly = false
  let held = false
  let previous: string | null = null
  const publish = (next: Status) => {
    status = next
    if (!disposed) render(current, next)
  }
  const cache = () => {
    try {
      // A different window may have saved a newer copy while this one was offline.
      if (localStorage.getItem(progressKey) !== previous) return false
      const next = JSON.stringify({ version, account, data: encodeProgress(current), dirty })
      localStorage.setItem(progressKey, next)
      previous = next
      return true
    } catch { return false }
  }
  function restore(local: Snapshot) {
    current = decodeProgress(local.data)
    version = local.version || 0
    dirty = local.dirty
    account = local.account
  }
  function conflict() {
    held = true
    publish('conflict')
  }

  function requestProgress() {
    return fetch('/api/progresso', {cache:'no-store', signal:AbortSignal.timeout(8500)})
  }
  async function load() {
    if (busy || disposed) return
    busy = true
    try { previous = localStorage.getItem(progressKey) } catch { previous = null }
    const local = readCopy()
    if(previous!==null&&(!local||!validState(local.data)||
       (local.version!==undefined&&(!Number.isSafeInteger(local.version)||local.version<0))||
       (local.dirty!==undefined&&typeof local.dirty!=='boolean')||
       (local.account!==undefined&&(typeof local.account!=='string'||!local.account)))){
      // Preserve the original snapshot, even when JSON parsing fails.
      busy=false
      publish('damaged')
      return
    }
    if (portable) {
      localOnly = true
      busy = false
      if (local?.data) restore(local)
      publish('local')
      return
    }
    try {
      if (!navigator.onLine) throw Error()
      const response = await requestProgress()
      if (disposed) return
      if (response.status === 401 && !local?.account) {
        // Keep the original local-only mode for unauthenticated previews.
        if (local?.data) restore(local)
        localOnly = true
        publish('local')
        return
      }
      if (response.status === 401 || response.status === 403 || response.redirected) {
        publish('locked')
        return
      }
      if (!response.ok) throw Error()
      const remote = await response.json() as Remote
      if (disposed) return
      if (!validRemote(remote)) throw Error()
      const other = local?.account && local.account !== remote.account
      if (other && local.dirty) {
        publish('otherAccount')
        return
      }
      if (other) allowOffline(false)
      if (local && local.account===remote.account && local.version>remote.version) {
        restore(local)
        conflict()
        return
      }
      if (!other && local?.data && (local.dirty || (!remote.data && !local.version))) {
        restore(local)
        account = remote.account
        if (JSON.stringify(local.data) !== JSON.stringify(remote.data)) {
          if (version !== remote.version) { conflict(); return }
          dirty = true
        } else {
          version = remote.version
          dirty = false
        }
      } else {
        if (remote.data) current = decodeProgress(remote.data)
        account = remote.account
        version = remote.version
      }
      const stored = cache()
      publish(stored ? 'saved' : 'volatile')
    } catch {
      if (disposed) return
      if (!local?.data || !offlineEnabled(local)) { publish('locked'); return }
      try { restore(local) } catch { publish('locked'); return }
      publish(navigator.onLine ? 'error' : 'offline')
      return
    } finally { busy = false }
    if (dirty) await flush()
  }

  async function flush() {
    if (busy || disposed || held || localOnly || !account) return
    if (!navigator.onLine) { publish('offline'); return }
    if (!dirty) { publish('saved'); return }
    busy = true
    publish('saving')
    try {
      while (dirty && !disposed) {
        const sent = current
        const body = JSON.stringify({ version, account, data: encodeProgress(sent) })
        const res = await fetch('/api/progresso', {
          method:'POST', headers:{'content-type':'application/json','x-trilha':'app'}, body,
          keepalive:body.length < 18000, signal:AbortSignal.timeout(15000)
        })
        if (res.status === 409) { conflict(); return }
        if (!res.ok) throw Error()
        const result = await res.json() as { version: number }
        if (result.version !== version + 1) throw Error()
        version = result.version
        dirty = current !== sent
        if (!disposed && !cache() && !dirty) { publish('volatile'); return }
      }
      if (!disposed) publish('saved')
    } catch {
      // Never drop the pending edit if the request fails or connectivity changes.
      if (!disposed) publish(!cache() ? 'volatile' : navigator.onLine ? 'error' : 'offline')
    } finally { busy = false }
  }
  function write(mutate: (value: State) => State) {
    if (disposed||['loading','locked','otherAccount','damaged'].includes(status))return
    current = mutate(current)
    dirty = !localOnly
    const stored = cache()
    publish(!stored ? 'volatile' : held ? 'conflict' : localOnly ? 'local' : status)
    if (stored || navigator.onLine) void flush()
  }
  async function retry() {
    if (busy || disposed || held || localOnly) return
    if (status === 'damaged' || status === 'locked' || status === 'otherAccount') return load()
    if (!navigator.onLine || (status !== 'offline' && status !== 'error' && !dirty)) return
    // Re-read the server on reconnect. A lost response might have been a
    // successful write, or another device might have advanced this account.
    busy = true
    try {
      const response = await requestProgress()
      if (!response.ok || response.redirected) throw Error()
      const remote = await response.json() as Remote
      if (disposed) return
      if (!validRemote(remote) || remote.account !== account) throw Error()
      if (version !== remote.version) {
        if (!remote.data || remote.version < version ||
          (dirty && JSON.stringify(encodeProgress(current)) !== JSON.stringify(remote.data))) {
          conflict()
          return
        }
        if (!dirty) current = decodeProgress(remote.data)
        version = remote.version
        dirty = false
        publish(cache() ? 'saved' : 'volatile')
        return
      }
    } catch {
      publish(navigator.onLine ? 'error' : 'offline')
      return
    } finally { busy = false }
    await flush()
  }
  function disconnected() {
    if (!held && account && status !== 'volatile') publish('offline')
  }
  return { load, write, retry, disconnected, dispose() { disposed = true } }
}
