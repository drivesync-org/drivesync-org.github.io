import { useI18n } from '@/i18n/useI18n';
import { useEffect, useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Screenshot } from '@/components/screenshot';
interface Capture {
  title: string;
  description: string;
  wide?: string;
  compact?: string;
}
const groups = [{ title: 'Painel e contas', items: [
{ title: "Contas sincronizadas", description: "Contas sincronizadas", wide: "01-dashboard-synchronized.png" },
{ title: "Sincronização em andamento", description: "Sincronização em andamento", wide: "02-dashboard-syncing.png" },
{ title: "Detalhes da conta", description: "Detalhes da conta", wide: "03-account-details.png" },
{ title: "Histórico de operações", description: "Histórico de operações", wide: "04-operation-history.png" }
 ] }, { title: "Conflitos e segurança", items: [
{ title: "Conflitos para revisar", description: "Conflitos para revisar", wide: "05-conflict-list.png" },
{ title: "Resolver um conflito", description: "Resolver um conflito", wide: "06-conflict-resolution.png" },
{ title: "Nomes duplicados", description: "Nomes duplicados", wide: "07-duplicate-names.png" },
{ title: "Diagnóstico", description: "Diagnóstico", wide: "08-diagnostics.png" },
{ title: "Confirmar exclusões", description: "Confirmar exclusões", wide: "09-deletion-confirmation.png" }
] }];
export function ScreenshotGallery() {
 const {t}=useI18n();
 const captures: Capture[]=groups.flatMap(group=>group.items);
 const [index,setIndex]=useState(0);
 const [paused,setPaused]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [hovered,setHovered]=useState(false);
 const [focused,setFocused]=useState(false);
 const [visible,setVisible]=useState(!document.hidden);
 useEffect(()=>{const change=()=>setVisible(!document.hidden);document.addEventListener('visibilitychange',change);return()=>document.removeEventListener('visibilitychange',change)},[]);
 useEffect(()=>{if(paused||hovered||focused||!visible)return;const timer=window.setTimeout(()=>setIndex(i=>(i+1)%captures.length),6000);return()=>window.clearTimeout(timer)},[index,paused,hovered,focused,visible,captures.length]);
 const start=useRef<number|null>(null);
 const swiped=useRef(false);
 const capture=captures[index];
 const move=(delta:number)=>setIndex(i=>(i+delta+captures.length)%captures.length);
 useEffect(()=>{if(window.location.hash==='#galeria')document.getElementById('galeria')?.scrollIntoView()},[]);
 return <section className="border-b border-border px-0 pt-3 pb-8 sm:pt-5 sm:pb-12" id="galeria" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}} aria-label={t("Conheça as telas")} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}>
 <div className="mx-auto w-full max-w-[760px] sm:w-[85%] lg:w-[75%] touch-pan-y rounded-xl bg-muted p-2 sm:p-4" onTouchStart={e=>{start.current=e.touches[0].clientX;swiped.current=false}} onTouchEnd={e=>{if(start.current!==null){const delta=e.changedTouches[0].clientX-start.current;if(Math.abs(delta)>50){swiped.current=true;move(delta<0?1:-1)}start.current=null}}} onClickCapture={e=>{if(swiped.current){e.preventDefault();e.stopPropagation();swiped.current=false}}}>
 <div key={index} className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500"><Screenshot src={capture.wide??capture.compact!} title={t(capture.title)} description={t(capture.description)}/></div>
 </div>
 <div className="mt-4 flex items-center justify-center gap-1 sm:gap-3"><Button size="icon" variant="outline" aria-label={t("Captura anterior")} onClick={()=>move(-1)}><ArrowLeft/></Button><div className="flex flex-wrap justify-center">{captures.map((item,i)=><button type="button" key={item.title} aria-label={t(item.title)} className="grid h-10 w-6 place-items-center sm:w-8" aria-pressed={i===index} onClick={()=>setIndex(i)}><span className={i===index ? "size-3 rounded-full bg-primary" : "size-2 rounded-full bg-muted-foreground"}/></button>)}</div><Button size="icon" variant="outline" aria-label={t("Próxima captura")} onClick={()=>move(1)}><ArrowRight/></Button></div>
 <div className="mt-2 flex items-center justify-center gap-2"><Button size="icon-sm" variant="ghost" aria-label={t(paused?"Reproduzir carrossel":"Pausar carrossel")} onClick={()=>setPaused(p=>!p)}>{paused?<Play/>:<Pause/>}</Button><p className="text-center text-[13px] text-muted-foreground" aria-live={paused?"polite":"off"}>{t(capture.title)} · {index+1} {t("de")} {captures.length}</p></div>
 </section>;
}
