import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import {resolve,dirname,join} from 'node:path'
const [archive,folder]=process.argv.slice(2)
if(!archive||!folder||existsSync(folder))throw Error('Informe o JSON e uma nova pasta de destino.')
const data=JSON.parse(readFileSync(archive))
if(data.format!=='Trilha90-1'||!data.files?.length||!data.source?.length)throw Error('Formato inválido')
const items=new Map()
for(const [root,list] of [['dist',data.files],['fonte',data.source]]){
 for(const {path,encoding,sha256,content} of list){
  if(typeof path!=='string'||!/^[a-zA-Z0-9._@()+/ -]+$/.test(path)||path.split('/').some(c=>!c||c==='..'||c==='.'||c==='.git'||/[. ]$/.test(c)))throw Error('Caminho inválido')
  const file=join(resolve(folder),root,path)
  if(items.has(file)||!['utf-8','base64'].includes(encoding))throw Error('Entrada inválida '+path)
  const bytes=Buffer.from(content,encoding)
  if(createHash('sha256').update(bytes).digest('hex')!==sha256)throw Error('Hash inválido '+path)
  items.set(file,bytes)
 }
}
mkdirSync(folder)
for(const [file,bytes] of items){
 mkdirSync(dirname(file),{recursive:true})
 writeFileSync(file,bytes,{flag:'wx',mode:file.endsWith('.sh')?0o755:0o644})
}
console.log(items.size,'arquivos restaurados e validados.')
