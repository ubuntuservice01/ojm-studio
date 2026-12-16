import { useState } from "react";
import { Activity, Award, BarChart3, CalendarDays, ChevronRight, CircleDollarSign, ClipboardList, FileText, LayoutDashboard, Menu, Network, Search, Settings, ShieldCheck, Users, X, MessageSquare, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sections, demoUnits, type Section, type DemoRow } from "./demo-data";
import { DemoProfileSetup } from "./DemoProfileSetup";
import { DistrictBrowser } from "./DistrictBrowser";
import { unitsInDistrict, membersInScope, type DemoProfile, type DistrictLevel } from "./district-scope";
import { Dashboard } from "./Dashboard";
import { MeritDemo } from "./MeritDemo";
import { initialMerit } from "./merit-demo";
import { GlobalSearch } from "./GlobalSearch";
import { NotificationCenter } from "./NotificationCenter";
import { InstitutionalSamples } from "./InstitutionalSamples";
import { PhaseOnePreview } from "./PhaseOnePreview";
import { ReportPreview, LocalAudit } from "./ReportPreview";
import { makeDemoEvent, type DemoEvent, type LogDemoEvent } from "./demo-audit";

const navigation: {key:Section;label:string;icon:LucideIcon}[] = [
  {key:"painel",label:"Visão geral",icon:LayoutDashboard},
  {key:"membros",label:"Membros",icon:Users},
  {key:"estrutura",label:"Estrutura",icon:Network},
  {key:"processos",label:"Processos",icon:ClipboardList},
  {key:"actividades",label:"Actividades",icon:CalendarDays},
  {key:"merito",label:"Reconhecimento e Mérito",icon:Award},
  {key:"quotas",label:"Quotas e finanças",icon:CircleDollarSign},
  {key:"documentos",label:"Documentos",icon:FileText},
  {key:"comunicacao",label:"Comunicação",icon:MessageSquare},
  {key:"relatorios",label:"Relatórios",icon:BarChart3},
  {key:"administracao",label:"Administração",icon:Settings}
];
const panel = "rounded-lg border border-slate-200 bg-white shadow-sm";
const statusClass = (value:string) => ["Activo","Pago","Concluído"].includes(value) ? "bg-emerald-50 text-emerald-800" : ["Em análise","Em atraso","Submetido","Agendado"].includes(value) ? "bg-amber-50 text-amber-900" : "bg-slate-100 text-slate-700";

