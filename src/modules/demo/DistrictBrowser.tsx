import { useState } from "react";
import { ArrowLeft, ChevronRight, Network, Users, Pencil, Trash2, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { demoUnits, type DemoRow, type DemoUnit } from "./demo-data";
import { districtLevels, districtLabels, membersInScope, unitPath, type DistrictLevel } from "./district-scope";

type Props={units:DemoUnit[];members:DemoRow[];onChange:(rows:DemoRow[])=>void;districtId:string;initialLevel:DistrictLevel|null;allMembers?:boolean};
const states=["Activo","Inactivo","Transferido","Falecido"];
export function DistrictBrowser({units,members,onChange,districtId,initialLevel,allMembers=false}:Props) {
  const [level,setLevel]=useState<DistrictLevel|null>(initialLevel);
  const [unitId,setUnitId]=useState<string|null>(null);
  const [query,setQuery]=useState("");
  const [editing,setEditing]=useState<DemoRow|null>(null);
  const [deleting,setDeleting]=useState<string|null>(null);
  const [notice,setNotice]=useState("");
  const unit=units.find(u=>u.id===unitId);
  const cells=units.filter(u=>u.level==="Célula");
  const visibleUnits=allMembers?[]:unit?units.filter(u=>u.parentId===unit.id):level?units.filter(u=>u.level===level):units.filter(u=>u.parentId===districtId);
  const scoped=unit?membersInScope(members,unit.id):allMembers?members:[];
  const rows=scoped.filter(r=>[r.id,r.title,r.detail,r.status,r.gender??""].join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase().trim()));
  const showMembers=allMembers||!!unit;
  const trail=unit?unitPath(unit.id).filter(u=>u.id===districtId||units.some(x=>x.id===u.id)):[];
  const open=(id:string|null)=>{setUnitId(id);setQuery("");setEditing(null);setDeleting(null);setNotice("");};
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
      <div className="flex items-center gap-2 p-4"><Search size={17} className="text-muted-foreground"/><Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Pesquisar registos de teste" aria-label="Pesquisar registos de teste" className="max-w-sm"/></div>
      {notice&&<p role="status" className="px-4 pb-3 text-sm text-emerald-700">{notice}</p>}
      {editing&&<div className="mx-4 mb-4 space-y-3 rounded-lg border bg-muted/30 p-4"><h3 className="font-semibold">Editar ficha fictícia · {editing.id}</h3><p className="text-sm text-muted-foreground">Identificador de teste: {editing.title}</p><div className="grid gap-3 sm:grid-cols-3"><label className="space-y-1 text-sm">Sexo<select className="block h-10 w-full rounded-md border bg-background px-2" value={editing.gender??""} onChange={e=>{const v=e.target.value;setEditing({...editing,gender:v==="Homem"?"Homem":"Mulher"});}}><option value="Mulher">Mulher</option><option value="Homem">Homem</option></select></label><label className="space-y-1 text-sm">Estado<select className="block h-10 w-full rounded-md border bg-background px-2" value={editing.status} onChange={e=>setEditing({...editing,status:e.target.value})}>{states.map(s=><option key={s}>{s}</option>)}</select></label><label className="space-y-1 text-sm">Célula<select className="block h-10 w-full rounded-md border bg-background px-2" value={editing.unitId} onChange={e=>setEditing({...editing,unitId:e.target.value})}>{cells.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label></div><div className="flex gap-2"><Button onClick={save}>Guardar</Button><Button variant="outline" onClick={()=>setEditing(null)}>Cancelar</Button></div></div>}
      <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="border-y bg-muted/40"><tr>{["Identificador","Célula","Sexo","Estado","Acções"].map(h=><th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r.id} className="border-b"><td className="px-4 py-3"><div className="font-medium">{r.title}</div><div className="text-xs text-muted-foreground">{r.id}</div></td><td className="px-4 py-3">{r.detail}</td><td className="px-4 py-3">{r.gender??"Não indicado"}</td><td className="px-4 py-3">{r.status}</td><td className="px-4 py-3"><div className="flex flex-wrap gap-2"><Button variant="outline" size="sm" onClick={()=>{setEditing({...r});setDeleting(null);}}><Pencil size={14}/> Editar</Button><Button variant="outline" size="sm" className="text-red-700" onClick={()=>{setDeleting(r.id);setEditing(null);}}><Trash2 size={14}/> Apagar</Button></div>{deleting===r.id&&<div className="mt-2 space-y-2"><p className="text-xs">Apagar este registo fictício?</p><Button size="sm" variant="destructive" onClick={()=>{onChange(members.filter(m=>m.id!==r.id));setDeleting(null);setNotice("Registo fictício apagado.");}}>Confirmar</Button> <Button size="sm" variant="ghost" onClick={()=>setDeleting(null)}>Cancelar</Button></div>}</td></tr>)}</tbody></table></div>
      {rows.length===0&&<p className="p-8 text-center text-sm text-muted-foreground">Não existem registos de teste nesta selecção.</p>}
      <p className="p-4 text-xs text-muted-foreground">Demonstração local: as alterações não são enviadas para a base de dados e perdem-se ao sair ou recarregar.</p>
    </section>}
  </div>;
}
