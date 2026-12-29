// CI test runner for the actual portable bundle. All requests stay inside an isolated test context.
import {chromium,firefox,webkit} from 'playwright'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {extname} from 'node:path'
const require=createRequire(import.meta.url)
const root='dist/client/copia/'
const paths=new Set(JSON.parse(readFileSync(root+'trilha90-manifest.json')).map(f=>f.path))
paths.add('trilha90-manifest.json')
const types={'.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.html':'text/html','.ttf':'font/ttf','.png':'image/png','.json':'application/json'}
const url='https://trilha.test/'
const results=[]
const annotate=(kind,s)=>console.log('::'+kind+'::'+s.replaceAll('%','%25').replaceAll('\r','%0D').replaceAll('\n','%0A'))
const engines={chromium,firefox,webkit}
const names=process.argv.slice(2)
const runs=names.length?names:Object.keys(engines)
const axe=require.resolve('axe-core/axe.min.js')
async function exercise(engine,width,page,info){
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(8500)
 await page.route('**/*',route=>{
  const u=new URL(route.request().url()),file=u.pathname.slice(1)||'index.html'
  if(u.origin+'/'!==url||!paths.has(file))return route.abort()
  return route.fulfill({path:root+file,contentType:types[extname(file)]||'application/octet-stream'})
 })
 const button=name=>page.getByRole('button',{name,exact:true})
 async function menu(name){
  if(await button('Abrir menu').isVisible())await button('Abrir menu').click()
  await page.getByRole('navigation').getByRole('button',{name:new RegExp('^'+name+'(\\s*[0-9]+)?$')}).click()
 }
 async function inspect(screen){
  await page.evaluate(()=>document.fonts.ready.then(()=>true))
  const extra=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
  if(extra>1)throw Error(screen+' ultrapassou a largura em '+extra+'px')
  if(engine!=='chromium')return
  if(!await page.evaluate(()=>!!window.axe))await page.addScriptTag({path:axe})
  const issues=await page.evaluate(async()=>{
   const report=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
   return report.violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length,examples:v.nodes.slice(0,4).map(n=>[n.target,n.failureSummary])}))
  })
  info.screens.push({screen,issues})
  for(const issue of issues)annotate(['serious','critical'].includes(issue.impact)?'error':'warning',width+' '+screen+' '+JSON.stringify(issue).slice(0,1900))
 }
 await page.goto(url)
 await button('Ajustar horários').waitFor()
 info.readyMs=Math.round(await page.evaluate(()=>performance.now()))
 await inspect('painel')
 await button('Ativar modo noturno').click()
 await page.reload()
 await button('Ativar modo claro').waitFor()
 await inspect('painel-noturno')
 await button('Ativar modo claro').click()
 await button('Ativar modo noturno').waitFor()
 await button('Ajustar horários').press('Enter')
 await page.getByRole('dialog',{name:'Configurações'}).waitFor()
 await page.keyboard.press('Escape')
 await page.getByRole('dialog').waitFor({state:'hidden'})
 assert.ok(await button('Ajustar horários').evaluate(e=>e===document.activeElement))
 await button('Ajustar horários').click()
 await inspect('configuracoes')
 await button('20h').click()
 await button('Salvar alterações').click()
 await page.reload()
 await page.locator('.goalMeter').getByText(/de 20h/).waitFor()
 await menu('Questões')
 await page.getByLabel('Ano da prova').selectOption('2022')
 await button('FCC').click()
 await page.getByText(/Nenhuma prova verificada da FCC/).waitFor()
 assert.equal(await page.locator('.questionRow').count(),0)
 await menu('Simulados')
 assert.equal(await button('Iniciar prova anterior').count(),0)
 await button('Vunesp').click()
 await button('Iniciar prova anterior').waitFor()
 await menu('Questões')
 assert.equal(await page.getByLabel('Ano da prova').inputValue(),'2022')
 await inspect('questoes')
 await page.locator('.questionRow').first().click()
 await button('A').click()
 await button('Confirmar resposta').click()
 await button('Ver aula aqui').waitFor()
 assert.equal(await page.locator('iframe').count(),0)
 await inspect('correcao')
 await page.context().setOffline(true)
 await page.getByText(/Sem internet. A videoaula requer conexão/).waitFor()
 await page.context().setOffline(false)
 await button('Ver aula aqui').click()
 await page.locator('iframe').waitFor({state:'attached'})
 assert.match(await page.locator('iframe').getAttribute('src'),/^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}\?playsinline=1&autoplay=0/)
 await button('Vídeo indisponível').click()
 assert.equal(await page.locator('iframe').count(),0)
 await button('Encerrar').click()
 await button('Todas as bancas').click()
 await button('FCC').click()
 await menu('Caderno de erros')
 await page.getByText('Ver correção',{exact:true}).first().waitFor()
 assert.equal(await button('Tentar novamente').count(),0)
 assert.equal(await button('Outra do mesmo assunto').count(),0)
 await inspect('caderno')
 await menu('Questões')
 await button('Vunesp').click()
 await menu('Simulados')
 await button('Iniciar prova anterior').click()
 await button('A').click()
 await button('Pausar').click()
 await button('Retomar simulado').waitFor()
 assert.equal(await page.getByRole('link',{name:'Gabarito'}).count(),0)
 await menu('Caderno de erros')
 await page.getByText(/Entregue o simulado para rever/).waitFor()
 assert.equal(await page.getByText('Ver correção').count(),0)
 assert.equal(await button('Ver aula aqui').count(),0)
 await page.reload()
 await button('Ajustar horários').waitFor()
 await menu('Simulados')
 await button('Retomar simulado').click()
 assert.equal(await button('A').getAttribute('aria-pressed'),'true')
 assert.equal(await button('Ver aula aqui').count(),0)
 assert.equal(await page.getByRole('link',{name:'Gabarito'}).count(),0)
 await inspect('simulado')
 await button('Finalizar simulado').click()
 await button('Entregar e corrigir').click()
 await page.getByRole('heading',{name:/Resultado do simulado/}).waitFor()
 await page.locator('.recovery summary').first().click()
 await button('Ver aula aqui').first().waitFor()
 await inspect('resultado')
 if(width===1366){
  // Re-edit a synthetic plan in this ephemeral context. No student account or server.
  await menu('Meus concursos')
  await button('Novo concurso').click()
  await page.getByLabel('Cargo ou concurso').fill('Teste local')
  await page.getByLabel('Data da prova').fill(new Date(Date.now()+45*86400000).toISOString().slice(0,10))
  const program=page.getByLabel('Programa de estudos')
  await program.fill('Matéria: Tópico inicial; Tópico mantido')
  await button('Gerar plano de estudos').click()
  await menu('Questões')
  await button('Registrar questões').click()
  const form=page.getByRole('dialog')
  await form.getByLabel('Tópico').selectOption({label:'Tópico inicial'})
  await form.getByLabel('Total de questões').fill('4')
  await form.getByLabel('Acertos',{exact:true}).fill('4')
  await button('Salvar resultado').click()
  await menu('Meus concursos')
  await button('Editar edital').click()
  await program.fill('Matéria: Tópico mantido')
  await page.getByRole('checkbox',{name:/Arquivar 1/}).check()
  await button('Atualizar plano').click()
  await page.reload()
  await button('Ajustar horários').waitFor()
  await menu('Desempenho')
  await page.getByText('Tópico inicial',{exact:true}).waitFor()
  await menu('Meus concursos')
  await button('Editar edital').click()
  await program.fill('Matéria: Tópico mantido; Tópico inicial')
  await button('Atualizar plano').click()
  await menu('Conteúdo')
  await page.getByLabel('Buscar tópicos').fill('Tópico inicial')
  const row=page.locator('.topicRow').filter({hasText:'Tópico inicial'})
  await row.getByText(/100%/).waitFor()
  info.archiveRestored=true
 }
 assert.deepEqual(errors,[])
 info.functional=true
}
mkdirSync('outputs',{recursive:true})
for(const name of runs){
 const browser=await engines[name].launch(name==='chromium'&&process.env.TRILHA_CHROMIUM?{executablePath:process.env.TRILHA_CHROMIUM}:{})
 try{
  for(const width of [1366,820,390]){
   const info={name,version:browser.version(),width,screens:[],functional:false}
   results.push(info)
   const page=await browser.newPage({viewport:{width,height:850},locale:'pt-BR',reducedMotion:'reduce'})
   try{await exercise(name,width,page,info)}
   catch(e){info.error=e.message.slice(0,900);annotate('error',name+' '+width+' '+info.error)}
   finally{await page.close()}
   annotate('notice',[name,info.version,width,'functional',info.functional,'ms',info.readyMs,'axe',info.screens.length].join(' '))
   writeFileSync('outputs/ui-'+name+'.audit.json',JSON.stringify(results.filter(r=>r.name===name),null,2))
  }
 }finally{await browser.close()}
}
assert.ok(results.every(t=>t.functional),'Falha funcional ou de responsividade')
assert.ok(results.every(t=>t.screens.every(s=>!s.issues.some(v=>['critical','serious'].includes(v.impact)))),'Pendência séria ou crítica de acessibilidade')
