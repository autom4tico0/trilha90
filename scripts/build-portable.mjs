import {build} from 'vite'
import {createHash} from 'node:crypto'
import {readFile,writeFile,readdir,rm} from 'node:fs/promises'
import {resolve,join} from 'node:path'
const root=resolve('dist/client/copia')
await build({
 configFile:false,root:resolve('pwa'),publicDir:resolve('public'),base:'./',
 css:{postcss:{plugins:[]}},
 build:{outDir:root,emptyOutDir:true,assetsInlineLimit:0}
})
await rm(join(root,'manifest.webmanifest'),{force:true})
const manifest=[]
for(const entry of await readdir(root,{recursive:true,withFileTypes:true})){
 if(!entry.isFile())continue
 const file=join(entry.parentPath,entry.name)
 const path=file.slice(root.length+1).replaceAll('\\','/')
 let data=await readFile(file)
 if(path==='index.html'){
  data=Buffer.from(data.toString().replace('<head>','<head>\n    <meta name="trilha-portable" content="1">').replace('href="/favicon.svg"','href="./favicon.svg"'))
 }else if(path.startsWith('assets/')&&path.endsWith('.js')){
  data=Buffer.from(data.toString().replaceAll('"/favicon.svg"','"./favicon.svg"'))
 }else if(path.startsWith('assets/')&&path.endsWith('.css')){
  data=Buffer.from(data.toString().replace(/url\((['"]?)\/(fonts\/|trilha\.svg)/g,'url($1../$2'))
 }
 await writeFile(file,data)
 manifest.push({path,...(path==='index.html'?{html:data.toString()}:{}),sha256:createHash('sha256').update(data).digest('hex')})
}
await writeFile(join(root,'trilha90-manifest.json'),JSON.stringify(manifest.sort((a,b)=>a.path.localeCompare(b.path)),null,2))
