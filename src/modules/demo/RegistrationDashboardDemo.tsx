import {useState} from "react";
import {Inbox,Clock,ClipboardCheck,CheckCircle2,XCircle,LayoutTemplate,Eye,Link2,Copy,ExternalLink} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Dialog,DialogContent,DialogTitle,DialogDescription} from "@/components/ui/dialog";
import {ExampleReview, type SectionNotes} from "./ExampleReview";
import {RegistrationLayoutDemo} from "./RegistrationLayoutDemo";

const states=["Pendente","Em análise","Aprovado","Não aprovado"] as const;
type Status=typeof states[number];
type Sample={id:string;status:Status;note:string;sectionNotes?:SectionNotes};
const initial:Sample[]=[
 {id:"DEMO-001",status:"Pendente",note:"Sem observações"},
 {id:"DEMO-002",status:"Pendente",note:"Sem observações"},
 {id:"DEMO-003",status:"Em análise",note:"Revisão visual iniciada"},
 {id:"DEMO-004",status:"Aprovado",note:"Modelo revisto"}
];
const notes=["Sem observações","Revisão visual iniciada","Verificação do modelo concluída","Modelo necessita de correcção"] as const;
const tone:Record<Status,string>={"Pendente":"bg-amber-50 text-amber-800","Em análise":"bg-blue-50 text-blue-800","Aprovado":"bg-emerald-50 text-emerald-800","Não aprovado":"bg-red-50 text-red-800"};
export function RegistrationDashboardDemo(){
 const [tab,setTab]=useState<"panel"|"layout">("panel");
 const [samples,setSamples]=useState(initial);
 const [filter,setFilter]=useState<"Todos"|Status>("Todos");
 const [selected,setSelected]=useState<string|null>(null);
 const item=samples.find(s=>s.id===selected);
 const [note,setNote]=useState<string>(notes[0]);
 const [sectionNotes,setSectionNotes]=useState<SectionNotes>({});
 const metrics=[{label:"Recebidos",status:"Todos" as const,icon:Inbox,color:"bg-slate-100 text-slate-700"},{label:"Pendentes",status:"Pendente" as const,icon:Clock,color:"bg-amber-50 text-amber-700"},{label:"Em análise",status:"Em análise" as const,icon:ClipboardCheck,color:"bg-blue-50 text-blue-700"},{label:"Aprovados",status:"Aprovado" as const,icon:CheckCircle2,color:"bg-emerald-50 text-emerald-700"},{label:"Não aprovados",status:"Não aprovado" as const,icon:XCircle,color:"bg-red-50 text-red-700"}];
 const visible=samples.filter(s=>filter==="Todos"||s.status===filter);
 const update=(status:Status)=>{if(!item)return;setSamples(prev=>prev.map(s=>s.id===item.id?{...s,status,note,sectionNotes}:s));setSelected(null);};
 return <div className="space-y-4">
  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-background p-3">
   <div className="flex flex-wrap gap-2" role="group" aria-label="Vistas de registos">
    <Button variant={tab==="panel"?"default":"outline"} onClick={()=>setTab("panel")} aria-pressed={tab==="panel"}><Inbox size={16}/> Painel de registos</Button>
    <Button variant={tab==="layout"?"default":"outline"} onClick={()=>setTab("layout")} aria-pressed={tab==="layout"}><LayoutTemplate size={16}/> Configuração do modelo</Button>
   </div>
   <span className="text-xs text-muted-foreground">Demonstração interna</span>
  </div>
  <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-4 shadow-sm" aria-label="Link de pré-registo">
   <div className="flex min-w-0 flex-1 items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-red-50 text-red-800"><Link2 size={20}/></span><div className="min-w-0"><h2 className="text-sm font-semibold">Link de pré-registo</h2><p className="mt-1 text-xs text-muted-foreground">Ligação ainda não publicada · demonstração interna</p></div></div>
   <div className="flex flex-wrap gap-2"><Button size="sm" disabled title="Não existe ligação pública nesta demonstração"><Copy size={15}/> Copiar link</Button><Button size="sm" variant="outline" disabled title="Não existe formulário público"><ExternalLink size={15}/> Abrir formulário</Button><Button size="sm" variant="outline" onClick={()=>setTab("layout")}><Eye size={15}/> Pré-visualizar</Button></div>
  </section>
  {tab==="layout"?<RegistrationLayoutDemo/>:<>
   <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">Pedidos de teste independentes. As decisões apenas simulam a revisão de modelos; não admitem pessoas nem alteram o cadastro de membros.</p>
   <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">{metrics.map(({label,status,icon:Icon,color})=><button key={status} type="button" aria-pressed={filter===status} onClick={()=>setFilter(status)} className={"min-w-0 rounded-xl border p-4 text-left shadow-sm focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 "+(filter===status?"border-red-800 bg-red-800 text-white shadow-red-900/15":"border-slate-200 bg-background hover:border-red-300")}><span className={"mb-2 grid size-10 place-items-center rounded-xl "+(filter===status?"bg-white/20 text-white":color)}><Icon size={19}/></span><p className={"text-sm font-medium "+(filter===status?"text-white":"text-muted-foreground")}>{label}</p><p className="mt-1 text-2xl font-semibold tabular-nums">{status==="Todos"?samples.length:samples.filter(s=>s.status===status).length}</p></button>)}</div>
   <section className="overflow-hidden rounded-xl border bg-background shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b p-4"><div><h2 className="font-semibold">Pedidos de demonstração</h2><p className="text-xs text-muted-foreground">Apenas referências fictícias · {visible.length} resultados</p></div><Button size="sm" variant="outline" onClick={()=>{setSamples(initial);setFilter("Todos");}}>Repor exemplos</Button></div>
    <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><thead className="bg-muted/50"><tr>{["Referência","Situação","Observação de exemplo","Acções"].map(v=><th key={v} scope="col" className="px-4 py-3 font-medium">{v}</th>)}</tr></thead><tbody>{visible.map(s=><tr key={s.id} className="border-t"><td className="px-4 py-3 font-medium">{s.id}</td><td className="px-4 py-3"><span className={"rounded-full px-2 py-1 text-xs "+tone[s.status]}>{s.status}</span></td><td className="px-4 py-3 text-muted-foreground">{s.note}</td><td className="px-4 py-3"><Button variant="outline" size="sm" onClick={()=>{setNote(s.note);setSectionNotes(s.sectionNotes??{});setSelected(s.id);}}><Eye size={15}/> Consultar</Button></td></tr>)}</tbody></table>{!visible.length&&<p className="p-6 text-center text-sm text-muted-foreground">Nenhum exemplo nesta situação.</p>}</div>
   </section>
  </>}
  <Dialog open={!!item} onOpenChange={open=>{if(!open)setSelected(null);}}><DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-4xl"><DialogTitle>Revisão do exemplo {item?.id}</DialogTitle><DialogDescription>Alterações apenas nesta amostra temporária. Sem contacto, dados pessoais ou admissão.</DialogDescription>{item&&<><p className="text-sm">Situação: <strong>{item.status}</strong></p><ExampleReview reference={item.id} status={item.status} savedNotes={item.sectionNotes??{}} notes={sectionNotes} onNotes={setSectionNotes}/><label className="space-y-1 text-sm"><span>Observação de demonstração</span><select className="block w-full rounded-lg border bg-background p-2" value={note} onChange={e=>setNote(e.target.value)}>{notes.map(n=><option key={n}>{n}</option>)}</select></label><div className="flex flex-wrap gap-2"><Button variant="outline" onClick={()=>update(item.status)}>Guardar observação</Button>{item.status==="Pendente"&&<Button onClick={()=>update("Em análise")}>Iniciar análise</Button>}{item.status==="Em análise"&&<><Button onClick={()=>update("Aprovado")}>Aprovar exemplo</Button><Button variant="outline" onClick={()=>update("Não aprovado")}>Não aprovar exemplo</Button></>}</div></>}</DialogContent></Dialog>
 </div>;
}
