import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ClipboardCheck, GraduationCap, IdCard, Network, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { LogDemoEvent } from "./demo-audit";
const stages=[
 {label:"Dados pessoais",icon:UserRound,fields:[["Nome","Participante fictício"],["Data de nascimento","01/01/2000 (exemplo)"],["Sexo","Exemplo"],["Contacto","Não recolhido"]]},
 {label:"Estrutura organizativa",icon:Network,fields:[["Província","Província de demonstração"],["Distrito","Distrito de demonstração"],["Zona","Zona fictícia A"],["Localidade","Localidade fictícia A"],["Círculo","Círculo fictício A"],["Célula","Célula fictícia A"]]},
 {label:"Formação e competências",icon:GraduationCap,fields:[["Habilitações literárias","Ensino secundário (exemplo)"],["Competências","Informática (exemplo)"]]},
 {label:"Documentação",icon:IdCard,fields:[["Fotografia","Avatar genérico"],["Documento","Não recolhido"],["Anexos","Desactivados no protótipo"]]},
 {label:"Revisão",icon:ClipboardCheck,fields:[["Identificação","Participante fictício"],["Unidade","Célula fictícia A"],["Validade","Demonstração sem efeitos administrativos"]]}
] as const;
export function PhaseOnePreview({onLog}:{onLog:LogDemoEvent}){
 const [open,setOpen]=useState(false);
 const [step,setStep]=useState(0);
 const [done,setDone]=useState(false);
 const [confirmed,setConfirmed]=useState(false);
 const [cardOpen,setCardOpen]=useState(false);
 const stage=stages[step]!;
 const Icon=stage.icon;
 return <section className="rounded-lg border bg-background p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold">Modelos da Fase 1</h2><p className="text-xs text-muted-foreground">Formulário em cinco etapas e cartão ilustrativo, sem recolher dados reais.</p></div><div className="flex flex-wrap gap-2">
 <Dialog open={open} onOpenChange={v=>{setOpen(v);if(v){setStep(0);setDone(false);setConfirmed(false);}}}><DialogTrigger asChild><Button variant="outline"><UserRound size={16}/> Formulário de demonstração</Button></DialogTrigger><DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl"><DialogTitle>Registo em cinco etapas</DialogTitle><DialogDescription>Exemplo fixo. Nenhum dado pessoal pode ser introduzido ou guardado.</DialogDescription>
 <div className="flex gap-1" aria-label={"Etapa "+(step+1)+" de 5"}>{stages.map((s,i)=><div key={s.label} className={"h-2 flex-1 rounded-full "+(i<=step?"bg-emerald-600":"bg-muted")}/>)}</div>
 {done?<div className="space-y-3 py-6 text-center"><Check className="mx-auto text-emerald-600" size={36}/><h3 className="font-semibold">Demonstração concluída</h3><p className="text-sm text-muted-foreground">Não foi criado nenhum registo de pessoa.</p><Button onClick={()=>setOpen(false)}>Fechar</Button></div>:<><h3 className="flex items-center gap-2 font-semibold"><Icon size={19}/>{step+1}. {stage.label}</h3><div className="grid gap-3 sm:grid-cols-2">{stage.fields.map(([label,value])=><div className="space-y-1 rounded-lg border p-3" key={label}><p className="text-xs font-medium text-muted-foreground">{label}</p><p className="text-sm">{value}</p></div>)}</div>{step===4&&<label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> Confirmo que este é um exemplo fictício.</label>}<div className="flex justify-between gap-2"><Button variant="outline" disabled={step===0} onClick={()=>setStep(s=>s-1)}><ArrowLeft size={15}/> Anterior</Button>{step<4?<Button onClick={()=>setStep(s=>s+1)}>Continuar <ArrowRight size={15}/></Button>:<Button disabled={!confirmed} onClick={()=>{setDone(true);onLog("Formulário de exemplo concluído","Demonstração","Concluído");}}>Concluir demonstração</Button>}</div></>}
 </DialogContent></Dialog>
 <Dialog open={cardOpen} onOpenChange={setCardOpen}><DialogTrigger asChild><Button variant="outline"><IdCard size={16}/> Modelo de cartão</Button></DialogTrigger><DialogContent className="max-h-[90dvh] overflow-y-auto"><DialogTitle>Cartão ilustrativo</DialogTitle><DialogDescription>Sem identificação real, QR de validação ou validade oficial.</DialogDescription><div className="overflow-hidden rounded-xl border bg-white text-slate-900"><div className="bg-red-800 p-3 text-center text-xs font-bold text-white">SG-OJM · MODELO DE DEMONSTRAÇÃO</div><div className="flex items-center gap-4 p-5"><div className="grid h-24 w-20 place-items-center rounded bg-slate-100"><UserRound size={35}/></div><div className="space-y-2"><img src="/branding/OJM_Emblem.svg.webp" alt="Emblema" className="h-10 w-auto"/><p className="font-semibold">Participante fictício</p><p className="text-sm">EXEMPLO-001</p><p className="text-xs">Unidade de demonstração</p></div></div><div className="bg-amber-400 p-2 text-center text-xs font-black">SEM VALIDADE OFICIAL</div></div><p className="text-xs text-muted-foreground">Formato visual aproximado de cartão PVC; não permite emissão de credenciais.</p><Button onClick={()=>{onLog("Modelo de cartão consultado","Demonstração","Concluído");setCardOpen(false);}}>Fechar modelo</Button></DialogContent></Dialog></div></div></section>;
}
