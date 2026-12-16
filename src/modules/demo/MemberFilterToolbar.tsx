import { useState } from "react";
import { Search, SlidersHorizontal, X, Check, ChevronDown, Columns3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { educationOptions,skillOptions,ageRanges,type FacetFilters } from "./sample-filters";
type Option={value:string;label:string};
type Props={query:string;onQuery:(s:string)=>void;filters:FacetFilters;onFilters:(f:FacetFilters)=>void;areas:Option[];columns:string[];onColumns:(c:string[])=>void;total:number;matched:number;onReset:()=>void};
const options=(v:string[]):Option[]=>v.map(x=>({label:x,value:x}));
export function MemberFilterToolbar({query,onQuery,filters,onFilters,areas,columns,onColumns,total,matched,onReset}:Props){
 const [opened,setOpened]=useState<string|null>(null);
 const [expanded,setExpanded]=useState(true);
 const facets:{key:keyof FacetFilters;label:string;options:Option[]}[]=[
 {key:"education",label:"Habilitações literárias",options:options(educationOptions)},
 {key:"skills",label:"Competências",options:options(skillOptions)},
 {key:"ages",label:"Idade",options:ageRanges},
 {key:"gender",label:"Sexo",options:options(["Mulher","Homem"])},
 {key:"status",label:"Situação",options:options(["Activo","Inactivo","Transferido","Falecido"])},
 {key:"area",label:"Área geográfica",options:areas}
 ];
 const toggle=(key:keyof FacetFilters,value:string)=>onFilters({...filters,[key]:filters[key].includes(value)?filters[key].filter(v=>v!==value):[...filters[key],value]});
 const count=Object.values(filters).reduce((s,v)=>s+v.length,0);
 return <div className="space-y-3 border-b p-4">
  <div className="flex flex-wrap items-center gap-2">
   <div className="relative min-w-[180px] flex-1 sm:max-w-sm"><Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/><Input value={query} onChange={e=>onQuery(e.target.value)} placeholder="Pesquisar registos de teste..." aria-label="Pesquisar registos de teste" className="pl-9 pr-9"/>{query&&<button type="button" aria-label="Limpar pesquisa" onClick={()=>onQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2"><X size={14}/></button>}</div>
   <Button variant="outline" size="sm" aria-expanded={expanded} onClick={()=>{setExpanded(v=>!v);setOpened(null);}}><SlidersHorizontal size={15}/> Filtros {count>0&&<span className="rounded bg-muted px-1.5">{count}</span>}</Button>
   <div className="relative ml-auto"><Button variant="outline" size="sm" onClick={()=>setOpened(v=>v==="columns"?null:"columns")} aria-expanded={opened==="columns"}><Columns3 size={15}/> Colunas</Button>
    {opened==="columns"&&<div className="absolute right-0 z-30 mt-2 w-48 rounded-md border bg-popover p-2 text-popover-foreground shadow-lg">{["Sexo","Idade","Habilitações literárias","Competências","Área geográfica","Situação"].map(c=><label key={c} className="flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-sm hover:bg-muted"><input type="checkbox" checked={columns.includes(c)} onChange={()=>onColumns(columns.includes(c)?columns.filter(x=>x!==c):[...columns,c])}/>{c}</label>)}<Button size="sm" variant="ghost" onClick={()=>setOpened(null)} className="w-full">Fechar</Button></div>}
   </div>
  </div>
  {expanded&&<div className="flex flex-wrap gap-2">{facets.map(f=><div key={f.key} className="relative">
   <Button variant="outline" size="sm" className="border-dashed" aria-expanded={opened===f.key} onClick={()=>setOpened(v=>v===f.key?null:f.key)}>{f.label}{filters[f.key].length>0&&<span className="rounded bg-muted px-1.5">{filters[f.key].length}</span>}<ChevronDown size={13}/></Button>
   {opened===f.key&&<div className="absolute left-0 z-20 mt-2 max-h-64 w-60 overflow-y-auto rounded-md border bg-popover p-2 text-popover-foreground shadow-lg">
    {f.options.map(o=><button type="button" key={o.value} aria-pressed={filters[f.key].includes(o.value)} onClick={()=>toggle(f.key,o.value)} className="flex w-full items-center gap-2 rounded px-2 py-2 text-left text-sm hover:bg-muted"><span className="grid size-4 shrink-0 place-items-center rounded border">{filters[f.key].includes(o.value)&&<Check size={12}/>}</span>{o.label}</button>)}
    <Button variant="ghost" size="sm" className="w-full" onClick={()=>setOpened(null)}>Concluir</Button>
   </div>}
  </div>)}</div>}
  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground"><span role="status">{matched} de {total} registos fictícios</span>{(query||count>0)&&<Button variant="ghost" size="sm" onClick={()=>{onReset();setOpened(null);}}><X size={14}/> Limpar filtros</Button>}</div>
  <p className="text-xs text-muted-foreground">Filtros de interface para dados inventados. Não introduza dados reais.</p>
 </div>;
}
