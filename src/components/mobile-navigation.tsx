import { useState } from 'react';
import { Menu, LayoutGrid, BookOpen, Puzzle, Code2, Heart, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useI18n } from '@/i18n/useI18n';

const icons = { features: LayoutGrid, 'getting-started': BookOpen, integrations: Puzzle, development: Code2, donations: Heart, download: Download };
export function MobileNavigation({items,activeId}: {items: {id:string; label:string; path:string}[]; activeId:string}) {
 const {t}=useI18n();
 const [open,setOpen]=useState(false);
 const base=import.meta.env.BASE_URL;
 return <Sheet open={open} onOpenChange={setOpen}>
 <SheetTrigger className="mobile-menu" render={<Button variant="ghost" size="icon" aria-label={t("Abrir navegação")}/>}><Menu/></SheetTrigger>
 <SheetContent className="w-[min(85vw,340px)] overflow-y-auto">
 <SheetHeader className="border-b border-border px-5 py-5 pr-14">
 <SheetTitle className="m-0! flex items-center gap-3 text-xl! font-semibold"><img src={base+"icon.svg"} alt="" width="32" height="32"/>DriveSync</SheetTitle>
 <SheetDescription className="sr-only">{t("Navegação móvel")}</SheetDescription>
 </SheetHeader>
 <nav className="flex flex-col gap-1 p-3" aria-label={t("Navegação móvel")}>{items.map(item=>{
 const Icon=icons[item.id as keyof typeof icons] ?? LayoutGrid;
 const label=t(item.id==="donations"?"Apoie o projeto":item.label);
 const active=activeId===item.id;
 return <Button key={item.id} nativeButton={false} variant={item.id==="download"?"default":active?"secondary":"ghost"} className="h-11 w-full justify-start gap-3 px-3 text-sm" render={<a href={base+item.path} aria-current={active?"page":undefined} onClick={()=>setOpen(false)}/>}><Icon size={18}/>{label}</Button>;
 })}</nav>
 </SheetContent></Sheet>;
}
