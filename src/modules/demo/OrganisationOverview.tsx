import { ArrowUpRight, Users, UserRoundCheck, UserRound, Network, ChevronRight, Wallet, Clock3, CalendarDays } from "lucide-react";
import { CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DashboardCard } from "./DashboardCard";
import { getOrganisationSummary } from "./organisation-summary";
import type { Section, DemoRow, DemoUnit } from "./demo-data";
import { districtLevels, districtLabels, type DistrictLevel } from "./district-scope";

export function OrganisationOverview({onNavigate,onOpenLevel,members,units}:{onNavigate:(section:Section)=>void;onOpenLevel:(level:DistrictLevel)=>void;members:DemoRow[];units:DemoUnit[]}) {
  const d=getOrganisationSummary(members,units);
  const nf=new Intl.NumberFormat("pt-MZ");
  const percent=(n:number)=>d.total?Math.round(n/d.total*100):0;
  const cards=[
    {label:"Total de membros",value:d.total,caption:"Todos os registos",icon:Users,color:"bg-slate-100 text-slate-700"},
    {label:"Membros activos",value:d.active,caption:percent(d.active)+"% do total",icon:UserRoundCheck,color:"bg-emerald-50 text-emerald-700"},
    {label:"Mulheres",value:d.women,caption:percent(d.women)+"% do total",icon:UserRound,color:"bg-violet-50 text-violet-700"},
    {label:"Homens",value:d.men,caption:percent(d.men)+"% do total",icon:UserRound,color:"bg-blue-50 text-blue-700"},
  ];
  return <>
    <DashboardCard className="col-span-12">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-4 sm:px-6">
        <div><CardTitle className="text-base">Composição do cadastro</CardTitle><CardDescription className="mt-1">Totais gerais de demonstração · independentes do filtro temporal</CardDescription></div>
        <Button variant="outline" size="sm" onClick={()=>onNavigate("membros")}>Membros <ArrowUpRight size={14}/></Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
          {cards.map(({label,value,caption,icon:Icon,color})=><div key={label} className="min-w-0 bg-background p-4 sm:p-5">
            <div className={"mb-4 grid size-10 place-items-center rounded-md "+color}><Icon size={20}/></div>
            <div className="text-sm font-medium text-muted-foreground">{label}</div><div className="mt-1 text-3xl font-semibold tabular-nums">{nf.format(value)}</div><div className="mt-1 text-xs text-muted-foreground">{caption}</div>
          </div>)}
        </div>
        <div className="space-y-2 border-t px-4 py-4 sm:px-6">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-medium"><span className="text-violet-700">Mulheres · {percent(d.women)}%</span><span className="text-blue-700">Homens · {percent(d.men)}%</span>{d.unspecified>0&&<span>Não indicado · {percent(d.unspecified)}%</span>}</div>
          <div className="flex h-3 overflow-hidden rounded-full bg-muted" aria-label="Distribuição agregada por género">{[{v:d.women,c:"bg-violet-500"},{v:d.men,c:"bg-blue-500"},{v:d.unspecified,c:"bg-slate-400"}].map((s,i)=><div key={i} className={s.c} style={{width:(d.total?s.v/d.total*100:0)+"%"}}/>)}</div>
        </div>
      </CardContent>
    </DashboardCard>
    <DashboardCard className="col-span-12">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-4 sm:px-6">
        <div><CardTitle className="flex items-center gap-2 text-base"><Network size={18}/> Estrutura organizativa</CardTitle><CardDescription className="mt-1">Unidades subordinadas ao distrito do perfil · clique para abrir</CardDescription></div>
        <Button variant="outline" size="sm" onClick={()=>onNavigate("estrutura")}>Ver estrutura <ArrowUpRight size={14}/></Button>
      </CardHeader>
      <CardContent className="p-0"><div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-2 xl:grid-cols-4">
        {districtLevels.map(l=><button key={l} onClick={()=>onOpenLevel(l)} className="min-w-0 bg-background p-4 text-left hover:bg-muted/60"><div className="flex items-center justify-between text-xs text-muted-foreground"><span>Ver unidades</span><ChevronRight size={15}/></div><div className="mt-2 text-2xl font-semibold tabular-nums">{units.filter(u=>u.level===l).length}</div><div className="mt-1 text-sm font-medium">{districtLabels[l]}</div></button>)}
      </div></CardContent>
    </DashboardCard>
    <DashboardCard className="col-span-12">
      <CardHeader className="border-b px-4 py-4 sm:px-6"><CardTitle className="text-base">Pendências administrativas e quotas</CardTitle><CardDescription>Resumo geral da amostra; montantes simulados em meticais</CardDescription></CardHeader>
      <CardContent className="p-0"><div className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
        {[{label:"Quotas pagas",value:nf.format(d.paid)+" MT",icon:Wallet,section:"quotas" as const},{label:"Quotas em atraso",value:nf.format(d.overdue)+" MT",icon:Wallet,section:"quotas" as const},{label:"Processos pendentes",value:nf.format(d.pendingProcesses),icon:Clock3,section:"processos" as const},{label:"Actividades agendadas",value:nf.format(d.scheduled),icon:CalendarDays,section:"actividades" as const}].map(({label,value,icon:Icon,section})=><button key={label} onClick={()=>onNavigate(section)} className="bg-background p-4 text-left transition hover:bg-muted/50 sm:p-5"><Icon size={18} className="mb-3 text-muted-foreground"/><div className="text-sm text-muted-foreground">{label}</div><div className="mt-1 text-xl font-semibold tabular-nums">{value}</div></button>)}
      </div></CardContent>
    </DashboardCard>
  </>;
}
