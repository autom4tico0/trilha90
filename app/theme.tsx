"use client"
import { MonitorSmartphone, MoonStar, Sun } from 'lucide-react'
import { ThemeProvider, useTheme } from 'next-themes'
import type { ReactNode } from 'react'

// Appearance belongs to this browser. It is deliberately independent of
// study history, so changing the theme never saves or replaces a study plan.
export function AppearanceProvider({children}:{children:ReactNode}){
 return <ThemeProvider attribute="data-theme" storageKey="trilha90.theme"
  defaultTheme="light" enableSystem enableColorScheme disableTransitionOnChange>
  {children}
 </ThemeProvider>
}

export function ThemeToggle(){
 const {resolvedTheme,setTheme}=useTheme()
 const dark=resolvedTheme==='dark'
 const label=dark?'Ativar modo claro':'Ativar modo noturno'
 return <button type="button" className="icon themeToggle" onClick={()=>setTheme(dark?'light':'dark')}
  title={label} aria-label={label}>{dark?<Sun size={21}/>:<MoonStar size={20}/>}</button>
}

const choices=[
 {id:'light',label:'Claro',Icon:Sun},
 {id:'dark',label:'Noturno',Icon:MoonStar},
 {id:'system',label:'Sistema',Icon:MonitorSmartphone}
] as const

export function AppearanceSettings(){
 const {theme,setTheme}=useTheme()
 return <fieldset className="appearance">
  <legend>Aparência</legend>
  <div className="themeChoices">
   {choices.map(({id,label,Icon})=><label key={id}>
    <input type="radio" name="appearance" value={id} checked={theme===id}
     onChange={()=>setTheme(id)}/>
    <span><Icon size={18} aria-hidden="true"/>{label}</span>
   </label>)}
  </div>
  <small aria-live="polite">{theme==='system'?'O tema acompanha o modo claro ou escuro do aparelho.':'A escolha é salva automaticamente neste navegador.'}</small>
 </fieldset>
}

