import { useState } from "react";
import { Activity, ArrowRight, BarChart3, CalendarDays, CheckCircle2, ChevronRight, CircleDollarSign, ClipboardList, FileText, LayoutDashboard, Menu, Network, Search, Settings, ShieldCheck, Users, X, MessageSquare, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sections, type Section, type DemoRow } from "./demo-data";

const navigation: {key:Section;label:string;icon:LucideIcon}[] = [
  {key:"painel",label:"Visão geral",icon:LayoutDashboard},
  {key:"membros",label:"Membros",icon:Users},
  {key:"estrutura",label:"Estrutura",icon:Network},
  {key:"processos",label:"Processos",icon:ClipboardList},
  {key:"actividades",label:"Actividades",icon:CalendarDays},
  {key:"quotas",label:"Quotas e finanças",icon:CircleDollarSign},
  {key:"documentos",label:"Documentos",icon:FileText},
  {key:"comunicacao",label:"Comunicação",icon:MessageSquare},
  {key:"relatorios",label:"Relatórios",icon:BarChart3},
  {key:"administracao",label:"Administração",icon:Settings}
];
const panel = "rounded-2xl border border-slate-200 bg-white shadow-sm";
const statusClass = (value:string) => ["Activo","Pago","Concluído"].includes(value) ? "bg-emerald-50 text-emerald-800" : ["Em análise","Em atraso","Submetido","Agendado"].includes(value) ? "bg-amber-50 text-amber-900" : "bg-slate-100 text-slate-700";

