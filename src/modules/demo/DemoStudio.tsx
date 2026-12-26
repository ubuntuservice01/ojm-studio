import { Structure } from "../members/Structure";
import { useEffect, useRef, useState, type FormEvent } from "react";
import "./studio-header.css";
import { verifyAccount, type PreviewAccount } from "../login/account-auth";
import { ClipboardPlus, Home, LockKeyhole, LogOut, PanelLeftClose, PanelLeftOpen, Activity, Award, BarChart3, CalendarDays, ChevronRight, CircleDollarSign, ClipboardList, FileText, LayoutDashboard, Menu, Network, Search, Settings, Users, X, MessageSquare, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sections, demoUnits, type Section, type DemoRow } from "./demo-data";
import { DemoProfileSetup } from "./DemoProfileSetup";
import { StructureOverviewDemo } from "./StructureOverviewDemo";
import { DistrictBrowser } from "./DistrictBrowser";
import { unitsInDistrict, membersInScope, type DemoProfile, type DistrictLevel } from "./district-scope";
import { Dashboard } from "./Dashboard";
import { MeritDemo } from "./MeritDemo";
import { initialMerit } from "./merit-demo";
import { GlobalSearch } from "./GlobalSearch";
import { NotificationCenter } from "./NotificationCenter";
import { FloatingNavigation } from "./FloatingNavigation";
import { ActivityOverviewDemo } from "./ActivityOverviewDemo";
import { ProcessDemo, OfflinePreview } from "./PhaseTwoDemo";
import { initialProcesses } from "./phase-two-demo";
import { FinanceDemo, ArchiveDemo, CommunicationPreview, PhaseThreeOverview } from "./PhaseThreeDemo";
import { InstitutionalSamples } from "./InstitutionalSamples";
import { RegistrationDashboardDemo } from "./RegistrationDashboardDemo";
import { PhaseOnePreview } from "./PhaseOnePreview";
import {AggregateExportDialog} from "./AggregateExportDialog";
import { ReportPreview, LocalAudit } from "./ReportPreview";
import { makeDemoEvent, type DemoEvent, type LogDemoEvent } from "./demo-audit";

const navigation: {key:Section;label:string;icon:LucideIcon}[] = [
  {key:"painel",label:"Visão geral",icon:LayoutDashboard},
  {key:"membros",label:"Membros",icon:Users},
  {key:"registos",label:"Registos",icon:ClipboardPlus},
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
const panel = "rounded-xl border border-slate-200 bg-white shadow-sm";
const statusClass = (value:string) => ["Activo","Pago","Concluído"].includes(value) ? "bg-emerald-50 text-emerald-800" : ["Em análise","Em atraso","Submetido","Agendado"].includes(value) ? "bg-amber-50 text-amber-900" : "bg-slate-100 text-slate-700";

const DEMO_LOCK_DELAY = 50 * 1000;
const DEMO_UNLOCK_PASSWORD = "OJM2026";

function DemoLockScreen({ account, onUnlock, onExit }: { account?: PreviewAccount | null; onUnlock: () => void; onExit?: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    return () => { if (element?.open) element.close(); };
  }, []);

  async function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !password) return;
    const entered = password;
    setPassword("");
    setBusy(true);
    setError(false);
    try {
      const valid = account
        ? (await verifyAccount(account.email, entered)).id === account.id
        : entered === DEMO_UNLOCK_PASSWORD;
      if (valid) onUnlock();
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="sg-lock-title"
      aria-describedby="sg-lock-description"
      onCancel={event => event.preventDefault()}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-auto border-0 bg-slate-950 p-0 text-white backdrop:bg-slate-950"
    >
      <div className="flex min-h-full items-center justify-center bg-[radial-gradient(ellipse_at_top,_#591c24,_#0f172a_55%)] px-5 py-10">
        <section className="w-full max-w-sm rounded-3xl border border-white/15 bg-white/5 p-7 text-center shadow-2xl sm:p-9">
          <img src="/branding/OJM_Emblem.svg.webp" alt="OJM" className="mx-auto h-20 w-20 object-contain" />
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-red-300">SG-OJM · Demonstração</p>
          <div className="mx-auto mt-7 grid size-14 place-items-center rounded-2xl border border-white/15 bg-white/10"><LockKeyhole size={26} aria-hidden="true" /></div>
          <h1 id="sg-lock-title" className="mt-4 text-2xl font-bold">Sessão bloqueada</h1>
          <p id="sg-lock-description" className="mt-2 text-sm leading-relaxed text-slate-300">{account ? "Introduza a palavra-passe da sua conta para continuar." : "Introduza a palavra-passe de teste para continuar exactamente onde ficou."}</p>
          <form className="mt-6 space-y-3" onSubmit={unlock}>
            <label htmlFor="sg-lock-password" className="block text-left text-sm font-medium">{account ? "Palavra-passe da conta" : "Palavra-passe de demonstração"}</label>
            <input id="sg-lock-password" type="password" autoComplete={account ? "current-password" : "off"} required disabled={busy} value={password} onChange={event => { setPassword(event.target.value); setError(false); }} aria-invalid={error} aria-describedby="sg-lock-hint" className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-center text-base text-white outline-none focus:ring-2 focus:ring-red-400" />
            {error && <p role="alert" className="text-sm text-red-300">Não foi possível desbloquear. Verifique a palavra-passe e a ligação.</p>}
            <button type="submit" className="w-full rounded-xl bg-red-700 px-4 py-3 font-semibold text-white hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-white disabled:opacity-50" disabled={!password || busy}>{busy ? "A validar..." : "Desbloquear"}</button>
            <p id="sg-lock-hint" className="text-xs leading-relaxed text-slate-300">{account ? "A palavra-passe é validada pelo Supabase. O painel contém apenas dados fictícios." : "Palavra-passe de teste: OJM2026. Este bloqueio é apenas demonstrativo; não utilize dados ou credenciais reais."}</p>
          </form>
          {onExit && <button type="button" onClick={onExit} className="mt-5 rounded-lg px-3 py-2 text-sm text-slate-300 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-white">Terminar sessão de demonstração</button>}
        </section>
      </div>
    </dialog>
  );
}

