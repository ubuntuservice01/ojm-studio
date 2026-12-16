import { useState } from "react";
import { CalendarDays, ClipboardList, ChevronRight, Wifi, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { pt } from "date-fns/locale";
import { activityExamples, nextStages, stages, transitionProcess, type ProcessExample, type ProcessStage } from "./phase-two-demo";
import { dateTime, type LogDemoEvent } from "./demo-audit";

export function ProcessDemo({items,onChange,onLog}:{items:ProcessExample[];onChange:(items:ProcessExample[])=>void;onLog:LogDemoEvent}){
 const [filter,setFilter]=useState<ProcessStage|"Todos">("Todos");
 const [id,setId]=useState("EX-P01");
 const visible=items.filter(p=>filter==="Todos"||p.stage===filter);
 const current=visible.find(p=>p.id===id)??visible[0];
 function act(next:ProcessStage){if(!current)return;const updated=transitionProcess(current,next,dateTime());if(updated===current)return;onChange(items.map(p=>p.id===current.id?updated:p));onLog("Transição de processo fictício: "+next,"Processos de demonstração","Concluído");}
 return <section className="space-y-4 rounded-xl border bg-white p-4 shadow-sm sm:p-5">
 <div><h2 className="flex items-center gap-2 font-semibold"><ClipboardList size={19}/> Tramitação de processos — demonstração</h2><p className="text-sm text-muted-foreground">Exemplos fixos de pedidos de material e documentos. Não recolhe dados pessoais nem cria processos reais.</p></div>
 <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">{stages.map(stage=><button key={stage} type="button" aria-pressed={filter===stage} onClick={()=>setFilter(v=>v===stage?"Todos":stage)} className={"rounded-lg border p-3 text-left transition hover:bg-muted/40 "+(filter===stage?"border-emerald-500 bg-emerald-50":"bg-background")}><span className="block text-xs text-muted-foreground">{stage}</span><span className="mt-1 block text-xl font-semibold">{items.filter(p=>p.stage===stage).length}</span></button>)}</div>
 <div className="flex items-center justify-between gap-2"><span className="text-sm text-muted-foreground">{visible.length} exemplos · {filter}</span><Button size="sm" variant="ghost" onClick={()=>setFilter("Todos")}>Ver todos</Button></div>
 <div className="grid gap-4 lg:grid-cols-2"><div className="space-y-2">{visible.map(p=><button key={p.id} type="button" onClick={()=>setId(p.id)} aria-pressed={current?.id===p.id} className={"flex w-full items-center justify-between gap-2 rounded-lg border p-3 text-left "+(current?.id===p.id?"border-emerald-500 bg-emerald-50/50":"hover:bg-muted/40")}><span><span className="block text-sm font-medium">{p.title}</span><span className="text-xs text-muted-foreground">{p.id} · {p.stage}</span></span><ChevronRight size={16}/></button>)}{!visible.length&&<p className="p-3 text-sm text-muted-foreground">Nenhum exemplo nesta situação.</p>}</div>
 {current&&<div className="space-y-3 rounded-lg border p-4"><h3 className="font-semibold">{current.title}</h3><p className="text-sm">Situação: <strong>{current.stage}</strong></p><div className="flex flex-wrap gap-2">{nextStages[current.stage].map(s=><Button key={s} variant={s==="Rejeitado"?"outline":"default"} size="sm" onClick={()=>act(s)}>{s}</Button>)}</div>{!nextStages[current.stage].length&&<p className="text-xs text-muted-foreground">Fluxo terminado.</p>}<div className="border-t pt-3"><h4 className="text-sm font-medium">Histórico de transições</h4>{current.history.length===0?<p className="mt-2 text-xs text-muted-foreground">Sem transições nesta sessão.</p>:<ol className="mt-2 space-y-2">{current.history.map((event,i)=><li key={i} className="border-l-2 border-emerald-200 pl-3 text-xs"><strong>{event.stage}</strong><p className="text-muted-foreground">{event.author} · {event.date}</p></li>)}</ol>}</div></div>}</div>
 </section>;
}
export function ActivityDemo(){
 const [selected,setSelected]=useState<Date|undefined>(new Date(2026,11,18));
 const day=selected?.getFullYear()===2026&&selected.getMonth()===11?selected.getDate():null;
 const matches=activityExamples.filter(a=>a.day===day);
 return <section className="rounded-xl border bg-white p-4 shadow-sm sm:p-5"><h2 className="flex items-center gap-2 font-semibold"><CalendarDays size={19}/> Calendário de demonstração</h2><p className="mt-1 text-sm text-muted-foreground">Datas e totais de exemplo. Sem listas de participantes ou leitura de QR.</p><div className="mt-4 grid gap-4 lg:grid-cols-[auto_1fr]"><Calendar mode="single" selected={selected} onSelect={setSelected} defaultMonth={new Date(2026,11,1)} locale={pt} modifiers={{example:activityExamples.map(a=>new Date(2026,11,a.day))}} modifiersClassNames={{example:"bg-emerald-50 text-emerald-800 rounded-md font-semibold"}} className="rounded-lg border"/><div className="space-y-3"><h3 className="font-medium">{selected?selected.toLocaleDateString("pt-MZ"):"Seleccione uma data"}</h3>{matches.length?matches.map(a=><div key={a.id} className="rounded-lg border p-4"><p className="font-medium">{a.title}</p><p className="mt-1 text-sm text-muted-foreground">{a.status}</p>{a.total!==null&&<p className="mt-2 text-sm">Total ilustrativo: {a.total}</p>}</div>):<p className="rounded-lg border p-4 text-sm text-muted-foreground">Sem actividades de exemplo nesta data.</p>}<Button variant="outline" size="sm" onClick={()=>setSelected(new Date(2026,11,18))}>Seleccionar data de exemplo</Button></div></div></section>;
}
export function OfflinePreview(){
 const [offline,setOffline]=useState(false);
 const [pending,setPending]=useState(false);
 const Icon=offline?WifiOff:Wifi;
 return <section className="rounded-xl border bg-white p-4 shadow-sm"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="flex items-center gap-2 font-semibold"><Icon size={18}/> Simulação de conectividade</h2><p className="text-xs text-muted-foreground">Teste visual de fila de operações. Não armazena nem sincroniza dados reais.</p></div><Button variant="outline" onClick={()=>setOffline(v=>!v)}>{offline?"Simular ligação restaurada":"Simular perda de ligação"}</Button></div><p className="mt-3 text-sm">{offline?"Sem ligação (simulação)":"Com ligação (simulação)"} · {pending?"1 operação de exemplo pendente":"Sem operações pendentes"}</p><div className="mt-3 flex flex-wrap gap-2"><Button size="sm" disabled={!offline||pending} onClick={()=>setPending(true)}>Adicionar operação de exemplo</Button><Button variant="outline" size="sm" disabled={offline||!pending} onClick={()=>setPending(false)}>Simular sincronização</Button></div></section>;
}
