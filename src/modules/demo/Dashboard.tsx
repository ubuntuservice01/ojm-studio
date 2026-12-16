import { useId, useMemo, useState } from "react";
import { ArrowUpRight, CalendarDays, ClipboardList, FileText, Users, Clock3, CircleCheck, ChartNoAxesCombined, Info, type LucideIcon } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getDashboardData, type Period } from "./dashboard-data";
import type { Section } from "./demo-data";

const emerald = "#059669";
const blue = "#2563eb";
const violet = "#8b5cf6";
const palette = [emerald, "#f59e0b", blue, "#94a3b8"];
const tip = {borderRadius:12,border:"1px solid #e2e8f0",boxShadow:"0 8px 24px #0f172a12",fontSize:12};
const cardClass = "min-w-0 rounded-2xl border-slate-200 bg-white shadow-sm";
const axis = {fontSize:11,fill:"#64748b"};
const format = (value:number) => new Intl.NumberFormat("pt-MZ").format(value);
type SeriesKey = "registos" | "processos" | "documentos";
const lines: {key:SeriesKey;label:string;color:string}[] = [
  {key:"registos",label:"Membros",color:emerald},
  {key:"processos",label:"Processos",color:blue},
  {key:"documentos",label:"Documentos",color:violet}
];
type Metric = {label:string;value:number;icon:LucideIcon;section:Section;note:string;color:string};