export function DemoStudio() {
  const [active,setActive] = useState<Section>("painel");
  const [mobile,setMobile] = useState(false);
  const [query,setQuery] = useState("");
  const [filter,setFilter] = useState("Todos");
  const [selected,setSelected] = useState<DemoRow|null>(null);
  const go = (key:Section) => {setActive(key);setMobile(false);setQuery("");setFilter("Todos");setSelected(null);};
  const section = active==="painel" ? null : sections[active];
  const rows = section?.rows.filter(r => (filter==="Todos"||r.status===filter) && [r.title,r.id,r.detail,r.date,r.status].join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase().trim())) ?? [];
  const totals = [
    {label:"Membros de exemplo",value:sections.membros.rows.length,icon:Users,section:"membros" as const,sub:"Registos sintéticos"},
    {label:"Bases de exemplo",value:sections.estrutura.rows.filter(r=>r.detail==="Base").length,icon:Network,section:"estrutura" as const,sub:"Estrutura simulada"},
    {label:"Processos em curso",value:sections.processos.rows.filter(r=>r.status!=="Concluído").length,icon:ClipboardList,section:"processos" as const,sub:"Demonstração"},
    {label:"Actividades agendadas",value:sections.actividades.rows.filter(r=>r.status==="Agendado").length,icon:CalendarDays,section:"actividades" as const,sub:"Agenda de teste"}
  ];
  return <div className="min-h-screen bg-slate-50 text-slate-900">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-3">Saltar para o conteúdo</a>
    {mobile && <button aria-label="Fechar menu" className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" onClick={()=>setMobile(false)}/>}
    <aside id="sg-menu" className={"fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-950 text-slate-100 transition-transform lg:translate-x-0 "+(mobile?"translate-x-0":"-translate-x-full")}>
      <div className="flex items-center gap-3 px-6 py-7"><div className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-600 font-black text-white">SG</div><div><div className="text-lg font-bold tracking-tight">SG-OJM</div><div className="text-xs text-slate-400">Lichinga · Gestão interna</div></div><button onClick={()=>setMobile(false)} aria-label="Fechar" className="ml-auto lg:hidden"><X size={20}/></button></div>
      <div className="px-5 pb-3 text-[11px] font-semibold tracking-widest text-slate-400 uppercase">Área de trabalho</div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3" aria-label="Menu principal">{navigation.map(({key,label,icon:Icon})=><button key={key} onClick={()=>go(key)} aria-current={active===key?"page":undefined} className={"flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition "+(active===key?"bg-emerald-700 text-white":"text-slate-300 hover:bg-slate-800")}><Icon size={19}/>{label}{active===key&&<ChevronRight size={15} className="ml-auto"/>}</button>)}</nav>
      <div className="m-4 rounded-xl border border-slate-700 p-4 text-xs leading-relaxed text-slate-300"><div className="mb-2 flex items-center gap-2 font-semibold text-white"><ShieldCheck size={16}/> Ambiente de demonstração</div>Sem dados pessoais reais. Sem ligação à produção.</div>
    </aside>
    <div className="lg:pl-64">
      <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 sm:px-8"><div className="flex min-w-0 items-center gap-3"><Button variant="outline" size="icon" className="lg:hidden" aria-label="Abrir menu" aria-expanded={mobile} aria-controls="sg-menu" onClick={()=>setMobile(true)}><Menu size={20}/></Button><div className="truncate text-sm font-semibold">SG-OJM <span className="mx-2 hidden text-slate-300 sm:inline">/</span><span className="hidden font-normal text-slate-500 sm:inline">{active==="painel"?"Visão geral":section?.title}</span></div></div><div className="flex items-center gap-3"><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">DEMO</span><div className="grid size-9 place-items-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-900" aria-label="Utilizador de demonstração">DT</div></div></header>
      <main id="conteudo" className="mx-auto max-w-[1440px] space-y-6 p-4 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="mb-2 text-xs font-semibold uppercase tracking-widest text-emerald-700">Sistema de gestão · Lichinga</p><h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{section?.title??"Visão geral"}</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">{section?.description??"Acompanhe os principais módulos do sistema num só lugar. Todos os registos apresentados são fictícios."}</p></div>{active!=="painel"&&<Button variant="outline" onClick={()=>go("painel")}>Voltar ao painel</Button>}</div>
        {active==="painel"? <>
          <section className="overflow-hidden rounded-2xl bg-emerald-950 p-6 text-white sm:p-8"><div className="flex flex-wrap items-center justify-between gap-4"><div className="max-w-xl"><div className="mb-3 flex items-center gap-2 text-sm text-emerald-200"><CheckCircle2 size={17}/> Protótipo navegável · v0.1</div><h2 className="text-2xl font-bold">Gestão organizada, num só espaço.</h2><p className="mt-2 text-sm leading-relaxed text-emerald-100">Explore a estrutura do sistema, os registos de exemplo e o painel de indicadores antes da integração segura com a base de dados.</p></div><Button onClick={()=>go("membros")} className="bg-white text-emerald-950 hover:bg-emerald-50">Explorar cadastro <ArrowRight size={16}/></Button></div></section>
          <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">{totals.map(({label,value,icon:Icon,section:key,sub})=><button key={key} onClick={()=>go(key)} className={panel+" p-4 text-left transition hover:border-emerald-600 sm:p-5"}><div className="mb-4 grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-800"><Icon size={20}/></div><p className="text-xs font-medium text-slate-600 sm:text-sm">{label}</p><div className="mt-1 text-3xl font-bold tabular-nums">{value}</div><div className="mt-2 text-xs text-slate-500">{sub}</div></button>)}</section>
          <div className="grid gap-5 xl:grid-cols-2">
            <section className={panel+" p-5 sm:p-6"}><h2 className="text-lg font-bold">Registos por estado</h2><p className="mt-1 text-sm text-slate-500">Amostra sintética do cadastro</p><div className="mt-6 space-y-5">{["Activo","Inactivo","Transferido"].map(s=>{const count=sections.membros.rows.filter(r=>r.status===s).length;return <div key={s}><div className="mb-2 flex justify-between text-sm"><span>{s}</span><span className="font-semibold tabular-nums">{count}</span></div><div className="h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-600" style={{width:count/sections.membros.rows.length*100+"%"}}/></div></div>})}</div></section>
            <section className={panel+" p-5 sm:p-6"}><div className="flex items-center justify-between gap-2"><h2 className="text-lg font-bold">Agenda de exemplo</h2><button onClick={()=>go("actividades")} className="text-sm font-semibold text-emerald-800">Ver agenda</button></div><div className="mt-4 divide-y divide-slate-100">{sections.actividades.rows.map(r=><div key={r.id} className="flex items-center gap-3 py-4"><div className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600"><CalendarDays size={20}/></div><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{r.title}</p><p className="text-xs text-slate-500">{r.date} · {r.detail}</p></div><span className={"rounded-full px-2 py-1 text-xs "+statusClass(r.status)}>{r.status}</span></div>)}</div></section>
          </div>
          <section className={panel+" p-5 sm:p-6"}><h2 className="mb-4 text-lg font-bold">Acesso aos módulos</h2><div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{navigation.slice(1).map(({key,label,icon:Icon})=><button key={key} onClick={()=>go(key)} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-left text-sm font-medium hover:bg-slate-50"><Icon size={19} className="text-emerald-700"/>{label}<ChevronRight size={16} className="ml-auto text-slate-400"/></button>)}</div></section>
        </>:section&&<section className={panel+" overflow-hidden"}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4 sm:p-5"><div className="flex w-full flex-wrap gap-2 sm:w-auto"><div className="relative min-w-0 flex-1"><Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"/><Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Pesquisar registos..." aria-label="Pesquisar registos" className="min-w-0 pl-9 sm:w-64"/></div><select aria-label="Filtrar por estado" value={filter} onChange={e=>setFilter(e.target.value)} className="max-w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"><option>Todos</option>{Array.from(new Set(section.rows.map(r=>r.status))).map(s=><option key={s}>{s}</option>)}</select></div><p className="text-sm text-slate-500">{rows.length} de {section.rows.length} registos</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600"><tr>{section.columns.map(c=><th key={c} scope="col" className="px-5 py-4">{c}</th>)}<th scope="col" className="px-5 py-4">Detalhes</th></tr></thead><tbody className="divide-y divide-slate-100">{rows.map(r=><tr key={r.id} className="hover:bg-slate-50"><td className="px-5 py-4"><div className="font-semibold">{r.title}</div><div className="mt-1 text-xs text-slate-500">{r.id}</div></td><td className="px-5 py-4">{r.detail}</td><td className="px-5 py-4 text-slate-600">{r.date}</td><td className="px-5 py-4"><span className={"whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium "+statusClass(r.status)}>{r.status}</span></td><td className="px-5 py-4"><Button variant="ghost" size="sm" onClick={()=>setSelected(r)}>Ver <ChevronRight size={15}/></Button></td></tr>)}</tbody></table>{rows.length===0&&<div className="p-12 text-center text-sm text-slate-500">Nenhum registo de demonstração encontrado.</div>}</div>
          {selected&&<div className="border-t border-slate-200 bg-slate-50 p-5" aria-live="polite"><div className="flex items-center justify-between"><h2 className="font-bold">{selected.title}</h2><Button size="icon" variant="ghost" aria-label="Fechar detalhes" onClick={()=>setSelected(null)}><X size={18}/></Button></div><dl className="mt-3 grid gap-4 sm:grid-cols-3">{[[section.columns[1],selected.detail],[section.columns[2],selected.date],[section.columns[3],selected.status]].map(([k,v])=><div key={k}><dt className="text-xs text-slate-500">{k}</dt><dd className="mt-1 text-sm font-semibold">{v}</dd></div>)}</dl><p className="mt-4 text-xs text-slate-500">Apenas leitura · dados fictícios</p></div>}
        </section>}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 py-4 text-xs text-slate-500"><span>SG-OJM · Ubuntu Link, Lda</span><span className="flex items-center gap-2"><Activity size={14}/> Protótipo local · sem sincronização</span></footer>
      </main>
    </div>
  </div>;
}
