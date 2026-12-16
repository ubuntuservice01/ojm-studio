import { useState } from "react";
import { ArrowLeft, ChevronRight, Network, Users, Pencil, Trash2, Plus, ArrowUpDown, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type DemoRow, type DemoUnit } from "./demo-data";
import { districtLevels, districtLabels, membersInScope, unitPath, belongsTo, type DistrictLevel } from "./district-scope";

import { MemberFilterToolbar } from "./MemberFilterToolbar";
import { emptyFilters, matchSample, normalize, sampleProfiles, type FacetFilters } from "./sample-filters";

type Props={units:DemoUnit[];members:DemoRow[];onChange:(rows:DemoRow[])=>void;districtId:string;initialLevel:DistrictLevel|null;allMembers?:boolean};
const states=["Activo","Inactivo","Transferido","Falecido"];
export function DistrictBrowser({units,members,onChange,districtId,initialLevel,allMembers=false}:Props) {
  const [level,setLevel]=useState<DistrictLevel|null>(initialLevel);
  const [unitId,setUnitId]=useState<string|null>(null);
  const [query,setQuery]=useState("");
  const [filters,setFilters]=useState<FacetFilters>(emptyFilters);
  const [columns,setColumns]=useState(["Sexo","Idade","Habilitações literárias","Competências","Área geográfica","Situação"]);
  const [sort,setSort]=useState<{key:string;desc:boolean}>({key:"Identificador",desc:false});
  const [page,setPage]=useState(1);
  const [pageSize,setPageSize]=useState(5);
  const [editing,setEditing]=useState<DemoRow|null>(null);
  const [deleting,setDeleting]=useState<string|null>(null);
  const [notice,setNotice]=useState("");
  const unit=units.find(u=>u.id===unitId);
  const cells=units.filter(u=>u.level==="Célula");
  const visibleUnits=allMembers?[]:unit?units.filter(u=>u.parentId===unit.id):level?units.filter(u=>u.level===level):units.filter(u=>u.parentId===districtId);
  const scoped=unit?membersInScope(members,unit.id):allMembers?members:[];
  const sample=(id:string)=>sampleProfiles.find(p=>p.id===id);
  const cellValue=(r:DemoRow,key:string):string|number=>{
    const p=sample(r.id);
    switch(key){case "Identificador":return r.title;case "Sexo":return r.gender??"—";case "Idade":return p?.age??"—";case "Habilitações literárias":return p?.education??"—";case "Competências":return p?.skills.join(", ")??"—";case "Área geográfica":return r.detail;case "Situação":return r.status;default:return "";}
  };
  const filtered=scoped.filter(r=>{
    const path=unitPath(r.unitId??"").map(u=>u.name).join(" ");
    const p=sample(r.id);
    return normalize([r.id,r.title,r.detail,r.status,r.gender??"",path,p?.education??"",p?.age??"",p?.skills.join(" ")??""].join(" ")).includes(normalize(query))&&
      (!filters.gender.length||filters.gender.includes(r.gender??""))&&(!filters.status.length||filters.status.includes(r.status))&&
      (!filters.area.length||filters.area.some(id=>belongsTo(r.unitId,id)))&&matchSample(r.id,filters);
  }).sort((a,b)=>{const x=cellValue(a,sort.key),y=cellValue(b,sort.key);const cmp=typeof x==="number"&&typeof y==="number"?x-y:String(x).localeCompare(String(y),"pt",{numeric:true});return sort.desc?-cmp:cmp;});
  const pageCount=Math.max(1,Math.ceil(filtered.length/pageSize));
  const currentPage=Math.min(page,pageCount);
  const rows=filtered.slice((currentPage-1)*pageSize,currentPage*pageSize);
  const areas=units.filter(u=>!unit||belongsTo(u.id,unit.id)).map(u=>({value:u.id,label:u.level+" · "+u.name}));
  const headers=["Identificador",...["Sexo","Idade","Habilitações literárias","Competências","Área geográfica","Situação"].filter(c=>columns.includes(c))];
  const reset=()=>{setQuery("");setFilters(emptyFilters());setPage(1);};
  const showMembers=allMembers||!!unit;
  const trail=unit?unitPath(unit.id).filter(u=>u.id===districtId||units.some(x=>x.id===u.id)):[];
  const open=(id:string|null)=>{setUnitId(id);reset();setEditing(null);setDeleting(null);setNotice("");};
  const save=()=>{
    if(!editing)return;
    const cell=cells.find(u=>u.id===editing.unitId);
    if(!cell)return;
    const next={...editing,detail:cell.name};
    onChange(members.some(r=>r.id===next.id)?members.map(r=>r.id===next.id?next:r):[...members,next]);
    setEditing(null);setNotice("Registo fictício guardado.");
  };
  const add=()=>{
    const possible=unit?cells.filter(c=>membersInScope([{id:"",title:"",detail:"",date:"",status:"",unitId:c.id}],unit.id).length>0):cells;
    const cell=possible[0];if(!cell)return;
    const id="M-DEMO-"+crypto.randomUUID().slice(0,8);
    setEditing({id,title:"Membro de teste "+id.slice(-8),detail:cell.name,unitId:cell.id,date:"16/12/2026",status:"Activo",gender:"Mulher"});
  };
  return <div className="space-y-4">
    {!allMembers&&<section className="rounded-lg border bg-background p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center gap-2">{districtLevels.map(l=><Button key={l} size="sm" variant={level===l?"default":"outline"} onClick={()=>{setLevel(l);open(null);}}>{districtLabels[l]} · {units.filter(u=>u.level===l).length}</Button>)}</div>
      <nav aria-label="Percurso organizativo" className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><button onClick={()=>{setLevel(null);open(null);}} className="font-medium hover:underline">Distrito</button>{trail.slice(1).map(u=><span key={u.id} className="flex items-center gap-2"><ChevronRight size={14}/><button className="hover:underline" onClick={()=>open(u.id)}>{u.name}</button></span>)}</nav>
      <div className="mb-3 flex items-center gap-2">{unit&&<Button size="icon" variant="ghost" aria-label="Voltar" onClick={()=>open(unit.parentId===districtId?null:unit.parentId)}><ArrowLeft size={18}/></Button>}<h2 className="text-base font-semibold">{unit?unit.name:level?districtLabels[level]:"Zonas do distrito"}</h2></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{visibleUnits.map(u=><button key={u.id} onClick={()=>open(u.id)} className="flex items-center gap-3 rounded-lg border p-4 text-left hover:bg-muted/50"><Network size={20} className="shrink-0 text-muted-foreground"/><span className="min-w-0 flex-1"><span className="block font-medium">{u.name}</span><span className="block text-xs text-muted-foreground">{unitPath(u.id).slice(2,-1).map(p=>p.name).join(" / ")||u.level}</span><span className="text-xs text-muted-foreground">{membersInScope(members,u.id).length} registos fictícios</span></span><ChevronRight size={16}/></button>)}</div>
      {visibleUnits.length===0&&<p className="py-4 text-sm text-muted-foreground">{unit?.level==="Célula"?"Último nível da estrutura.":"Nenhuma unidade neste nível."}</p>}
    </section>}
    {showMembers&&<section className="rounded-lg border bg-background">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4"><div><h2 className="flex items-center gap-2 font-semibold"><Users size={19}/> Membros {unit?"da unidade":"do distrito"}</h2><p className="text-xs text-muted-foreground">{scoped.length} registos de teste, incluindo unidades subordinadas</p></div><Button onClick={add} disabled={cells.length===0}><Plus size={16}/> Novo registo fictício</Button></div>
      <MemberFilterToolbar query={query} onQuery={v=>{setQuery(v);setPage(1);}} filters={filters} onFilters={v=>{setFilters(v);setPage(1);}} areas={areas} columns={columns} onColumns={setColumns} total={scoped.length} matched={filtered.length} onReset={reset}/>
      {notice&&<p role="status" className="px-4 pb-3 text-sm text-emerald-700">{notice}</p>}
      {editing&&<div className="mx-4 mb-4 space-y-3 rounded-lg border bg-muted/30 p-4"><h3 className="font-semibold">Editar ficha fictícia · {editing.id}</h3><p className="text-sm text-muted-foreground">Identificador de teste: {editing.title}</p><div className="grid gap-3 sm:grid-cols-3"><label className="space-y-1 text-sm">Sexo<select className="block h-10 w-full rounded-md border bg-background px-2" value={editing.gender??""} onChange={e=>{const v=e.target.value;setEditing({...editing,gender:v==="Homem"?"Homem":"Mulher"});}}><option value="Mulher">Mulher</option><option value="Homem">Homem</option></select></label><label className="space-y-1 text-sm">Situação<select className="block h-10 w-full rounded-md border bg-background px-2" value={editing.status} onChange={e=>setEditing({...editing,status:e.target.value})}>{states.map(s=><option key={s}>{s}</option>)}</select></label><label className="space-y-1 text-sm">Célula<select className="block h-10 w-full rounded-md border bg-background px-2" value={editing.unitId} onChange={e=>setEditing({...editing,unitId:e.target.value})}>{cells.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label></div><div className="flex gap-2"><Button onClick={save}>Guardar</Button><Button variant="outline" onClick={()=>setEditing(null)}>Cancelar</Button></div></div>}
      <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="border-y bg-muted/40"><tr>{headers.map(h=><th key={h} aria-sort={sort.key===h?(sort.desc?"descending":"ascending"):"none"} className="px-4 py-3 font-medium"><button className="flex items-center gap-1 whitespace-nowrap" onClick={()=>{setSort(s=>({key:h,desc:s.key===h?!s.desc:false}));setPage(1);}}>{h}<ArrowUpDown size={13} className="text-muted-foreground"/></button></th>)}<th className="px-4 py-3 font-medium">Acções</th></tr></thead><tbody>{rows.map(r=><tr key={r.id} className="border-b"><td className="px-4 py-3"><div className="font-medium">{r.title}</div><div className="text-xs text-muted-foreground">{r.id}</div></td>{headers.slice(1).map(h=><td key={h} className="px-4 py-3 whitespace-nowrap">{cellValue(r,h)}</td>)}<td className="px-4 py-3"><div className="flex flex-wrap gap-2"><Button variant="outline" size="sm" onClick={()=>{setEditing({...r});setDeleting(null);}}><Pencil size={14}/> Editar</Button><Button variant="outline" size="sm" className="text-red-700" onClick={()=>{setDeleting(r.id);setEditing(null);}}><Trash2 size={14}/> Eliminar</Button></div>{deleting===r.id&&<div className="mt-2 space-y-2"><p className="text-xs">Eliminar este registo fictício?</p><Button size="sm" variant="destructive" onClick={()=>{onChange(members.filter(m=>m.id!==r.id));setDeleting(null);setNotice("Registo fictício eliminado.");}}>Confirmar</Button> <Button size="sm" variant="ghost" onClick={()=>setDeleting(null)}>Cancelar</Button></div>}</td></tr>)}</tbody></table></div>
      {rows.length===0&&<div className="p-8 text-center text-sm text-muted-foreground">Não existem registos de teste nesta selecção. <Button variant="ghost" size="sm" onClick={reset}>Limpar filtros</Button></div>}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t p-4 text-sm"><label className="flex items-center gap-2 text-muted-foreground">Linhas por página<select value={pageSize} onChange={e=>{setPageSize(Number(e.target.value));setPage(1);}} className="rounded border bg-background px-2 py-1">{[5,10,20,50].map(n=><option key={n} value={n}>{n}</option>)}</select></label><div className="flex items-center gap-2"><span className="text-xs text-muted-foreground">Página {currentPage} de {pageCount}</span><Button size="icon" variant="outline" aria-label="Página anterior" disabled={currentPage===1} onClick={()=>setPage(currentPage-1)}><ChevronLeft size={15}/></Button><Button size="icon" variant="outline" aria-label="Página seguinte" disabled={currentPage===pageCount} onClick={()=>setPage(currentPage+1)}><ChevronRight size={15}/></Button></div></div>
      <p className="p-4 text-xs text-muted-foreground">Demonstração local: as alterações não são enviadas para a base de dados e perdem-se ao sair ou recarregar.</p>
    </section>}
  </div>;
}