export function DemoStudio({onExit,account,memberPanel,districtName}:{memberPanel?:React.ReactNode;districtName?:string;onExit?:()=>void;account?:PreviewAccount|null}) {
  const [active,setActive] = useState<Section>("painel");
  const [merit,setMerit]=useState(initialMerit);
  const [processes,setProcesses]=useState(initialProcesses);
  const [events,setEvents]=useState<DemoEvent[]>([]);
  const log:LogDemoEvent=(action,area,result)=>setEvents(prev=>[...prev,makeDemoEvent("DEMO-"+String(prev.length+1).padStart(4,"0"),action,area,result)]);
  const [profile,setProfile]=useState<DemoProfile|null>(account ? {provinceId:"PRO-01",districtId:"DIS-01"} : null);
  const [locked, setLocked] = useState(false);
  const hasProfile = profile !== null;

  useEffect(() => {
    if (!hasProfile || locked) return;
    let lastActivity = Date.now();
    function checkInactivity() {
      if (Date.now() - lastActivity >= DEMO_LOCK_DELAY) setLocked(true);
    }
    function registerActivity() {
      if (Date.now() - lastActivity >= DEMO_LOCK_DELAY) {
        setLocked(true);
      } else {
        lastActivity = Date.now();
      }
    }
    const events = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"] as const;
    events.forEach(event => window.addEventListener(event, registerActivity, { passive: true, capture: true }));
    document.addEventListener("visibilitychange", checkInactivity);
    window.addEventListener("focus", checkInactivity);
    const timer = window.setInterval(checkInactivity, 1000);
    return () => {
      events.forEach(event => window.removeEventListener(event, registerActivity, true));
      document.removeEventListener("visibilitychange", checkInactivity);
      window.removeEventListener("focus", checkInactivity);
      window.clearInterval(timer);
    };
  }, [hasProfile, locked]);
  const [allRows,setAllRows]=useState(()=>sections.membros.rows.map(r=>({...r})));
  const [level,setLevel]=useState<DistrictLevel|null>(null);
  const [mobile,setMobile] = useState(false);
  const [collapsed,setCollapsed] = useState(false);
  const [query,setQuery] = useState("");
  const [filter,setFilter] = useState("Todos");
  const [selected,setSelected] = useState<DemoRow|null>(null);
  const go = (key:Section) => {setLevel(null);setActive(key);setMobile(false);setQuery("");setFilter("Todos");setSelected(null);};
  const section = active==="painel" ? null : sections[active];
  const rows = section?.rows.filter(r => (filter==="Todos"||r.status===filter) && [r.title,r.id,r.detail,r.date,r.status].join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase().trim())) ?? [];
  if(!profile)return <DemoProfileSetup onCreate={p=>{setProfile(p);log("Perfil fictício iniciado","Demonstração","Concluído");}} {...(onExit?{onExit}:{})}/>;
  const district=demoUnits.find(u=>u.id===profile.districtId);
  // Presentation example only; do not change the fictional district or its scope.
  const districtDisplayName=districtName ?? district?.name ?? "Distrito";
  const province=demoUnits.find(u=>u.id===profile.provinceId);
  const scopedUnits=unitsInDistrict(profile);
  const scopedMembers=membersInScope(allRows,profile.districtId);
  const onMemberChange=(next:DemoRow[])=>setAllRows(prev=>[...prev.filter(r=>!membersInScope([r],profile.districtId).length),...next.filter(r=>scopedUnits.some(u=>u.id===r.unitId&&u.level==="Célula"))]);
  const openLevel=(value:DistrictLevel)=>{go("estrutura");setLevel(value);};
  return <div className="min-h-screen bg-slate-100/70 text-foreground">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-3">Saltar para o conteúdo</a>
    <FloatingNavigation items={navigation} active={active} district={districtDisplayName} mobile={mobile} collapsed={collapsed} onClose={()=>setMobile(false)} onCollapse={()=>setCollapsed(v=>!v)} onNavigate={go}/>
    <div className={"min-w-0 transition-[padding] duration-200 motion-reduce:transition-none "+(collapsed?"lg:pl-[5.5rem]":"lg:pl-[16.75rem]")}>
      <header className="sg-studio-header sticky top-3 z-20 mx-3 mt-3 flex min-h-[68px] flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl border px-3 py-2.5 text-white sm:mx-6 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <Button variant="outline" size="icon" className="sg-header-control size-9 lg:hidden" aria-label="Abrir menu" aria-expanded={mobile} aria-controls="sg-menu" onClick={()=>setMobile(true)}><Menu size={19}/></Button>
          <Button variant="outline" size="icon" className="sg-header-control hidden size-9 lg:inline-flex" aria-label={collapsed?"Expandir menu lateral":"Recolher menu lateral"} aria-expanded={!collapsed} aria-controls="sg-menu" onClick={()=>setCollapsed(v=>!v)}>{collapsed?<PanelLeftOpen size={18}/>:<PanelLeftClose size={18}/>}</Button>
          <div className="flex min-w-0 items-center gap-2.5">
            <img src="/branding/OJM_Emblem.svg.webp" alt="OJM" className="h-10 w-10 shrink-0 object-contain"/>
            <div className="min-w-0"><p className="max-w-[170px] truncate text-lg font-bold uppercase leading-tight tracking-tight" title={districtDisplayName}>{districtDisplayName}</p><p className="text-[11px] leading-snug text-white/85">SG-OJM · Demonstração</p></div>
          </div>
          <div className="ml-1 hidden items-center gap-2 border-l border-white/25 pl-3 2xl:flex"><button type="button" className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white" onClick={()=>go("painel")} aria-label="Ir para a visão geral"><Home size={16}/> SG-OJM</button><span className="max-w-[125px] truncate rounded-full bg-red-600 px-3 py-1.5 text-xs font-medium text-white">{active==="painel"?"Visão geral":section?.title}</span></div>
        </div>
        <div className="order-3 w-full min-w-0 md:order-none md:w-auto md:max-w-xl md:flex-1"><GlobalSearch items={navigation} onNavigate={go}/></div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <NotificationCenter/>
          <Button variant="outline" size="icon" className="sg-header-control size-9" aria-label="Bloquear sessão" title="Bloquear sessão" onClick={()=>setLocked(true)}><LockKeyhole size={17}/></Button>
          <span className="hidden rounded-full bg-red-600/90 px-3 py-1.5 text-xs font-semibold text-white sm:inline-flex">DEMO</span>
          <div className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-slate-900 shadow-sm" aria-label="Utilizador de demonstração">DT</div>
          {onExit&&<div className="border-l border-white/25 pl-2 sm:pl-3"><Button variant="outline" size="sm" className="sg-header-exit gap-1.5" onClick={onExit}><LogOut size={16}/> Sair</Button></div>}
        </div>
      </header>
      <main id="conteudo" className="mx-auto max-w-[1440px] space-y-4 p-4 sm:px-6 sm:py-4">
        {active!=="painel"&&active!=="membros"&&active!=="estrutura"&&<div className="flex flex-wrap items-start justify-between gap-4"><div><p className="mb-2 text-xs font-semibold uppercase tracking-widest text-emerald-700">{province?.name} · {district?.name}</p><h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{section?.title??"Visão geral"}</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">{section?.description??"Indicadores administrativos e estado dos registos de demonstração."}</p></div><div className="flex flex-wrap gap-2">{active==="relatorios"&&<AggregateExportDialog onLog={log}/>}<Button variant="outline" onClick={()=>go("painel")}>Voltar ao painel</Button></div></div>}
        {active==="membros"&&<><div className="flex flex-wrap justify-between gap-2"><h1 className="text-2xl font-bold">Processo Individual de Membro</h1><Button variant="outline" onClick={()=>go("painel")}>Voltar ao painel</Button></div>{memberPanel}</>}
        {active==="registos"&&<RegistrationDashboardDemo/>}
        {active==="relatorios"&&<ReportPreview onLog={log}/>}
        {active==="administracao"&&<><LocalAudit events={events}/><OfflinePreview/></>}
        {active==="processos"&&<ProcessDemo items={processes} onChange={setProcesses} onLog={log}/>}
        {active==="actividades"&&<ActivityOverviewDemo onLog={log}/>}
        {active==="quotas"&&<FinanceDemo onLog={log}/>}
        {active==="documentos"&&<ArchiveDemo onLog={log}/>}
        {active==="comunicacao"&&<CommunicationPreview/>}
        {active==="painel"? <><Dashboard onNavigate={go} onOpenLevel={openLevel} members={scopedMembers} units={scopedUnits} districtName={district?.name??"Distrito"}/><PhaseThreeOverview onNavigate={go}/></>: active==="estrutura"?<><Structure/><details className="mt-6"><summary className="cursor-pointer">Organograma de demonstração · Dados fictícios</summary><StructureOverviewDemo key={String(level)} initialLevel={level}/></details></>: active==="membros"?<details className="mt-6"><summary className="cursor-pointer">Exemplos de demonstração · Dados fictícios</summary><PhaseOnePreview onLog={log}/><InstitutionalSamples kind="ficha" onLog={log}/><AggregateExportDialog onLog={log}/><DistrictBrowser key={active+":"+String(level)} units={scopedUnits} members={scopedMembers} onChange={onMemberChange} districtId={profile.districtId} initialLevel={level} allMembers/></details>: active==="merito"?<MeritDemo state={merit} onChange={setMerit}/>: (active==="registos"||active==="processos"||active==="actividades"||active==="quotas"||active==="documentos"||active==="comunicacao")?null: section&&<section className={panel+" overflow-hidden"}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4 sm:p-5"><div className="flex w-full flex-wrap gap-2 sm:w-auto"><div className="relative min-w-0 flex-1"><Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"/><Input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Pesquisar registos..." aria-label="Pesquisar registos" className="min-w-0 pl-9 sm:w-64"/></div><select aria-label="Filtrar por situação" value={filter} onChange={e=>setFilter(e.target.value)} className="max-w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"><option>Todos</option>{Array.from(new Set(section.rows.map(r=>r.status))).map(s=><option key={s}>{s}</option>)}</select></div><p className="text-sm text-slate-500">{rows.length} de {section.rows.length} registos</p></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600"><tr>{section.columns.map(c=><th key={c} scope="col" className="px-5 py-4">{c}</th>)}<th scope="col" className="px-5 py-4">Detalhes</th></tr></thead><tbody className="divide-y divide-slate-100">{rows.map(r=><tr key={r.id} className="hover:bg-slate-50"><td className="px-5 py-4"><div className="font-semibold">{r.title}</div><div className="mt-1 text-xs text-slate-500">{r.id}</div></td><td className="px-5 py-4">{r.detail}</td><td className="px-5 py-4 text-slate-600">{r.date}</td><td className="px-5 py-4"><span className={"whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium "+statusClass(r.status)}>{r.status}</span></td><td className="px-5 py-4"><Button variant="ghost" size="sm" onClick={()=>setSelected(r)}>Ver <ChevronRight size={15}/></Button></td></tr>)}</tbody></table>{rows.length===0&&<div className="p-12 text-center text-sm text-slate-500">Nenhum registo de demonstração encontrado.</div>}</div>
          {selected&&<div className="border-t border-slate-200 bg-slate-50 p-5" aria-live="polite"><div className="flex items-center justify-between"><h2 className="font-bold">{selected.title}</h2><Button size="icon" variant="ghost" aria-label="Fechar detalhes" onClick={()=>setSelected(null)}><X size={18}/></Button></div><dl className="mt-3 grid gap-4 sm:grid-cols-3">{[[section.columns[1],selected.detail],[section.columns[2],selected.date],[section.columns[3],selected.status]].map(([k,v])=><div key={k}><dt className="text-xs text-slate-500">{k}</dt><dd className="mt-1 text-sm font-semibold">{v}</dd></div>)}</dl><p className="mt-4 text-xs text-slate-500">Apenas leitura · dados fictícios</p></div>}
        </section>}
        {active==="administracao"&&<details className="rounded-lg border border-border p-4 text-xs text-muted-foreground"><summary className="cursor-pointer font-medium">Licenças e componentes de terceiros</summary><p className="mt-2">Componente de interface baseado em <a href="https://shadcndashboard.dev/" target="_blank" rel="noreferrer" className="underline underline-offset-2">Shadcn Dashboard</a> (MIT).</p></details>}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 py-4 text-xs text-slate-500"><span>SG-OJM · Desenvolvido por <a href="https://ubuntuservice.digital/" target="_blank" rel="noopener noreferrer" className="font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-red-700">Ubuntu Service, Limitada</a></span><span className="flex items-center gap-2"><Activity size={14}/> Protótipo local · sem sincronização</span></footer>
      </main>
    </div>
    {locked && <DemoLockScreen account={account ?? null} onUnlock={()=>setLocked(false)} {...(onExit ? {onExit} : {})}/>}
  </div>;
}