export function Dashboard({onNavigate}:{onNavigate:(section:Section)=>void}) {
  const [period,setPeriod] = useState<Period>(14);
  const [visible,setVisible] = useState<SeriesKey[]>(["registos","processos","documentos"]);
  const [selectedStatus,setSelectedStatus] = useState<string|null>(null);
  const gradientId = useId().replace(/:/g,"");
  const data = useMemo(()=>getDashboardData(period),[period]);
  const metrics: Metric[] = [
    {label:"Novos registos",value:data.members.length,icon:Users,section:"membros",note:"Membros no período",color:"bg-emerald-50 text-emerald-700"},
    {label:"Processos",value:data.processes.length,icon:ClipboardList,section:"processos",note:"Registados no período",color:"bg-blue-50 text-blue-700"},
    {label:"Documentos",value:data.documents.length,icon:FileText,section:"documentos",note:"Arquivados no período",color:"bg-violet-50 text-violet-700"},
    {label:"Actividades concluídas",value:data.completed.length,icon:CalendarDays,section:"actividades",note:"Concluídas no período",color:"bg-amber-50 text-amber-700"},
  ];
  const open = data.processes.filter(r=>r.status!=="Concluído").length;
  const closed = data.processes.length-open;
  const selectedCount = selectedStatus ? data.status.find(s=>s.name===selectedStatus)?.value ?? 0 : data.members.length;
  const changePeriod = (value:Period) => {setPeriod(value);setSelectedStatus(null);};
  function toggle(key:SeriesKey) {
    setVisible(prev=>prev.includes(key) ? prev.length===1?prev:prev.filter(x=>x!==key) : [...prev,key]);
  }
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-xs text-slate-600"><Info size={15} className="text-emerald-700"/> Dados fictícios · referência: 16 Dez 2026</div>
      <div className="flex flex-wrap items-center gap-2"><CalendarDays className="text-slate-500" size={17}/><div role="group" aria-label="Período dos indicadores" className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">{([7,14,30] as const).map(p=><button key={p} aria-pressed={period===p} onClick={()=>changePeriod(p)} className={"rounded-lg px-3 py-2 text-xs font-semibold transition-colors "+(period===p?"bg-slate-900 text-white":"text-slate-600 hover:bg-slate-100")}>{p} dias</button>)}</div></div>
    </div>
    <section aria-label="Indicadores principais" className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4">{metrics.map(({label,value,icon:Icon,section,note,color})=><button key={label} onClick={()=>onNavigate(section)} className={cardClass+" group p-4 text-left transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md motion-reduce:transform-none sm:p-5"}><div className="mb-4 flex items-center justify-between"><div className={"grid size-10 place-items-center rounded-xl "+color}><Icon size={20}/></div><ArrowUpRight size={17} className="text-slate-400 group-hover:text-emerald-700"/></div><p className="text-sm font-medium text-slate-600">{label}</p><p className="mt-1 text-3xl font-bold tracking-tight tabular-nums">{format(value)}</p><p className="mt-2 text-xs text-slate-500">{note}</p></button>)}</section>
    <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
      <Card className={cardClass}>
        <CardHeader className="gap-3 pb-2"><div className="flex items-start justify-between"><div><CardTitle className="flex items-center gap-2 text-base"><ChartNoAxesCombined size={18} className="text-emerald-700"/> Evolução dos registos</CardTitle><CardDescription className="mt-1">Movimento diário por módulo</CardDescription></div></div><div className="flex flex-wrap gap-2" role="group" aria-label="Séries do gráfico">{lines.map(line=><button key={line.key} onClick={()=>toggle(line.key)} aria-pressed={visible.includes(line.key)} className={"flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs font-medium "+(visible.includes(line.key)?"border-slate-200 bg-white text-slate-700":"border-transparent bg-slate-100 text-slate-500 line-through")}><span className="size-2 rounded-full" style={{backgroundColor:line.color}}/>{line.label}</button>)}</div></CardHeader>
        <CardContent className="px-3 sm:px-5"><div className="h-[285px] w-full min-w-0" role="img" aria-label="Gráfico de evolução diária; os totais estão nos cartões acima"><ResponsiveContainer width="100%" height="100%" minWidth={0}><AreaChart data={data.series} margin={{top:10,right:12,left:-24,bottom:0}}><defs>{lines.map(line=><linearGradient key={line.key} id={gradientId+line.key} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={line.color} stopOpacity={0.23}/><stop offset="100%" stopColor={line.color} stopOpacity={0.015}/></linearGradient>)}</defs><CartesianGrid strokeDasharray="4 5" vertical={false} stroke="#e2e8f0"/><XAxis dataKey="day" tick={axis} axisLine={false} tickLine={false} minTickGap={20}/><YAxis allowDecimals={false} tick={axis} axisLine={false} tickLine={false}/><Tooltip contentStyle={tip} labelFormatter={label=>"Dia "+label}/>{lines.filter(line=>visible.includes(line.key)).map(line=><Area key={line.key} type="monotone" dataKey={line.key} name={line.label} stroke={line.color} fill={"url(#"+gradientId+line.key+")"} strokeWidth={2.5} activeDot={{r:4}} isAnimationActive={false}/>)}</AreaChart></ResponsiveContainer></div></CardContent>
      </Card>
      <Card className={cardClass}><CardHeader className="pb-1"><CardTitle className="text-base">Estado dos registos</CardTitle><CardDescription>Distribuição dos membros de teste</CardDescription></CardHeader><CardContent><div className="relative mx-auto h-[200px] w-full"><ResponsiveContainer width="100%" height="100%" minWidth={0}><PieChart><Pie data={data.status.filter(s=>s.value>0)} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={58} outerRadius={83} paddingAngle={3} cornerRadius={5} isAnimationActive={false}>{data.status.filter(s=>s.value>0).map(s=><Cell key={s.name} fill={palette[data.status.findIndex(v=>v.name===s.name)]??emerald} opacity={selectedStatus&&s.name!==selectedStatus?0.25:1}/>)}</Pie><Tooltip contentStyle={tip}/></PieChart></ResponsiveContainer><div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="text-3xl font-bold tabular-nums">{selectedCount}</span><span className="text-xs text-slate-500">{selectedStatus??"Registos"}</span></div></div><div className="grid grid-cols-2 gap-2">{data.status.map((s,i)=><button key={s.name} aria-pressed={selectedStatus===s.name} onClick={()=>setSelectedStatus(prev=>prev===s.name?null:s.name)} className={"flex items-center gap-2 rounded-lg border px-2 py-2 text-left text-xs "+(selectedStatus===s.name?"border-emerald-500 bg-emerald-50":"border-slate-100 hover:bg-slate-50")}><span className="size-2 shrink-0 rounded-full" style={{backgroundColor:palette[i]??emerald}}/><span className="min-w-0 flex-1 truncate text-slate-600">{s.name}</span><strong>{s.value}</strong></button>)}</div></CardContent></Card>
    </div>
    <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)]">
      <Card className={cardClass}><CardHeader className="pb-2"><CardTitle className="text-base">Tramitação de processos</CardTitle><CardDescription>Situação dos processos do período</CardDescription></CardHeader><CardContent><div className="grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-3"><Clock3 className="mb-2 text-amber-600" size={18}/><div className="text-xl font-bold">{open}</div><div className="text-xs text-slate-500">Em curso</div></div><div className="rounded-xl bg-slate-50 p-3"><CircleCheck className="mb-2 text-emerald-600" size={18}/><div className="text-xl font-bold">{closed}</div><div className="text-xs text-slate-500">Concluídos</div></div></div><div className="mt-4 h-[155px] w-full" role="img" aria-label="Processos por estado"><ResponsiveContainer width="100%" height="100%" minWidth={0}><BarChart data={data.processStatus} layout="vertical" margin={{top:4,right:10,bottom:0,left:12}}><XAxis type="number" allowDecimals={false} tick={axis} axisLine={false} tickLine={false}/><YAxis type="category" dataKey="name" width={79} tick={axis} axisLine={false} tickLine={false}/><Tooltip contentStyle={tip}/><Bar dataKey="value" name="Processos" fill={blue} radius={[0,5,5,0]} barSize={16} isAnimationActive={false}/></BarChart></ResponsiveContainer></div></CardContent></Card>
      <Card className={cardClass}><CardHeader className="pb-3"><div className="flex flex-wrap items-center justify-between gap-2"><div><CardTitle className="text-base">Registos recentes</CardTitle><CardDescription className="mt-1">Últimas entradas na amostra</CardDescription></div><Button variant="outline" size="sm" onClick={()=>onNavigate("relatorios")}>Ver relatórios <ArrowUpRight size={14}/></Button></div></CardHeader><CardContent className="px-3 sm:px-6"><div className="divide-y divide-slate-100">{data.recent.map(r=><button onClick={()=>onNavigate(r.section)} key={r.id} className="flex w-full items-center gap-3 rounded-md py-3 text-left transition hover:bg-slate-50"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-slate-100 text-xs font-bold text-slate-600">{r.id.split("-")[0]}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{r.title}</span><span className="block text-xs text-slate-500">{r.module} · {r.date}</span></span><span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">{r.status}</span></button>)}{data.recent.length===0&&<p className="py-8 text-center text-sm text-slate-500">Sem registos no período.</p>}</div></CardContent></Card>
    </div>
  </div>;
}
