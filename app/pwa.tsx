"use client"
import { useEffect, useState } from 'react'
import { CloudOff, Download, Share, Smartphone, WifiOff } from 'lucide-react'
import { allowOffline, portable, offlineEnabled, type Status } from './progress'
import { AppIcon } from './shared'
import { useTheme } from 'next-themes'

type InstallEvent = Event & {
  prompt(): Promise<void>
  userChoice: Promise<{outcome: 'accepted' | 'dismissed'}>
}

export function useInstall() {
  const [prompt, capture] = useState<InstallEvent>()
  const [installed, setInstalled] = useState(false)
  const [ios] = useState(() => typeof navigator !== 'undefined' && (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)))
  const supportsOffline = !portable && process.env.NODE_ENV === 'production' &&
    typeof window !== 'undefined' && window.isSecureContext && 'serviceWorker' in navigator
  const [ready, setReady] = useState<'checking'|'ready'|'unsupported'>(supportsOffline?'checking':'unsupported')
  const {resolvedTheme} = useTheme()
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolvedTheme==='dark' ? '#1a1e31' : '#6544e9')
  }, [resolvedTheme])
  useEffect(() => {
    if (portable) return
    const standalone = matchMedia('(display-mode: standalone)')
    const check = () => setInstalled(standalone.matches || !!(navigator as Navigator & {standalone?:boolean}).standalone)
    const offer = (event: Event) => { event.preventDefault(); capture(event as InstallEvent) }
    const done = () => { setInstalled(true); capture(undefined) }
    check()
    standalone.addEventListener('change', check)
    window.addEventListener('beforeinstallprompt', offer)
    window.addEventListener('appinstalled', done)
    let active = true
    if (supportsOffline) {
      const sw = navigator.serviceWorker
      const register = async () => {
        try {
          if (!sw.controller || navigator.onLine) {
            const registration = await sw.register('/sw.js', {scope:'/',updateViaCache:'none'})
            const worker = registration.installing
            worker?.addEventListener('statechange', () => {
              if (active && worker.state === 'redundant' && !registration.active) setReady('unsupported')
            })
          }
          await sw.ready
          if (active) setReady('ready')
        } catch { if (active) setReady(sw.controller ? 'ready' : 'unsupported') }
      }
      void register()
    }
    return () => {
      active = false
      standalone.removeEventListener('change', check)
      window.removeEventListener('beforeinstallprompt', offer)
      window.removeEventListener('appinstalled', done)
    }
  }, [supportsOffline])
  const install = async () => {
    if (!prompt) return
    capture(undefined)
    try {
      await prompt.prompt()
      if ((await prompt.userChoice).outcome === 'accepted') setInstalled(true)
    } catch { /* The browser menu remains available. */ }
  }
  return { installed, ios, ready, install, canPrompt: !!prompt }
}

export function AppOptions({ app, status }: {app:ReturnType<typeof useInstall>, status:Status}) {
  const [enabled, setEnabled] = useState(() => offlineEnabled())
  const [failed, setFailed] = useState(false)
  const toggle = () => {
    const ok = allowOffline(!enabled)
    setFailed(!ok)
    if (ok) setEnabled(!enabled)
  }
  return <div className="stack">
    <div className="installArt" aria-hidden="true"><AppIcon size={46}/><strong>Trilha<span>90</span></strong></div>
    {app.installed ? <div className="notice"><Smartphone/>O Trilha90 está instalado neste aparelho.</div> : <>
      <p>Abra seu plano pela tela inicial. Use a mesma conta para manter o histórico entre aparelhos.</p>
      {app.canPrompt ? <button type="button" className="btn primary" onClick={app.install}><Download/>Instalar Trilha90</button>
        : app.ios ? <ol className="installSteps">
          <li>Abra o Trilha90 no Safari e toque em <Share size={18}/><b>Compartilhar</b>.</li>
          <li>Escolha <b>Adicionar à Tela de Início</b> e confirme em <b>Adicionar</b>.</li>
        </ol> : <ol className="installSteps">
          <li>Abra o site em uma janela do Chrome ou do Edge.</li>
          <li>No menu do navegador, procure <b>Instalar Trilha90</b> ou <b>Adicionar à tela inicial</b>, se disponível.</li>
        </ol>}
    </>}
    <div className="offlineChoice">
      <div className="between"><b id="offlineLabel">Estudar sem internet</b>
        <button type="button" role="switch" aria-labelledby="offlineLabel" aria-describedby="offlineHelp"
          aria-checked={enabled} className="offlineSwitch" disabled={!enabled && (app.ready!=='ready' || status==='local' || status==='volatile' || status==='conflict')}
          onClick={toggle}><span/></button>
      </div>
      <small id="offlineHelp" aria-live="polite">{failed ? 'Não foi possível salvar a escolha. Verifique o armazenamento deste navegador.' :
        app.ready==='checking' ? 'Preparando as questões para uso neste aparelho…' :
        app.ready==='unsupported' ? 'O modo offline não está disponível nesta janela. Abra o site publicado em um navegador compatível.' :
        status==='local' ? 'Entre na sua conta para ativar o acesso offline.' :
        'Ative apenas em um aparelho pessoal. Quem usar este navegador poderá abrir seus planos e seu histórico sem conexão.'}</small>
    </div>
    {enabled && <p>O plano, as questões e os simulados ficam disponíveis sem internet. Abra o Trilha90 com conexão para sincronizar. Links externos exigem internet.</p>}
  </div>
}

export function Reconnect({retry, other}: {retry:()=>void, other:boolean}) {
  return <div className="pwaWelcome"><section className="panel stack">
    <AppIcon size={54} alt="Trilha90"/>
    <h1>{other ? 'Há registros de outra conta' : 'Conecte-se para abrir o plano'}</h1>
    <p>{other ? 'Volte à conta anterior para sincronizar os registros pendentes neste aparelho.' :
      'Verifique a conexão e entre na sua conta. Para abrir o plano sem internet, ative essa opção no menu do aplicativo enquanto estiver online.'}</p>
    <button className="btn primary" onClick={retry}>Tentar novamente</button>
    {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Reload the entire page in the top frame to refresh the account session. */}
    <a className="link" href="/" target="_top">Reabrir o site</a>
  </section></div>
}

export function SyncNotice({status,retry}: {status:Status,retry:()=>void}) {
  if (status !== 'offline' && status !== 'error') return null
  return <div className="notice syncNotice" role="status">
    {status==='offline' ? <WifiOff/> : <CloudOff/>}
    <span>{status==='offline' ? 'Sem conexão. Seus registros ficam neste aparelho até a internet voltar.' :
      'Sincronização pendente. Seus registros continuam neste aparelho.'}</span>
    <button type="button" className="link" onClick={retry}>Tentar sincronizar</button>
  </div>
}
