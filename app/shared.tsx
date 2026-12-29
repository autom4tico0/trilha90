"use client";
import { BookOpenCheck,BookText,Calculator,Check,ChevronRight,Clock3,CodeXml,Database,Headphones,Play,Scale,type LucideIcon } from 'lucide-react';
import { type Topic } from './catalog';
import { pretty,type Task } from './engine';
export function AppIcon({size,alt=''}:{size:number,alt?:string}){
 // eslint-disable-next-line @next/next/no-img-element -- Bundled SVG must also work offline in the static export without an image server.
 return <img src="/favicon.svg" width={size} height={size} alt={alt}/>
}
export function Progress({value}:{value:number}){return <div className="track"><div style={{width:value+'%'}}/></div>}
export function topicIcon(t:Topic):[LucideIcon,string]{
 if(t.id[0]==='p')return [BookText,'blue']
 if(t.id[0]==='m')return [Calculator,'orange']
 if(t.id[0]==='b')return [Database,'teal']
 if(t.id[0]==='t')return [Headphones,'purple']
 if('xjzy'.includes(t.id[0]))return [Scale,'purple']
 if(t.id[0]==='a')return [CodeXml,'purple']
 return [BookOpenCheck,'purple']
}
export function TaskLine({task:t,onClick,future=false}:{task:Task,onClick:()=>void,future?:boolean}){
 const [Icon,color]=topicIcon(t.topic)
 return <button className={'task '+(t.done?'checked':'')} onClick={onClick}>
 <span className={'tint '+(t.done?'teal':color)}>{t.done?<Check/>:<Icon/>}</span><div className="grow"><b>{t.kind!=='Estudo'&&t.kind+' · '}{t.topic.area}</b><small>{t.topic.title}</small></div>
 <span className="tasktime"><Clock3 size={15}/>{pretty(t.min)}</span>{future?<ChevronRight size={17}/>:t.done?<Check size={19}/>:<span className="play"><Play size={15} fill="currentColor"/></span>}</button>
}
