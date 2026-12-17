import { useState } from "react";
import { Bell, Cake, CalendarClock, CheckCheck, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

// Fixed interface samples only. No access to membership, dates of birth, or actual age limits.
const examples=[
 {id:"birthday-example",title:"Aniversário próximo",body:"Exemplo de aviso com 15 dias de antecedência.",label:"15 dias de antecedência",icon:Cake,tone:"bg-amber-50 text-amber-700"},
 {id:"age-example",title:"Limite etário — exemplo",body:"Aviso ilustrativo de chegada ao limite etário. O limite oficial não está configurado.",label:"Simulação · sem efeitos administrativos",icon:CalendarClock,tone:"bg-slate-100 text-slate-700"},
 {id:"welcome-example",title:"Centro de notificações",body:"Consulte os avisos de demonstração nesta área.",label:"Informação",icon:Info,tone:"bg-emerald-50 text-emerald-700"}
] as const;
export function NotificationCenter(){
 const [read,setRead]=useState<string[]>([]);
 const [onlyUnread,setOnlyUnread]=useState(false);
 const unread=examples.filter(n=>!read.includes(n.id)).length;
 const visible=examples.filter(n=>!onlyUnread||!read.includes(n.id));
 const mark=(id:string)=>setRead(prev=>prev.includes(id)?prev:[...prev,id]);
 return <Popover>
  <PopoverTrigger asChild>
   <Button variant="outline" size="icon" className="sg-header-notifications relative size-10 shrink-0 rounded-xl border-slate-200 bg-white shadow-sm hover:shadow-md" aria-label={"Notificações: "+unread+" não lidas"}>
    <Bell size={19}/>{unread>0&&<span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full border-2 border-white bg-red-600 px-1 text-[10px] font-bold leading-4 text-white" aria-hidden="true">{unread}</span>}
   </Button>
  </PopoverTrigger>
  <PopoverContent align="end" sideOffset={12} className="w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border-slate-200 p-0 shadow-xl" aria-label="Centro de notificações">
   <div className="flex items-start justify-between gap-2 border-b px-4 py-4"><div><h2 className="text-base font-semibold">Notificações</h2><p className="mt-1 text-xs text-muted-foreground">{unread} por ler · Demonstração</p></div><Button variant="ghost" size="sm" disabled={unread===0} onClick={()=>setRead(examples.map(n=>n.id))} title="Marcar todas como lidas"><CheckCheck size={16}/><span className="text-xs">Ler todas</span></Button></div>
   <div className="flex gap-2 px-4 py-3" role="group" aria-label="Filtrar notificações"><Button variant={onlyUnread?"outline":"default"} size="sm" onClick={()=>setOnlyUnread(false)} aria-pressed={!onlyUnread}>Todas</Button><Button variant={onlyUnread?"default":"outline"} size="sm" onClick={()=>setOnlyUnread(true)} aria-pressed={onlyUnread}>Por ler</Button></div>
   <div className="max-h-[min(55dvh,25rem)] overflow-y-auto px-2 pb-2">{visible.length===0?<div className="p-6 text-center text-sm text-muted-foreground">Não existem notificações por ler.</div>:visible.map(n=>{const Icon=n.icon;const isRead=read.includes(n.id);return <button key={n.id} type="button" onClick={()=>mark(n.id)} className={"mb-1 flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring "+(isRead?"":"bg-slate-50")}><span className={"grid size-10 shrink-0 place-items-center rounded-xl "+n.tone}><Icon size={19}/></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{n.title}</span><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{n.body}</span><span className="mt-2 block text-[11px] text-muted-foreground">{n.label}</span></span>{!isRead&&<span className="mt-2 size-2 shrink-0 rounded-full bg-emerald-600" aria-label="Por ler"/>}</button>;})}</div>
   <div className="border-t bg-muted/30 p-3 text-xs text-muted-foreground">Avisos fictícios. Não há monitorização de pessoas, notificações automáticas ou alterações de situação.</div>
  </PopoverContent>
 </Popover>;
}
