import { build } from 'vite'
import { createHash } from 'node:crypto'
import { readFile, writeFile, readdir, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'

const output = resolve('dist/client')
const result = await build({
  configFile: false,
  root: resolve('pwa'),
  publicDir: resolve('public'),
  base: '/',
  css: { postcss: { plugins: [] } },
  build: {
    write: false, copyPublicDir: false,
    outDir: output, assetsDir: 'offline/assets',
    assetsInlineLimit: 0
  }
})
const files = ['/favicon.svg', '/trilha.svg', '/fonts/DMSans_400Regular.ttf', '/fonts/DMSans_700Bold.ttf']
for (const name of await readdir('public/icons')) files.push('/icons/' + name)
const bundle = (Array.isArray(result) ? result[0] : result).output
const html = bundle.find(asset => asset.fileName === 'index.html').source
await mkdir(resolve(output,'offline/assets'), {recursive: true})
for (const part of bundle) {
  if (part.fileName === 'index.html') continue
  const path = '/' + part.fileName
  await writeFile(output + path, part.type === 'chunk' ? part.code : part.source)
  files.push(path)
}
const template = await readFile('pwa/sw.js', 'utf8')
const digest = createHash('sha256').update(template).update(html)
for (const path of files) digest.update(path).update(await readFile(output + path))
const config = {files, html, revision: digest.digest('hex').slice(0,16)}
await writeFile(output + '/sw.js', 'const offline = ' + JSON.stringify(config) + ';\n' + template)
