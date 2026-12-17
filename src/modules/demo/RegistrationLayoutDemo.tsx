import {useState} from "react";
import {Eye,LayoutTemplate,Monitor,Smartphone,ShieldCheck} from "lucide-react";
import {Button} from "@/components/ui/button";

const titles=["Formulário de exemplo","Modelo de registo — demonstração"] as const;
export function RegistrationLayoutDemo(){
 const [title,setTitle]=useState<typeof titles[number]>(titles[0]);
 const [device,setDevice]=useState<"desktop"|"mobile">("desktop");
 const [showDescription,setShowDescription]=useState(true);
 const [showReference,setShowReference]=useState(true);
 return <div className="space-y-4">
  <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"><ShieldCheck className="mt-0.5 shrink-0" size={20}/><div><strong>Pré-visualização interna</strong><p className="mt-1">Modelo visual sem validade oficial. Não permite recolher informações pessoais, enviar respostas ou publicar formulários de adesão.</p></div></div>
  <div className="grid items-start gap-4 xl:grid-cols-[300px_minmax(0,1fr)]">
   <section className="space-y-4 rounded-xl border bg-white p-4 shadow-sm">
    <h2 className="flex items-center gap-2 font-semibold"><LayoutTemplate size={19}/> Configuração do modelo</h2>
    <label className="block space-y-1 text-sm font-medium"><span>Cabeçalho de exemplo</span><select className="w-full rounded-lg border bg-white p-2.5" value={title} onChange={e=>setTitle(e.target.value as typeof titles[number])}>{titles.map(t=><option key={t}>{t}</option>)}</select></label>
    <div className="flex items-center gap-3 rounded-lg border p-3"><img src="/branding/OJM_Emblem.svg.webp" alt="Emblema OJM" className="h-10 w-10 object-contain"/><div><p className="text-sm font-medium">Logótipo</p><p className="text-xs text-muted-foreground">Fixo na maquete</p></div></div>
    <fieldset className="space-y-3 rounded-lg border p-3"><legend className="px-1 text-sm font-semibold">Elementos visuais</legend><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showDescription} onChange={e=>setShowDescription(e.target.checked)}/> Texto informativo</label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showReference} onChange={e=>setShowReference(e.target.checked)}/> Referência de exemplo</label></fieldset>
    <Button variant="outline" className="w-full" onClick={()=>{setTitle(titles[0]);setDevice("desktop");setShowDescription(true);setShowReference(true);}}>Repor modelo</Button>
   </section>
   <section className="min-w-0 overflow-hidden rounded-xl border bg-white shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b p-4"><h2 className="flex items-center gap-2 font-semibold"><Eye size={19}/> Pré-visualização</h2><div className="flex gap-1" role="group" aria-label="Tamanho da pré-visualização"><Button size="sm" variant={device==="desktop"?"default":"outline"} aria-pressed={device==="desktop"} onClick={()=>setDevice("desktop")}><Monitor size={16}/> Computador</Button><Button size="sm" variant={device==="mobile"?"default":"outline"} aria-pressed={device==="mobile"} onClick={()=>setDevice("mobile")}><Smartphone size={16}/> Telemóvel</Button></div></div>
    <div className="bg-slate-100 p-3 sm:p-5"><div className={"mx-auto overflow-hidden rounded-xl border bg-white shadow-sm "+(device==="mobile"?"max-w-[360px]":"max-w-[720px]")}>
      <div className="border-b-4 border-yellow-400 bg-red-800 px-5 py-5 text-white"><div className="flex items-center gap-3"><img src="/branding/OJM_Emblem.svg.webp" alt="Emblema OJM" className="h-12 w-12 object-contain"/><div><p className="text-xs uppercase tracking-wide text-white/85">Demonstração interna</p><h3 className="text-lg font-semibold">{title}</h3></div></div></div>
      <div className="space-y-4 p-5">
       {showDescription&&<p className="text-sm leading-relaxed text-slate-600">Esta maquete ilustra a apresentação de um formulário. Não corresponde a um processo de inscrição ou adesão.</p>}
       <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-950">DEMONSTRAÇÃO — SEM RECOLHA DE DADOS</div>
       <div className="space-y-1"><p className="text-sm font-medium">Identificador de teste</p><div className="rounded-lg border bg-slate-50 p-3 text-sm text-slate-600">DEMO-001</div></div>
       {showReference&&<div className="space-y-1"><p className="text-sm font-medium">Referência de exemplo</p><div className="rounded-lg border bg-slate-50 p-3 text-sm text-slate-600">Modelo A</div></div>}
       <p className="text-xs text-muted-foreground">Pré-visualização somente para leitura. Não existe botão de envio, ligação pública ou armazenamento de respostas.</p>
      </div><div className="border-t bg-slate-950 px-5 py-3 text-xs text-white">SG-OJM · Ambiente de demonstração</div>
    </div></div>
   </section>
  </div>
 </div>;
}
