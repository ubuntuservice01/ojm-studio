import {useState} from "react";
import {Eye,LayoutTemplate,Monitor,Smartphone,ShieldCheck} from "lucide-react";
import {Button} from "@/components/ui/button";

const steps=["Identificação","Localização","Formação","Documentos","Revisão"] as const;
const titles=["Formulário de exemplo","Modelo de registo — demonstração"] as const;
export function RegistrationLayoutDemo(){
 const [title,setTitle]=useState<typeof titles[number]>(titles[0]);
 const [device,setDevice]=useState<"desktop"|"mobile">("desktop");
 const [showDescription,setShowDescription]=useState(true);
 const [showReference,setShowReference]=useState(true);
 const [step,setStep]=useState(0);
 const [profile,setProfile]=useState(0);
 return <div className="space-y-4">
  <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"><ShieldCheck className="mt-0.5 shrink-0" size={20}/><div><strong>Pré-visualização interna</strong><p className="mt-1">Modelo visual sem validade oficial. Não permite recolher informações pessoais, enviar respostas ou publicar formulários de adesão.</p></div></div>
  <div className="grid items-start gap-4 xl:grid-cols-[300px_minmax(0,1fr)]">
   <section className="space-y-4 rounded-xl border bg-white p-4 shadow-sm">
    <h2 className="flex items-center gap-2 font-semibold"><LayoutTemplate size={19}/> Configuração do modelo</h2>
    <label className="block space-y-1 text-sm font-medium"><span>Cabeçalho de exemplo</span><select className="w-full rounded-lg border bg-white p-2.5" value={title} onChange={e=>setTitle(e.target.value as typeof titles[number])}>{titles.map(t=><option key={t}>{t}</option>)}</select></label>
    <div className="flex items-center gap-3 rounded-lg border p-3"><img src="/branding/OJM_Emblem.svg.webp" alt="Emblema OJM" className="h-10 w-10 object-contain"/><div><p className="text-sm font-medium">Logótipo</p><p className="text-xs text-muted-foreground">Fixo na maquete</p></div></div>
    <fieldset className="space-y-3 rounded-lg border p-3"><legend className="px-1 text-sm font-semibold">Elementos visuais</legend><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showDescription} onChange={e=>setShowDescription(e.target.checked)}/> Texto informativo</label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showReference} onChange={e=>setShowReference(e.target.checked)}/> Referência de exemplo</label></fieldset>
    <Button variant="outline" className="w-full" onClick={()=>{setTitle(titles[0]);setDevice("desktop");setShowDescription(true);setShowReference(true);setStep(0);setProfile(0);}}>Repor modelo</Button>
   </section>
   <section className="min-w-0 overflow-hidden rounded-xl border bg-white shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b p-4"><h2 className="flex items-center gap-2 font-semibold"><Eye size={19}/> Pré-visualização</h2><div className="flex gap-1" role="group" aria-label="Tamanho da pré-visualização"><Button size="sm" variant={device==="desktop"?"default":"outline"} aria-pressed={device==="desktop"} onClick={()=>setDevice("desktop")}><Monitor size={16}/> Computador</Button><Button size="sm" variant={device==="mobile"?"default":"outline"} aria-pressed={device==="mobile"} onClick={()=>setDevice("mobile")}><Smartphone size={16}/> Telemóvel</Button></div></div>
    <div className="bg-slate-100 p-3 sm:p-5">
     <div className={"mx-auto overflow-hidden rounded-2xl border bg-white shadow-sm "+(device==="mobile"?"max-w-[360px]":"max-w-[880px]")}>
      <div className="relative overflow-hidden border-b-4 border-yellow-400 bg-gradient-to-br from-red-700 via-red-800 to-red-950 px-5 py-6 text-white">
       <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 size-64 rotate-12 rounded-[3rem] border-[24px] border-white/10"/>
       <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 right-10 size-40 rounded-full border-[18px] border-yellow-300/15"/>
       <div className="relative flex items-center gap-3"><div className="grid size-14 shrink-0 place-items-center rounded-xl bg-white p-1.5"><img src="/branding/OJM_Emblem.svg.webp" alt="Emblema OJM" className="max-h-full max-w-full object-contain"/></div><div className="min-w-0"><p className="text-[10px] font-medium uppercase tracking-widest text-white/85">Demonstração interna</p><h3 className="mt-1 text-xl font-semibold leading-tight">{title}</h3></div></div>
       {showDescription&&<p className="relative mt-4 max-w-md text-sm leading-relaxed text-white/90">Pré-visualização de um modelo administrativo. Os dados apresentados são fictícios e não constituem um pedido de adesão.</p>}
      </div>
      <div className={"grid gap-4 bg-slate-50 p-4 "+(device==="desktop"?"lg:grid-cols-[180px_minmax(0,1fr)] lg:p-5":"")}>
       <aside className="space-y-3">
        <div className="rounded-xl border bg-white p-3"><p className="text-xs font-semibold text-slate-500">Referência interna</p><p className="mt-1 text-sm font-semibold">DEMO-001</p>{showReference&&<p className="mt-1 text-xs text-slate-600">Modelo A</p>}</div>
        <div className="rounded-xl border bg-white p-3"><p className="text-xs font-semibold text-slate-500">Situação ilustrativa</p><p className="mt-2 inline-flex rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-900">Pendente</p><p className="mt-2 text-xs leading-relaxed text-slate-500">Exemplo de apresentação, sem efeitos administrativos.</p></div>
       </aside>
       <div className="min-w-0 rounded-xl border bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2"><p className="text-xs font-semibold text-red-800">Passo {step+1} de {steps.length}</p><span className="text-xs text-slate-500">Pré-visualização</span></div>
        <ol className="mt-3 grid grid-cols-5 gap-1" aria-label="Etapas da maquete">{steps.map((s,i)=><li key={s} className="min-w-0" aria-current={step===i?"step":undefined}><button type="button" aria-label={"Pré-visualizar "+s} aria-pressed={step===i} onClick={()=>setStep(i)} className="w-full rounded-md p-1 text-center focus-visible:ring-2 focus-visible:ring-red-700"><span className={"mx-auto grid size-7 place-items-center rounded-full text-xs font-semibold "+(step===i?"bg-red-800 text-white":"bg-slate-100 text-slate-600")}>{i+1}</span><span className={"mt-1 block break-words text-[10px] "+(step===i?"font-semibold text-red-800":"text-slate-500")}>{s}</span></button></li>)}</ol>
        <div className="mt-5 border-t pt-4"><h4 className="text-base font-semibold">{steps[step]}</h4><p className="mt-1 text-xs text-slate-500">{step===0?"Valores provenientes de uma conta inteiramente fictícia.":"Representação visual de uma secção de exemplo."}</p>
        <div className="mt-4 space-y-3">
        {step===0?<><div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3"><span className="text-xs text-slate-600">Perfil de teste {profile===0?"A":"B"}</span><Button size="sm" variant="outline" onClick={()=>setProfile(v=>v===0?1:0)}>Alternar exemplo</Button></div>{[["Nome completo",profile===0?"Participante fictício A":"Participante fictício B"],["Contacto","+258 XX XXX XXXX"]].map(([label,value])=><div key={label}><p className="mb-1 text-sm font-medium">{label}</p><div className="rounded-lg border bg-slate-50 p-3 text-sm text-slate-700">{value}</div></div>)}</>:step===3?<div className="rounded-lg border border-dashed bg-slate-50 p-4 text-center text-sm text-slate-600">Documentos ilustrativos — sem carregamento de ficheiros</div>:<div className="rounded-lg border bg-slate-50 p-3 text-sm text-slate-700">{step===1?"Unidade de demonstração":step===2?"Informação de formação fictícia":"Modelo revisto — sem submissão"}</div>}
        </div></div>
        <div className="mt-5 flex flex-wrap justify-between gap-2 border-t pt-4"><Button size="sm" variant="outline" disabled={step===0} onClick={()=>setStep(v=>v-1)}>Anterior</Button>{step<4?<Button size="sm" className="bg-red-800 text-white hover:bg-red-900" onClick={()=>setStep(v=>v+1)}>Continuar</Button>:<Button size="sm" variant="outline" onClick={()=>setStep(0)}>Rever exemplo</Button>}</div>
       </div>
      </div>
      <div className="px-4 pb-4"><p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-950">DEMONSTRAÇÃO — SEM RECOLHA DE DADOS</p></div>
      <footer className="border-t bg-slate-950 px-4 py-4 text-center text-xs text-white"><p>SG-OJM · Ambiente de demonstração</p><p className="mt-1 text-white/80">Desenvolvido por <a href="https://ubuntuservice.digital/" target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-white">Ubuntu Service, Limitada</a></p></footer>
     </div>
    </div>
   </section>
  </div>
 </div>;
}
