import {useState} from "react";
import {ClipboardList,MessageSquare,CheckCircle2,UserRound,Lock} from "lucide-react";
import {Button} from "@/components/ui/button";

const sections=[
 {id:"identificacao",label:"Identificação de exemplo",value:"Referência fictícia"},
 {id:"area",label:"Área geográfica de exemplo",value:"Unidade fictícia A"},
 {id:"formacao",label:"Formação de exemplo",value:"Ensino secundário — amostra"},
 {id:"documentos",label:"Documentos ilustrativos",value:"Anexo de teste — sem ficheiro"},
 {id:"revisao",label:"Revisão do modelo",value:"Sem validade oficial"}
] as const;
type SectionId=typeof sections[number]["id"];
export type SectionNotes=Partial<Record<SectionId,string>>;
const options=["Sem observação","Rever apresentação do campo","Verificar exemplo apresentado","Modelo visual correcto"] as const;
export function ExampleReview({reference,status,savedNotes,notes,onNotes}:{reference:string;status:string;savedNotes:SectionNotes;notes:SectionNotes;onNotes:(notes:SectionNotes)=>void}){
 const [view,setView]=useState<"review"|"response"|"account">("review");
 const [section,setSection]=useState<SectionId|null>(null);
 const saved=sections.filter(s=>savedNotes[s.id]&&savedNotes[s.id]!==options[0]);
 return <div className="space-y-3 rounded-xl border bg-slate-50/60 p-3 sm:p-4">
  <div className="flex flex-wrap gap-2" role="group" aria-label="Vistas de revisão">
   <Button size="sm" variant={view==="review"?"default":"outline"} onClick={()=>setView("review")} aria-pressed={view==="review"}><ClipboardList size={16}/> Formulário de exemplo</Button>
   <Button size="sm" variant={view==="response"?"default":"outline"} onClick={()=>setView("response")} aria-pressed={view==="response"}><MessageSquare size={16}/> Resposta simulada</Button>
   <Button size="sm" variant={view==="account"?"default":"outline"} onClick={()=>setView("account")} aria-pressed={view==="account"}><UserRound size={16}/> Conta ilustrativa</Button>
  </div>
  {view==="review"&&<div className="space-y-2">
   <p className="text-xs text-muted-foreground">Seleccione uma secção da maquete para associar uma observação predefinida.</p>
   {sections.map(s=><div key={s.id} className="rounded-lg border bg-background">
    <button type="button" className="flex w-full items-center justify-between gap-2 rounded-lg p-3 text-left hover:bg-muted/40" aria-expanded={section===s.id} onClick={()=>setSection(section===s.id?null:s.id)}><span><span className="block text-xs text-muted-foreground">{s.label}</span><span className="block text-sm font-medium">{s.id==="identificacao"?reference:s.value}</span>{notes[s.id]&&notes[s.id]!==options[0]&&<span className="mt-1 block text-xs text-red-800">{notes[s.id]}</span>}</span><MessageSquare size={17} className="shrink-0 text-slate-500"/></button>
    {section===s.id&&<label className="block border-t p-3 text-sm"><span>Observação — {s.label}</span><select className="mt-1 block w-full rounded-lg border bg-background p-2" value={notes[s.id]??options[0]} onChange={e=>onNotes({...notes,[s.id]:e.target.value})}>{options.map(n=><option key={n}>{n}</option>)}</select></label>}
   </div>)}
  </div>}
  {view==="response"&&<div className="space-y-3 rounded-lg border bg-background p-4"><div className="flex items-center gap-2"><CheckCircle2 size={19}/><h3 className="font-semibold">Resposta de exemplo</h3></div><p className="text-sm">Referência: {reference} · {status}</p><p className="text-xs text-muted-foreground">Apenas observações guardadas na sessão de demonstração.</p>{saved.length?saved.map(s=><div key={s.id} className="rounded-md border p-2 text-sm"><strong>{s.label}</strong><p>{savedNotes[s.id]}</p></div>):<p className="text-sm text-muted-foreground">Sem observações por secção guardadas.</p>}<p className="text-xs text-muted-foreground">Não é enviada qualquer resposta a terceiros.</p></div>}
  {view==="account"&&<div className="space-y-3 rounded-lg border bg-background p-4"><h3 className="flex items-center gap-2 font-semibold"><Lock size={17}/> Conta — representação visual</h3>{[["Nome","Utilizador de demonstração"],["Número de telefone","Não recolhido"],["Palavra-passe","Não recolhida"]].map(([label,value])=><div key={label}><p className="mb-1 text-xs font-medium">{label}</p><div className="rounded-lg border bg-muted/30 p-2.5 text-sm text-muted-foreground">{value}</div></div>)}<p className="text-xs text-muted-foreground">Sem conta, autenticação, campos editáveis ou acesso externo.</p></div>}
 </div>;
}
