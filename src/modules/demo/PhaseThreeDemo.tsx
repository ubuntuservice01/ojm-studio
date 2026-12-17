import {useState} from "react";
import {ArrowDownLeft,ArrowUpRight,Wallet,FileText,FolderOpen,ShieldCheck,MessageSquare} from "lucide-react";
import {Button} from "@/components/ui/button";
import {InstitutionalSamples} from "./InstitutionalSamples";
import {financeExamples,financeSummary,archiveExamples} from "./phase-three-demo";
import type {LogDemoEvent} from "./demo-audit";
import type {Section} from "./demo-data";
const money=(n:number)=>new Intl.NumberFormat("pt-MZ",{minimumFractionDigits:2,maximumFractionDigits:2}).format(n)+" MT";
export { FinanceOverviewDemo as FinanceDemo } from "./FinanceOverviewDemo";
export function ArchiveDemo({onLog}:{onLog:LogDemoEvent}){
 const [filter,setFilter]=useState("Todos");
 const [id,setId]=useState("EX-D01");
 const visible=archiveExamples.filter(d=>filter==="Todos"||d.category===filter);
 const current=visible.find(d=>d.id===id)??visible[0];
 return <section className="space-y-4 rounded-xl border bg-white p-4 shadow-sm sm:p-5"><div><h2 className="flex items-center gap-2 font-semibold"><FolderOpen size={19}/> Biblioteca de modelos</h2><p className="text-xs text-muted-foreground">Arquivo ilustrativo, sem documentos privados nem carregamentos.</p></div><div className="flex flex-wrap gap-2">{["Todos","Acta","Ofício","Relatório"].map(f=><Button key={f} variant={f===filter?"default":"outline"} size="sm" aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f}</Button>)}</div><div className="grid gap-3 lg:grid-cols-3">{visible.map(d=><button type="button" key={d.id} aria-pressed={current?.id===d.id} onClick={()=>setId(d.id)} className={"rounded-xl border p-4 text-left hover:bg-muted/30 "+(current?.id===d.id?"border-emerald-500 bg-emerald-50/50":"")}><FileText size={21} className="mb-3 text-emerald-700"/><p className="text-sm font-medium">{d.title}</p><p className="mt-1 text-xs text-muted-foreground">{d.category} · {d.date}</p></button>)}</div>{current&&<><p className="text-sm font-medium">{current.id} · {current.title}</p><InstitutionalSamples kind={current.kind} onLog={onLog}/></>}</section>;
}
export function CommunicationPreview(){
 return <section className="rounded-xl border bg-white p-5 shadow-sm"><h2 className="flex items-center gap-2 font-semibold"><MessageSquare size={18}/> Comunicação</h2><p className="mt-2 text-sm text-muted-foreground">Área de demonstração reservada. SMS e WhatsApp não estão ligados; não existem destinatários, listas, campanhas nem envio de mensagens.</p><div className="mt-4 flex items-center gap-2 rounded-lg border bg-muted/30 p-3 text-sm"><ShieldCheck size={18}/> Sem integração externa activa.</div></section>;
}
export function PhaseThreeOverview({onNavigate}:{onNavigate:(s:Section)=>void}){
 const total=financeSummary(financeExamples);
 return <section className="rounded-xl border bg-white p-4 shadow-sm"><h2 className="font-semibold">Resumo de recursos — demonstração</h2><p className="mb-3 text-xs text-muted-foreground">Totais ilustrativos, independentes dos filtros do painel principal.</p><div className="grid gap-3 sm:grid-cols-2"><button onClick={()=>onNavigate("quotas")} className="rounded-xl border p-4 text-left hover:bg-muted/30"><Wallet size={19} className="text-emerald-700"/><p className="mt-2 text-xs text-muted-foreground">Saldo financeiro de exemplo</p><p className="text-xl font-semibold">{money(total.balance)}</p></button><button onClick={()=>onNavigate("documentos")} className="rounded-xl border p-4 text-left hover:bg-muted/30"><FolderOpen size={19} className="text-emerald-700"/><p className="mt-2 text-xs text-muted-foreground">Modelos documentais</p><p className="text-xl font-semibold">{archiveExamples.length}</p></button></div></section>;
}
