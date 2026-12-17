import { useState } from "react";
import { ShieldCheck, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { demoUnits } from "./demo-data";
import type { DemoProfile } from "./district-scope";

export function DemoProfileSetup({onCreate,onExit}:{onCreate:(profile:DemoProfile)=>void;onExit?:()=>void}) {
  const [province,setProvince]=useState("");
  const [district,setDistrict]=useState("");
  const provinces=demoUnits.filter(u=>u.level==="Província");
  const districts=demoUnits.filter(u=>u.level==="Distrito"&&u.parentId===province);
  return <main className="grid min-h-screen place-items-center bg-muted/40 p-4"><section className="w-full max-w-lg rounded-xl border bg-background p-6 shadow-sm sm:p-8">
    <div className="mb-5 flex items-center gap-3"><img src="/branding/OJM_Emblem.svg.webp" alt="OJM" className="h-12 w-auto"/><div><h1 className="text-xl font-semibold">Perfil de administrador distrital</h1><p className="text-sm text-muted-foreground">Configuração de demonstração</p></div></div>
    <form className="space-y-5" onSubmit={e=>{e.preventDefault();if(districts.some(d=>d.id===district))onCreate({provinceId:province,districtId:district});}}>
      <p className="text-sm text-muted-foreground">Seleccione a província e depois o distrito. O painel apresenta apenas unidades fictícias do distrito seleccionado. Não é uma conta real nem uma autorização de acesso.</p>
      <label className="block space-y-2 text-sm font-medium"><span>Província</span><select required value={province} onChange={e=>{setProvince(e.target.value);setDistrict("");}} className="block h-11 w-full rounded-md border bg-background px-3"><option value="">Seleccione a província</option>{provinces.map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select></label>
      <label className="block space-y-2 text-sm font-medium"><span>Distrito</span><select required disabled={!province} value={district} onChange={e=>setDistrict(e.target.value)} className="block h-11 w-full rounded-md border bg-background px-3 disabled:opacity-50"><option value="">Seleccione o distrito</option>{districts.map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select></label>
      <div className="flex gap-2 rounded-md bg-muted p-3 text-xs text-muted-foreground"><ShieldCheck className="shrink-0" size={18}/> Apenas dados sintéticos, sem autenticação ou permissões de produção.</div>
      <Button type="submit" disabled={!district} className="w-full"><MapPin size={16}/> Criar perfil de teste <ArrowRight size={16}/></Button>
      {onExit&&<Button variant="ghost" type="button" onClick={onExit} className="w-full">Voltar ao login</Button>}
    </form>
  </section></main>;
}
