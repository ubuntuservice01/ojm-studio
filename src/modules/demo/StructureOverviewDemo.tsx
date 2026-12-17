import {useState,useRef} from "react";
import {Map,MapPin,Network,Boxes,LayoutGrid,List,GitBranch,ChevronDown,ChevronRight,Search,Printer,ArrowLeft} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {districtLabels,type DistrictLevel} from "./district-scope";
import type {DemoUnit} from "./demo-data";
import {structureExamples,structureCounts,findStructureExamples,exampleChildren,exampleParent,examplePath} from "./structure-overview-demo";

const icons={Zona:Map,Localidade:MapPin,Círculo:Network,Célula:Boxes};
const views=["Cartões","Tabela","Árvore","Organograma"] as const;
const viewIcons={Cartões:LayoutGrid,Tabela:List,Árvore:GitBranch,Organograma:Network};
function TreeNode({unit,expanded,toggle}:{unit:DemoUnit;expanded:string[];toggle:(id:string)=>void}){
 const children=exampleChildren(unit.id),open=expanded.includes(unit.id);
 return <li className="my-1"><div className="flex items-center gap-2 rounded-lg border bg-background p-2.5 text-sm">{children.length>0?<button type="button" aria-label={(open?"Recolher ":"Expandir ")+unit.name} aria-expanded={open} onClick={()=>toggle(unit.id)} className="grid size-7 shrink-0 place-items-center rounded-md hover:bg-muted focus-visible:ring-2 focus-visible:ring-red-700">{open?<ChevronDown size={16}/>:<ChevronRight size={16}/>}</button>:<span className="size-7 shrink-0"/>}<Network size={17} className="shrink-0 text-red-800"/><span className="min-w-0 flex-1 break-words font-medium">{unit.name}</span><span className="text-xs text-muted-foreground">{unit.level}</span></div>{open&&children.length>0&&<ul className="ml-3 border-l border-slate-200 pl-3 sm:ml-5 sm:pl-4">{children.map(child=><TreeNode key={child.id} unit={child} expanded={expanded} toggle={toggle}/>)}</ul>}</li>;
}
const positions:Record<string,[number,number]>={"PRO-01":[450,35],"DIS-01":[450,120],"ZON-01":[270,205],"ZON-02":[720,205],"LOC-01":[270,290],"LOC-02":[720,290],"CIR-01":[130,375],"CIR-02":[410,375],"CIR-03":[720,375],"CEL-01":[130,460],"CEL-02":[410,460],"CEL-03":[720,460]};
function Diagram({svgRef}:{svgRef:React.RefObject<SVGSVGElement|null>}){
 return <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 530" role="img" aria-label="Organograma de seis níveis, exclusivamente fictício" className="block h-auto w-full min-w-[640px]">
 <g fill="none" stroke="#94a3b8" strokeWidth="2">{structureExamples.map(u=>{const pos=positions[u.id],parent=u.parentId?positions[u.parentId]:null;if(!pos||!parent)return null;const [x,y]=pos,[px,py]=parent;return <path key={u.id} d={`M ${px} ${py+52} V ${(py+52+y)/2} H ${x} V ${y}`}/>;})}</g>
 {structureExamples.map(u=>{const pos=positions[u.id];if(!pos)return null;const [x,y]=pos,root=u.level==="Província"||u.level==="Distrito";return <g key={u.id}><rect x={x-112} y={y} width="224" height="52" rx="10" fill={root?"#991b1b":"#fff"} stroke={root?"#991b1b":"#cbd5e1"}/><text x={x} y={y+19} textAnchor="middle" fontSize="11" fill={root?"#fff":"#64748b"}>{u.level.toUpperCase()}</text><text x={x} y={y+37} textAnchor="middle" fontSize="13" fontWeight="600" fill={root?"#fff":"#1e293b"}>{u.name}</text></g>;})}
 </svg>;
}
export function StructureOverviewDemo({initialLevel}:{initialLevel:DistrictLevel|null}){
 const [level,setLevel]=useState<DistrictLevel>(initialLevel??"Zona");
 const [view,setView]=useState<typeof views[number]>("Cartões");
 const [query,setQuery]=useState("");
 const [selected,setSelected]=useState<string|null>(null);
 const [expanded,setExpanded]=useState<string[]>(["PRO-01","DIS-01"]);
 const [notice,setNotice]=useState("");
 const svg=useRef<SVGSVGElement>(null);
 const current=structureExamples.find(u=>u.id===selected);
 const visible=current?exampleChildren(current.id):findStructureExamples(query.trim()?null:level,query);
 const toggle=(id:string)=>setExpanded(prev=>prev.includes(id)?prev.filter(v=>v!==id):[...prev,id]);
 const choose=(l:DistrictLevel)=>{setLevel(l);setView("Cartões");setSelected(null);setQuery("");};
 function printDiagram(){if(!svg.current)return;const w=window.open("","_blank");if(!w){setNotice("Autorize a abertura de janelas para imprimir.");return;}w.opener=null;w.document.open();w.document.write('<!DOCTYPE html><html lang="pt-MZ"><head><meta charset="utf-8"><title>Organograma ilustrativo</title><style>@page{size:A4 landscape;margin:15mm}body{font-family:Arial,sans-serif;color:#111;text-align:center}svg{width:100%;max-height:150mm}footer{font-size:10px;margin-top:10px}@media print{*{print-color-adjust:exact;-webkit-print-color-adjust:exact}}</style></head><body><h2>Organograma de demonstração</h2><p>SEM VALIDADE OFICIAL — Unidades inteiramente fictícias</p>'+svg.current.outerHTML+'<footer>Ubuntu Service, Limitada · Modelo ilustrativo</footer></body></html>');w.document.close();w.focus();w.print();}
 return <div className="space-y-4">
  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{structureCounts().map(({level:l,total})=>{const Icon=icons[l];const active=l===level&&view==="Cartões"&&!query&&!selected;return <button type="button" key={l} aria-pressed={active} onClick={()=>choose(l)} className={"min-w-0 rounded-xl border p-4 text-left shadow-sm focus-visible:ring-2 focus-visible:ring-red-500 "+(active?"border-red-800 bg-red-800 text-white":"bg-white hover:border-red-300")}><span className={"mb-2 grid size-10 place-items-center rounded-xl "+(active?"bg-white/20 text-white":"bg-red-50 text-red-800")}><Icon size={20}/></span><p className={"text-sm font-medium "+(active?"text-white":"text-muted-foreground")}>{districtLabels[l]}</p><p className="mt-1 text-2xl font-semibold">{total}</p></button>;})}</div>
  <section className="overflow-hidden rounded-xl border bg-white shadow-sm">
   <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4"><div className="flex flex-wrap gap-2" role="group" aria-label="Vistas da estrutura">{views.map(v=>{const Icon=viewIcons[v];return <Button key={v} size="sm" variant={view===v?"default":"outline"} aria-pressed={view===v} className={view===v?"bg-red-800 text-white hover:bg-red-900":""} onClick={()=>{setView(v);setSelected(null);setQuery("");}}><Icon size={16}/> {v}</Button>;})}</div>{(view==="Cartões"||view==="Tabela")&&<div className="relative w-full sm:w-64"><Search size={16} className="absolute left-3 top-3 text-slate-400"/><Input className="pl-9" aria-label="Pesquisar unidades fictícias" placeholder="Pesquisar unidade de exemplo..." value={query} onChange={e=>{setQuery(e.target.value);setSelected(null);}}/></div>}</div>
   <div className="space-y-4 p-4 sm:p-5">
    <p className="text-xs text-muted-foreground">Hierarquia ilustrativa. Não apresenta pessoas nem registos reais.</p>
    {(view==="Cartões"||view==="Tabela")&&<>
     <div className="flex flex-wrap items-center gap-2 text-sm"><Button size="sm" variant="ghost" onClick={()=>{setSelected(null);setQuery("");}}>Distrito fictício</Button>{current&&examplePath(current.id).slice(2).map(u=><span key={u.id} className="flex items-center gap-1"><ChevronRight size={14}/><button className="hover:underline" onClick={()=>setSelected(u.id)}>{u.name}</button></span>)}</div>
     <div className="flex items-center justify-between gap-2"><h2 className="font-semibold">{current?current.name:query?"Resultados da pesquisa":districtLabels[level]}</h2><span className="text-xs text-muted-foreground">{visible.length} unidades de exemplo</span></div>
     {current&&<Button variant="outline" size="sm" onClick={()=>setSelected(exampleParent(current)?.level==="Distrito"?null:current.parentId)}><ArrowLeft size={15}/> Voltar</Button>}
     {view==="Cartões"?<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{visible.map(u=>{const Icon=icons[u.level as DistrictLevel]??Network;return <button type="button" key={u.id} className="flex items-center gap-3 rounded-xl border p-4 text-left hover:border-red-300 hover:bg-red-50/30 focus-visible:ring-2 focus-visible:ring-red-700" onClick={()=>{setSelected(u.id);setQuery("");}}><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-red-50 text-red-800"><Icon size={19}/></span><span className="min-w-0 flex-1"><span className="block font-medium">{u.name}</span><span className="block text-xs text-muted-foreground">{u.level} · {exampleChildren(u.id).length} subunidades</span></span><ChevronRight size={16}/></button>;})}</div>:<div className="overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm"><thead className="bg-slate-50"><tr>{["Unidade","Nível","Unidade superior","Subunidades"].map(v=><th key={v} scope="col" className="p-3 font-medium">{v}</th>)}</tr></thead><tbody>{visible.map(u=><tr key={u.id} className="border-t"><td className="p-3 font-medium">{u.name}</td><td className="p-3">{u.level}</td><td className="p-3">{exampleParent(u)?.name??"—"}</td><td className="p-3">{exampleChildren(u.id).length}</td></tr>)}</tbody></table></div>}
     {!visible.length&&<p className="rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground">{current?"Último nível da estrutura fictícia.":"Nenhuma unidade de exemplo encontrada."}</p>}
    </>}
    {view==="Árvore"&&<><div className="flex flex-wrap gap-2"><Button size="sm" variant="outline" onClick={()=>setExpanded(structureExamples.map(u=>u.id))}>Expandir tudo</Button><Button size="sm" variant="outline" onClick={()=>setExpanded([])}>Recolher tudo</Button></div><ul>{exampleChildren(null).map(u=><TreeNode key={u.id} unit={u} expanded={expanded} toggle={toggle}/>)}</ul></>}
    {view==="Organograma"&&<><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">Organograma ilustrativo</h2><Button size="sm" variant="outline" onClick={printDiagram}><Printer size={16}/> Imprimir / PDF</Button></div><div className="overflow-x-auto rounded-xl border bg-slate-50 p-2"><Diagram svgRef={svg}/></div>{notice&&<p role="status" className="text-sm">{notice}</p>}</>}
   </div>
  </section>
 </div>;
}
