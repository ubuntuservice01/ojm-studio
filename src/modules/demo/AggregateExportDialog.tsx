import {useState} from "react";
import {Download} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Dialog,DialogContent,DialogTitle,DialogDescription,DialogTrigger} from "@/components/ui/dialog";
import {InstitutionalSamples} from "./InstitutionalSamples";
import {aggregateFields,exampleScopes,exampleEducation,initialAggregate,projectAggregate,type ExampleScope,type ExampleEducation,type AggregateOptions} from "./aggregate-demo";
import type {LogDemoEvent} from "./demo-audit";
export function AggregateExportDialog({onLog}:{onLog:LogDemoEvent}){
 const [options,setOptions]=useState<AggregateOptions>(initialAggregate);
 const [landscape,setLandscape]=useState(true);
 const data=projectAggregate(options);
 const selectStyle="w-full rounded-md border bg-background p-2 text-sm";
 return <Dialog>
 <DialogTrigger asChild><Button><Download size={16}/> Exportar dados</Button></DialogTrigger>
 <DialogContent className="max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-xl">
 <DialogTitle>Exportação personalizada</DialogTitle>
 <DialogDescription>Relatório colectivo de demonstração. Números inventados, sem ligação a registos de pessoas ou unidades reais. Não exporta listas nominais.</DialogDescription>
 <div className="grid gap-3 sm:grid-cols-2">
 <label className="space-y-1 text-sm font-medium">Âmbito territorial<select className={selectStyle} value={options.scope} onChange={e=>setOptions(o=>({...o,scope:e.target.value as ExampleScope,unit:"Todas"}))}>{exampleScopes.map(s=><option key={s}>{s}</option>)}</select></label>
 <label className="space-y-1 text-sm font-medium">Unidade de exemplo<select className={selectStyle} value={options.unit} onChange={e=>setOptions(o=>({...o,unit:e.target.value as AggregateOptions["unit"]}))}><option value="Todas">Todas as unidades fictícias</option><option value="A">{options.scope} A (fictícia)</option><option value="B">{options.scope} B (fictícia)</option></select></label>
 <label className="space-y-1 text-sm font-medium">Habilitações literárias<select className={selectStyle} value={options.education} onChange={e=>setOptions(o=>({...o,education:e.target.value as ExampleEducation}))}>{exampleEducation.map(s=><option key={s}>{s}</option>)}</select></label>
 <label className="space-y-1 text-sm font-medium">Orientação<select className={selectStyle} value={landscape?"horizontal":"vertical"} onChange={e=>setLandscape(e.target.value==="horizontal")}><option value="horizontal">A4 horizontal</option><option value="vertical">A4 vertical</option></select></label>
 </div>
 <fieldset className="space-y-2 rounded-lg border p-3"><legend className="px-1 text-sm font-semibold">Conteúdos a incluir</legend><div className="flex flex-wrap gap-1"><Button size="sm" variant="ghost" onClick={()=>setOptions(o=>({...o,fields:aggregateFields.map(f=>f.key)}))}>Seleccionar todos</Button><Button size="sm" variant="ghost" onClick={()=>setOptions(o=>({...o,fields:[]}))}>Limpar</Button></div><div className="grid gap-2 sm:grid-cols-2">{aggregateFields.map(f=><label key={f.key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={options.fields.includes(f.key)} onChange={e=>setOptions(o=>({...o,fields:e.target.checked?[...o.fields,f.key]:o.fields.filter(k=>k!==f.key)}))}/>{f.label}</label>)}</div></fieldset>
 {data.columns.length===0?<p role="status" className="text-sm text-muted-foreground">Seleccione pelo menos um conteúdo.</p>:<>
 <div className="space-y-2"><h3 className="text-sm font-semibold">Pré-visualização — {data.subtitle}</h3><div className="overflow-x-auto"><table className="w-full border-collapse border text-sm"><thead className="bg-muted"><tr>{data.columns.map(v=><th key={v} scope="col" className="border p-2 text-left">{v}</th>)}</tr></thead><tbody>{data.rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j} className={"border p-2 "+(typeof v==="number"?"text-right tabular-nums":"")}>{v}</td>)}</tr>)}</tbody></table></div><p className="text-xs text-muted-foreground">{data.note}</p></div>
 <InstitutionalSamples kind="relatorio" options={{aggregateDemo:options,landscape}} onLog={onLog}/>
 </>}
 </DialogContent></Dialog>;
}
