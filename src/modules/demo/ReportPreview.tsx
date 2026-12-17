import { useState } from "react";
import { History, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DemoEvent, LogDemoEvent } from "./demo-audit";
import { InstitutionalSamples } from "./InstitutionalSamples";
import { reportFields, projectReport, type ReportField } from "./report-projection";
export function ReportPreview({onLog}:{onLog:LogDemoEvent}){
 const [fields,setFields]=useState<ReportField[]>(["indicador","total"]);
 const [landscape,setLandscape]=useState(false);
 const data=projectReport(fields);
 return <section className="space-y-4 rounded-lg border bg-background p-4">
 <div><h2 className="flex items-center gap-2 font-semibold"><SlidersHorizontal size={18}/> Centro de exportação personalizada</h2><p className="text-xs text-muted-foreground">Indicadores agregados fixos, sem nomes, contactos ou dados de pessoas.</p></div>
 <div className="flex flex-wrap gap-3">{reportFields.map(f=><label className="flex items-center gap-2 text-sm" key={f.key}><input type="checkbox" checked={fields.includes(f.key)} onChange={e=>setFields(prev=>e.target.checked?[...prev,f.key]:prev.filter(k=>k!==f.key))}/>{f.label}</label>)}<Button variant="ghost" size="sm" onClick={()=>setFields(reportFields.map(f=>f.key))}>Seleccionar todos</Button><Button variant="ghost" size="sm" onClick={()=>setFields([])}>Limpar</Button></div>
 <label className="flex items-center gap-2 text-sm">Orientação<select className="rounded border bg-background p-2" value={landscape?"horizontal":"vertical"} onChange={e=>setLandscape(e.target.value==="horizontal")}><option value="vertical">Vertical</option><option value="horizontal">Horizontal</option></select></label>
 {data.columns.length===0?<p className="text-sm text-muted-foreground">Seleccione pelo menos uma coluna.</p>:<><div className="overflow-x-auto rounded-md border p-3"><p className="font-semibold">Tabela 1</p><p className="mb-3 text-sm italic">Indicadores agregados de exemplo</p><table className="w-full border-collapse border border-slate-400 text-left text-sm"><thead className="bg-muted"><tr>{data.columns.map(c=><th key={c} scope="col" className="border border-slate-300 p-2 font-semibold">{c}</th>)}</tr></thead><tbody>{data.rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j} className={"border border-slate-300 p-2 "+(typeof v==="number"?"text-right tabular-nums":"")}>{v}</td>)}</tr>)}</tbody></table><p className="mt-2 text-xs text-muted-foreground">Nota. Dados inteiramente fictícios.</p></div><InstitutionalSamples kind="relatorio" options={{fields,landscape}} onLog={onLog}/></>}
 </section>;
}
export function LocalAudit({events}:{events:DemoEvent[]}){
 return <section className="rounded-lg border bg-background p-4"><h2 className="flex items-center gap-2 font-semibold"><History size={18}/> Histórico de acções da demonstração</h2><p className="mt-1 text-xs text-muted-foreground">Histórico local, não auditável em produção; autor fictício, sem registos pessoais. Uma impressão solicitada não confirma impressão física.</p>{events.length===0?<p className="mt-4 text-sm text-muted-foreground">Ainda não existem operações nesta sessão.</p>:<div className="mt-3 overflow-x-auto"><table className="w-full min-w-[580px] text-left text-sm"><thead className="border-y bg-muted/40"><tr>{["Referência","Autor","Acção","Área","Data e hora","Resultado"].map(v=><th className="p-2" key={v}>{v}</th>)}</tr></thead><tbody>{[...events].reverse().map(e=><tr className="border-b" key={e.id}>{[e.id,e.author,e.action,e.area,e.date,e.result].map((v,i)=><td className="p-2" key={i}>{v}</td>)}</tr>)}</tbody></table></div>}</section>;
}
