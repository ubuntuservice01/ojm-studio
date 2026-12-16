import {useState} from "react";
import {ArrowDownLeft,ArrowUpRight,Wallet,FileText,FolderOpen,ShieldCheck,MessageSquare} from "lucide-react";
import {Button} from "@/components/ui/button";
import {InstitutionalSamples} from "./InstitutionalSamples";
import {financeExamples,financeSummary,archiveExamples} from "./phase-three-demo";
import type {LogDemoEvent} from "./demo-audit";
import type {Section} from "./demo-data";
const money=(n:number)=>new Intl.NumberFormat("pt-MZ",{minimumFractionDigits:2,maximumFractionDigits:2}).format(n)+" MT";
export function FinanceDemo({onLog}:{onLog:LogDemoEvent}){
 const [period,setPeriod]=useState("Todos");
 const rows=financeExamples.filter(r=>period==="Todos"||r.period===period);
 const total=financeSummary(rows);
 return <section className="space-y-4 rounded-xl border bg-white p-4 shadow-sm sm:p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold">Resumo financeiro de demonstração</h2><p className="text-xs text-muted-foreground">Montantes fixos ilustrativos; não são quotas, cobranças ou pagamentos de pessoas.</p></div><select className="rounded-lg border bg-white px-3 py-2 text-sm" aria-label="Período financeiro" value={period} onChange={e=>setPeriod(e.target.value)}><option>Todos</option>{financeExamples.map(r=><option key={r.period}>{r.period}</option>)}</select></div>
 <div className="grid gap-3 sm:grid-cols-3">{[{label:"Entradas",value:total.income,icon:ArrowDownLeft,tone:"text-emerald-700 bg-emerald-50"},{label:"Saídas",value:total.expense,icon:ArrowUpRight,tone:"text-red-700 bg-red-50"},{label:"Saldo",value:total.balance,icon:Wallet,tone:"text-slate-700 bg-slate-100"}].map(({label,value,icon:Icon,tone})=><div className="rounded-xl border p-4 shadow-sm" key={label}><span className={"inline-flex rounded-lg p-2 "+tone}><Icon size={18}/></span><p className="mt-3 text-xs text-muted-foreground">{label}</p><p className="mt-1 text-xl font-semibold tabular-nums">{money(value)}</p></div>)}</div>
 <div className="overflow-x-auto"><table className="w-full min-w-[440px] text-left text-sm"><thead className="border-y bg-muted/30"><tr>{["Período","Entradas","Saídas","Saldo"].map(v=><th key={v} className="p-3">{v}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r.period} className="border-b"><td className="p-3">{r.period}</td><td className="p-3">{money(r.income)}</td><td className="p-3">{money(r.expense)}</td><td className="p-3">{money(r.income-r.expense)}</td></tr>)}</tbody></table></div>
 <InstitutionalSamples kind="recibo" onLog={onLog}/><InstitutionalSamples kind="financeiro" onLog={onLog}/><p className="text-xs text-muted-foreground">Os documentos usam exemplos fixos independentes do filtro. Não há cobrança nem emissão fiscal.</p></section>;
}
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
