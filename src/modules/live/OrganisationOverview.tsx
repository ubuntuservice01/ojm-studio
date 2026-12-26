import {
  ArrowUpRight,
  Users,
  UserRoundCheck,
  Network,
  ChevronRight,
  Wallet,
  Clock3,
  CalendarDays,
} from "lucide-react";
import {
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FemaleSymbol, MaleSymbol } from "../demo/SexSymbols";
import { GenderDistributionChart } from "./GenderDistributionChart";
import { DashboardCard } from "../demo/DashboardCard";
import { money, type Info, type Unit } from "./data";
const districtLabels = {
  Zona: "Zonas",
  Localidade: "Localidades",
  Círculo: "Círculos",
  Célula: "Células",
};
const districtLevels = Object.keys(
  districtLabels,
) as (keyof typeof districtLabels)[];
export function OrganisationOverview({
  info,
  units,
  onNavigate,
}: {
  info: Info;
  units: Unit[];
  onNavigate: (name: string) => void;
}) {
  const d = {
    total: info.total,
    active: info.activos,
    men: info.homens,
    women: info.mulheres,
    unspecified: Math.max(0, info.total - info.homens - info.mulheres),
  };
  const nf = new Intl.NumberFormat("pt-MZ");
  const percent = (n: number) =>
    d.total ? Math.round((n / d.total) * 100) : 0;
  const cards = [
    {
      label: "Total de membros",
      value: d.total,
      caption: "Todos os registos",
      icon: Users,
      color: "bg-slate-100 text-slate-700",
    },
    {
      label: "Membros activos",
      value: d.active,
      caption: percent(d.active) + "% do total",
      icon: UserRoundCheck,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Mulheres",
      value: d.women,
      caption: percent(d.women) + "% do total",
      icon: FemaleSymbol,
      color: "bg-pink-50 text-pink-700",
    },
    {
      label: "Homens",
      value: d.men,
      caption: percent(d.men) + "% do total",
      icon: MaleSymbol,
      color: "bg-blue-50 text-blue-700",
    },
  ];
  return (
    <>
      <DashboardCard className="col-span-12 gap-0 overflow-hidden py-0">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0 border-b px-4 py-3 sm:px-5">
          <div>
            <CardTitle className="text-base">Composição do registo</CardTitle>
            <CardDescription className="mt-1">
              Totais gerais · independentes do filtro temporal
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("Membros")}
          >
            Membros <ArrowUpRight size={14} />
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
            {cards.map(({ label, value, caption, icon: Icon, color }) => (
              <button
                onClick={() => onNavigate("Membros")}
                key={label}
                className="text-left hover:bg-muted/60 min-w-0 bg-background p-3 sm:p-4"
              >
                <div
                  className={
                    "mb-2 grid size-9 place-items-center rounded-md " + color
                  }
                >
                  <Icon size={20} />
                </div>
                <div className="text-sm font-medium text-muted-foreground">
                  {label}
                </div>
                <div className="mt-1 text-2xl font-semibold tabular-nums">
                  {nf.format(value)}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {caption}
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </DashboardCard>
      <DashboardCard className="col-span-12 gap-0 overflow-hidden py-0 xl:col-span-6">
        <GenderDistributionChart
          women={d.women}
          men={d.men}
          unspecified={d.unspecified}
        />
      </DashboardCard>
      <DashboardCard className="col-span-12 gap-0 overflow-hidden py-0 xl:col-span-6">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0 border-b px-4 py-3 sm:px-5">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              <Network size={18} /> Estrutura organizativa
            </CardTitle>
            <CardDescription className="mt-1">
              Unidades subordinadas ao seu órgão · clique para abrir
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("Estrutura")}
          >
            Ver estrutura <ArrowUpRight size={14} />
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-2 gap-px bg-border">
            {districtLevels.map((l) => (
              <button
                key={l}
                onClick={() => onNavigate("Estrutura")}
                className="min-w-0 bg-background p-3 text-left hover:bg-muted/60 sm:p-4"
              >
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Ver unidades</span>
                  <ChevronRight size={15} />
                </div>
                <div className="mt-1 text-xl font-semibold tabular-nums">
                  {units.filter((u) => u.ativo && u.nivel === l).length}
                </div>
                <div className="mt-1 text-sm font-medium">
                  {districtLabels[l]}
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </DashboardCard>
      <DashboardCard className="col-span-12 gap-0 overflow-hidden py-0">
        <CardHeader className="border-b px-4 py-3 sm:px-5">
          <CardTitle className="text-base">Pendências e movimentos</CardTitle>
          <CardDescription>
            Resumo do órgão · quotas do mês actual
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
            {[
              {
                label: "Rascunhos",
                value: info.rascunhos,
                icon: Clock3,
                target: "Membros",
              },
              {
                label: "Pendentes",
                value: info.pendentes,
                icon: Clock3,
                target: "Processos",
              },
              {
                label: "Novos este mês",
                value: info.novos,
                icon: CalendarDays,
                target: "Membros",
              },
              ...(info.recebido == null
                ? []
                : [
                    {
                      label: "Quotas recebidas",
                      value: money(info.recebido),
                      icon: Wallet,
                      target: "Quotas e finanças",
                    },
                    {
                      label: "Sem quota do mês",
                      value: info.atraso,
                      icon: Wallet,
                      target: "Quotas e finanças",
                    },
                  ]),
            ].map(({ label, value, icon: Icon, target }) => (
              <button
                key={label}
                className="bg-background hover:bg-muted p-4 text-left"
                onClick={() => onNavigate(target)}
              >
                <Icon size={18} />
                <div className="mt-2 text-xs text-muted-foreground">
                  {label}
                </div>
                <strong>{value}</strong>
              </button>
            ))}
          </div>
        </CardContent>
      </DashboardCard>
    </>
  );
}