export function DemoStudio({onExit}:{onExit?:()=>void}) {
  const [active,setActive] = useState<Section>("painel");
  const [merit,setMerit]=useState(initialMerit);
  const [events,setEvents]=useState<DemoEvent[]>([]);
  const log:LogDemoEvent=(action,area,result)=>setEvents(prev=>[...prev,makeDemoEvent("DEMO-"+String(prev.length+1).padStart(4,"0"),action,area,result)]);
  const [profile,setProfile]=useState<DemoProfile|null>(null);
  const [allRows,setAllRows]=useState(()=>sections.membros.rows.map(r=>({...r})));
  const [level,setLevel]=useState<DistrictLevel|null>(null);
  const [mobile,setMobile] = useState(false);
  const [query,setQuery] = useState("");
  const [filter,setFilter] = useState("Todos");
  const [selected,setSelected] = useState<DemoRow|null>(null);
  const go = (key:Section) => {setLevel(null);setActive(key);setMobile(false);setQuery("");setFilter("Todos");setSelected(null);};
  const section = active==="painel" ? null : sections[active];
  const rows = section?.rows.filter(r => (filter==="Todos"||r.status===filter) && [r.title,r.id,r.detail,r.date,r.status].join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase().trim())) ?? [];
  if(!profile)return <DemoProfileSetup onCreate={p=>{setProfile(p);log("Perfil fictício iniciado","Demonstração","Concluído");}} {...(onExit?{onExit}:{})}/>;
  const district=demoUnits.find(u=>u.id===profile.districtId);
  const province=demoUnits.find(u=>u.id===profile.provinceId);
  const scopedUnits=unitsInDistrict(profile);
  const scopedMembers=membersInScope(allRows,profile.districtId);
  const onMemberChange=(next:DemoRow[])=>setAllRows(prev=>[...prev.filter(r=>!membersInScope([r],profile.districtId).length),...next.filter(r=>scopedUnits.some(u=>u.id===r.unitId&&u.level==="Célula"))]);
  const openLevel=(value:DistrictLevel)=>{go("estrutura");setLevel(value);};
  return <div className="min-h-screen bg-background text-foreground">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-3">Saltar para o conteúdo</a>
    {mobile && <button aria-label="Fechar menu" className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" onClick={()=>setMobile(false)}/>}
    <aside id="sg-menu" className={"fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-border bg-sidebar text-sidebar-foreground shadow-sm transition-transform lg:translate-x-0 "+(mobile?"translate-x-0":"-translate-x-full")}>
      <div className="flex items-center gap-3 px-6 py-7"><div className="grid size-11 shrink-0 place-items-center rounded-xl bg-slate-900 font-black text-white">SG</div><div><div className="text-lg font-bold tracking-tight">SG-OJM</div><div className="text-xs text-muted-foreground">{district?.name??"Distrito"}</div></div><button onClick={()=>setMobile(false)} aria-label="Fechar" className="ml-auto lg:hidden"><X size={20}/></button></div>
      <div className="px-5 pb-3 text-[11px] font-semibold tracking-widest text-muted-foreground uppercase">Área de trabalho</div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3" aria-label="Menu principal">{navigation.map(({key,label,icon:Icon})=><button key={key} onClick={()=>go(key)} aria-current={active===key?"page":undefined} className={"flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition "+(active===key?"bg-slate-200 text-slate-950":"text-slate-600 hover:bg-slate-100")}><Icon size={19}/>{label}{active===key&&<ChevronRight size={15} className="ml-auto"/>}</button>)}</nav>
      <div className="m-4 rounded-xl border border-border p-4 text-xs leading-relaxed text-muted-foreground"><div className="mb-2 flex items-center gap-2 font-semibold text-foreground"><ShieldCheck size={16}/> Ambiente de demonstração</div>Sem dados pessoais reais. Sem ligação à produção.</div>
    </aside>
    <div className="lg:pl-60">
      <header className="sticky top-2 z-20 mx-3 mt-3 flex min-h-[72px] flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-2xl border border-slate-200/80 bg-white/95 px-3 py-3 shadow-lg shadow-slate-900/5 backdrop-blur-md sm:mx-6 sm:px-5">
        <div className="flex min-w-0 items-center gap-3"><Button variant="outline" size="icon" className="lg:hidden" aria-label="Abrir menu" aria-expanded={mobile} aria-controls="sg-menu" onClick={()=>setMobile(true)}><Menu size={20}/></Button><div className="truncate text-sm font-semibold">SG-OJM <span className="mx-2 hidden text-slate-300 xl:inline">/</span><span className="hidden font-normal text-slate-500 xl:inline">{active==="painel"?"Visão geral":section?.title}</span></div></div>
        <div className="order-3 w-full md:order-none md:w-auto md:min-w-0 md:max-w-xl md:flex-1"><GlobalSearch items={navigation} onNavigate={go}/></div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3"><NotificationCenter/>{onExit&&<Button variant="outline" size="sm" onClick={onExit}>Sair</Button>}<span className="hidden rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 sm:inline-flex">DEMO</span><div className="grid size-9 place-items-center rounded-full shadow-sm bg-emerald-100 text-xs font-bold text-emerald-900" aria-label="Utilizador de demonstração">DT</div></div>
      </header>
      <main id="conteudo" className="mx-auto max-w-[1440px] space-y-4 p-4 sm:p-6">
        {active!=="painel"&&<div className="flex flex-wrap items-start justify-between gap-4"><div><p className="mb-2 text-xs font-semibold uppercase tracking-widest text-emerald-700">{province?.name} · {district?.name}</p><h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{section?.title??"Visão geral"}</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">{section?.description??"Indicadores administrativos e estado dos registos de demonstração."}</p></div>{active!=="painel"&&<Button variant="outline" onClick={()=>go("painel")}>Voltar ao painel</Button>}</div>}
        {active==="membros"&&<><PhaseOnePreview onLog={log}/><InstitutionalSamples kind="ficha" onLog={log}/></>}
        {active==="relatorios"&&<ReportPreview onLog={log}/>}
        {active==="administracao"&&<LocalAudit events={events}/>}
        {active==="painel"? <Dashboard onNavigate={go} onOpenLevel={openLevel} members={scopedMembers} units={scopedUnits} districtName={district?.name??"Distrito"}/>: (active==="estrutura"||active==="membros")?<DistrictBrowser key={active+":"+String(level)} units={scopedUnits} members={scopedMembers} onChange={onMemberChange} districtId={profile.districtId} initialLevel={level} allMembers={active==="membros"}/>: active==="merito"?<MeritDemo state={merit} onChange={setMerit}/>: section&&<section className={panel+" overflow-hidden"}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4 sm:p-5"><div className="flex w-full flex-wrap gap-2 sm:w-auto"><div className="relative min-w-0 flex-1"><Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"/><Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Pesquisar registos..." aria-label="Pesquisar registos" className="min-w-0 pl-9 sm:w-64"/></div><select aria-label="Filtrar por situação" value={filter} onChange={e=>setFilter(e.target.value)} className="max-w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"><option>Todos</option>{Array.from(new Set(section.rows.map(r=>r.status))).map(s=><option key={s}>{s}</option>)}</select></div><p className="text-sm text-slate-500">{rows.length} de {section.rows.length} registos</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600"><tr>{section.columns.map(c=><th key={c} scope="col" className="px-5 py-4">{c}</th>)}<th scope="col" className="px-5 py-4">Detalhes</th></tr></thead><tbody className="divide-y divide-slate-100">{rows.map(r=><tr key={r.id} className="hover:bg-slate-50"><td className="px-5 py-4"><div className="font-semibold">{r.title}</div><div className="mt-1 text-xs text-slate-500">{r.id}</div></td><td className="px-5 py-4">{r.detail}</td><td className="px-5 py-4 text-slate-600">{r.date}</td><td className="px-5 py-4"><span className={"whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium "+statusClass(r.status)}>{r.status}</span></td><td className="px-5 py-4"><Button variant="ghost" size="sm" onClick={()=>setSelected(r)}>Ver <ChevronRight size={15}/></Button></td></tr>)}</tbody></table>{rows.length===0&&<div className="p-12 text-center text-sm text-slate-500">Nenhum registo de demonstração encontrado.</div>}</div>
          {selected&&<div className="border-t border-slate-200 bg-slate-50 p-5" aria-live="polite"><div className="flex items-center justify-between"><h2 className="font-bold">{selected.title}</h2><Button size="icon" variant="ghost" aria-label="Fechar detalhes" onClick={()=>setSelected(null)}><X size={18}/></Button></div><dl className="mt-3 grid gap-4 sm:grid-cols-3">{[[section.columns[1],selected.detail],[section.columns[2],selected.date],[section.columns[3],selected.status]].map(([k,v])=><div key={k}><dt className="text-xs text-slate-500">{k}</dt><dd className="mt-1 text-sm font-semibold">{v}</dd></div>)}</dl><p className="mt-4 text-xs text-slate-500">Apenas leitura · dados fictícios</p></div>}
        </section>}
        {active==="administracao"&&<details className="rounded-lg border border-border p-4 text-xs text-muted-foreground"><summary className="cursor-pointer font-medium">Licenças e componentes de terceiros</summary><p className="mt-2">Componente de interface baseado em <a href="https://shadcndashboard.dev/" target="_blank" rel="noreferrer" className="underline underline-offset-2">Shadcn Dashboard</a> (MIT).</p></details>}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 py-4 text-xs text-slate-500"><span>SG-OJM · Ubuntu Service, Limitada</span><span className="flex items-center gap-2"><Activity size={14}/> Protótipo local · sem sincronização</span></footer>
      </main>
    </div>
  </div>;
}
