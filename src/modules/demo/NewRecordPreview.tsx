import {useState} from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {Plus,ArrowLeft,ArrowRight,UserRound,MapPin,GraduationCap,FileText,ClipboardCheck,Check,Lock,X} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Dialog,DialogTrigger,DialogPortal,DialogOverlay,DialogTitle,DialogDescription} from "@/components/ui/dialog";

const steps=[
 {label:"Identificação",icon:UserRound,fields:[["Identificador","DEMO-001"],["Tipo de registo","Exemplo fictício"]]},
 {label:"Área geográfica",icon:MapPin,fields:[["Distrito","Distrito fictício"],["Unidade","Unidade de demonstração"]]},
 {label:"Formação",icon:GraduationCap,fields:[["Habilitações","Ensino secundário (exemplo)"],["Competências","Exemplo ilustrativo"]]},
 {label:"Documentos",icon:FileText,fields:[]},
 {label:"Revisão",icon:ClipboardCheck,fields:[["Referência","DEMO-001"],["Validade","Sem efeitos administrativos"]]}
] as const;
const docs=["BI — Bilhete de Identidade","Certificados","Outros documentos"];
export function NewRecordPreview(){
 const [open,setOpen]=useState(false),[step,setStep]=useState(0),[done,setDone]=useState(false),[confirmed,setConfirmed]=useState(false);
 const stage=steps[step]!;
 const Icon=stage.icon;
 return <Dialog open={open} onOpenChange={v=>{setOpen(v);if(v){setStep(0);setDone(false);setConfirmed(false);}}}>
  <DialogTrigger asChild><Button><Plus size={16}/> Novo registo fictício</Button></DialogTrigger>
  <DialogPortal><DialogOverlay className="!bg-slate-950/40 backdrop-blur-sm motion-reduce:animate-none"/>
   <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl">
    <div className="flex items-start justify-between gap-3 border-b p-4 sm:px-6"><div><DialogTitle>Novo registo fictício</DialogTitle><DialogDescription className="mt-2">Assistente de cinco passos · sem recolha de dados pessoais.</DialogDescription></div><DialogPrimitive.Close asChild><Button size="icon" variant="ghost" aria-label="Fechar"><X size={19}/></Button></DialogPrimitive.Close></div>
    <ol className="grid shrink-0 grid-cols-5 gap-1 border-b bg-slate-50 p-3 sm:px-6" aria-label="Etapas do registo">{steps.map((s,i)=><li key={s.label} aria-current={i===step?"step":undefined} className="min-w-0 text-center"><span className={"mx-auto grid size-8 place-items-center rounded-full text-sm font-semibold "+(i<=step?"bg-red-800 text-white":"bg-slate-200 text-slate-600")}>{i<step?<Check size={15}/>:i+1}</span><span className="mt-1 hidden text-xs font-medium sm:block">{s.label}</span></li>)}</ol>
    <div className="min-h-[230px] flex-1 overflow-y-auto p-4 sm:p-6">
     {done?<div className="space-y-2 py-8 text-center"><Check size={32} className="mx-auto text-emerald-700"/><h3 className="font-semibold">Demonstração concluída</h3><p className="text-sm text-muted-foreground">Nenhuma pessoa foi registada. Nenhum documento foi carregado.</p></div>:<>
      <h3 className="mb-4 flex items-center gap-2 font-semibold"><Icon size={20}/> Passo {step+1} de 5 — {stage.label}</h3>
      {step===3?<div className="grid gap-3 sm:grid-cols-3">{docs.map(d=><div key={d} className="rounded-xl border border-dashed bg-slate-50 p-4 text-center"><FileText className="mx-auto mb-2 text-slate-500" size={25}/><p className="text-sm font-medium">{d}</p><p className="mt-2 text-xs text-muted-foreground">Anexo ilustrativo · carregamento desactivado</p><Lock size={15} className="mx-auto mt-2 text-slate-400"/></div>)}</div>:<div className="grid gap-3 sm:grid-cols-2">{stage.fields.map(([label,value])=><div key={label} className="rounded-lg border bg-slate-50 p-4"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-sm font-medium">{value}</p></div>)}</div>}
      {step===4&&<label className="mt-5 flex items-center gap-2 text-sm"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> Confirmo que este é um exemplo fictício.</label>}
     </>}
    </div>
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t p-4 sm:px-6">{done?<Button onClick={()=>setOpen(false)}>Fechar</Button>:<><Button variant="outline" disabled={step===0} onClick={()=>setStep(s=>s-1)}><ArrowLeft size={16}/> Anterior</Button>{step<4?<Button onClick={()=>setStep(s=>s+1)}>Continuar <ArrowRight size={16}/></Button>:<Button disabled={!confirmed} onClick={()=>setDone(true)}>Concluir demonstração</Button>}</>}</div>
   </DialogPrimitive.Content>
  </DialogPortal>
 </Dialog>;
}
