import { useEffect, useId, useMemo, useState } from "react";
import { DashboardCard } from "../demo/DashboardCard";
import { OrganisationOverview } from "./OrganisationOverview";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  CalendarDays,
  ClipboardList,
  FileText,
  Users,
  Clock3,
  CircleCheck,
  ChartNoAxesCombined,
  type LucideIcon,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  list,
  csv,
  message,
  date,
  type Person,
  type Info,
  type Item,
  type Unit,
} from "./data";
import { RefreshCw } from "lucide-react";
type Period = 7 | 14 | 30;
type Section = string;
function counts(values: string[]) {
  const map = new Map<string, number>();
  for (const name of values) map.set(name, (map.get(name) ?? 0) + 1);
  return Array.from(map, ([name, value]) => ({ name, value }));
}
const iso = (ms: number) => new Date(ms + 7200000).toISOString().slice(0, 10);
const emerald = "#18181b";
const blue = "#64748b";
const violet = "#059669";
const palette = ["#059669", "#f59e0b", "#64748b", "#94a3b8"];
const tip = {
  borderRadius: 12,
  border: "1px solid #e2e8f0",
  boxShadow: "0 8px 24px #0f172a12",
  fontSize: 12,
};
const cardClass = "min-w-0 flex flex-col";
const axis = { fontSize: 11, fill: "#64748b" };
const format = (value: number) => new Intl.NumberFormat("pt-MZ").format(value);
type SeriesKey = "registos" | "processos" | "documentos";
const lines: { key: SeriesKey; label: string; color: string }[] = [
  { key: "registos", label: "Actividades", color: emerald },
  { key: "processos", label: "Processos", color: blue },
  { key: "documentos", label: "Documentos", color: violet },
];
type Metric = {
  label: string;
  value: number;
  icon: LucideIcon;
  section: Section;
  note: string;
  color: string;
};

export default function Dashboard({
  info,
  onNavigate,
  members,
  units,
  districtName,
  agenda,
  refresh,
  busy,
}: {
  info: Info;
  onNavigate: (name: string) => void;
  members: Person[];
  units: Unit[];
  districtName: string;
  agenda: Item[];
  refresh: () => void;
  busy: boolean;
}) {
  const [items, set] = useState<Item[]>();
  const [error, say] = useState("");
  useEffect(() => {
    let active = true;
    const from = iso(Date.now() - 30 * 86400000);
    Promise.all([list("Processo", from), list("Documento", from)])
      .then((rows) => {
        if (active) set(rows.flat());
      })
      .catch((e) => {
        if (active) say(message(e));
      });
    return () => {
      active = false;
    };
  }, []);
  const [period, setPeriod] = useState<Period>(14);
  const [visible, setVisible] = useState<SeriesKey[]>([
    "registos",
    "processos",
    "documentos",
  ]);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const gradientId = useId().replace(/:/g, "");
  const data = useMemo(() => {
    const now = Date.now();
    const days = Array.from({ length: period }, (_, i) =>
      iso(now - (period - i - 1) * 86400000),
    );
    const rows = [...(items ?? []), ...agenda]
      .map((x) => ({
        ...x,
        day: iso(Date.parse(x.criado)),
        title: x.titulo,
        module: x.tipo,
        date: date(x.criado),
        status: x.estado,
        section:
          x.tipo === "Documento"
            ? "Documentos"
            : x.tipo === "Processo"
              ? "Processos"
              : "Actividades",
      }))
      .filter((x) => days.includes(x.day))
      .sort((a, b) => b.numero - a.numero);
    const processes = rows.filter((x) => x.tipo === "Processo"),
      documents = rows.filter((x) => x.tipo === "Documento"),
      activities = rows.filter((x) => x.tipo === "Actividade");
    return {
      recent: rows.slice(0, 6),
      members,
      processes,
      documents,
      activities,
      status: counts(members.map((x) => x.estado || "Não indicado")),
      processStatus: counts(processes.map((x) => x.estado)),
      series: days.map((day) => ({
        day: day.slice(5).split("-").reverse().join("/"),
        registos: activities.filter((x) => x.day === day).length,
        processos: processes.filter((x) => x.day === day).length,
        documentos: documents.filter((x) => x.day === day).length,
      })),
    };
  }, [period, members, items, agenda]);
  const metrics: Metric[] = [
    {
      label: "Movimentos",
      value:
        data.processes.length + data.documents.length + data.activities.length,
      icon: Users,
      section: "Relatórios",
      note: "Total no período",
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Processos",
      value: data.processes.length,
      icon: ClipboardList,
      section: "Processos",
      note: "Registados no período",
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Documentos",
      value: data.documents.length,
      icon: FileText,
      section: "Documentos",
      note: "Arquivados no período",
      color: "bg-violet-50 text-violet-700",
    },
    {
      label: "Actividades registadas",
      value: data.activities.length,
      icon: CalendarDays,
      section: "Actividades",
      note: "Registadas no período",
      color: "bg-amber-50 text-amber-700",
    },
  ];
  const open = data.processes.filter((r) => r.status === "Pendente").length;
  const closed = data.processes.length - open;
  const selectedCount = selectedStatus
    ? (data.status.find((s) => s.name === selectedStatus)?.value ?? 0)
    : data.members.length;
  const changePeriod = (value: Period) => {
    setPeriod(value);
    setSelectedStatus(null);
  };
  function toggle(key: SeriesKey) {
    setVisible((prev) =>
      prev.includes(key)
        ? prev.length === 1
          ? prev
          : prev.filter((x) => x !== key)
        : [...prev, key],
    );
  }
  function exportCsv() {
    const rows = [
      ["Dia", "Actividades", "Processos", "Documentos"],
      ...data.series.map((r) => [r.day, r.registos, r.processos, r.documentos]),
    ];
    void csv("movimentos-" + period + "-dias", rows).catch((e) =>
      say(message(e)),
    );
  }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Visão geral</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Indicadores administrativos · {districtName}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={String(period)}
            onValueChange={(v) => {
              if (v === "7" || v === "14" || v === "30")
                changePeriod(Number(v) as Period);
            }}
          >
            <SelectTrigger
              aria-label="Período dos indicadores"
              className="w-[150px] bg-background"
            >
              <CalendarDays size={16} />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {([7, 14, 30] as const).map((p) => (
                <SelectItem key={p} value={String(p)}>
                  Últimos {p} dias
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            aria-label="Actualizar dados"
            disabled={busy}
            onClick={refresh}
          >
            <RefreshCw size={16} />
          </Button>
          <Button disabled={!items} onClick={exportCsv}>
            <Download size={16} /> Exportar CSV
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <OrganisationOverview
          info={info}
          units={units}
          onNavigate={onNavigate}
        />
        {error && (
          <p role="alert" className="col-span-12">
            {error}
          </p>
        )}
        {!items && !error && (
          <p className="col-span-12">A carregar movimentos…</p>
        )}
        {items && (
          <>
            <DashboardCard className={cardClass + " col-span-12 lg:col-span-7"}>
              <CardHeader className="gap-3 pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <ChartNoAxesCombined
                        size={18}
                        className="text-emerald-700"
                      />{" "}
                      Evolução dos registos
                    </CardTitle>
                    <CardDescription className="mt-1">
                      Movimento diário por módulo
                    </CardDescription>
                  </div>
                </div>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Séries do gráfico"
                >
                  {lines.map((line) => (
                    <button
                      key={line.key}
                      onClick={() => toggle(line.key)}
                      aria-pressed={visible.includes(line.key)}
                      className={
                        "flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs font-medium " +
                        (visible.includes(line.key)
                          ? "border-slate-200 bg-white text-slate-700"
                          : "border-transparent bg-slate-100 text-slate-500 line-through")
                      }
                    >
                      <span
                        className="size-2 rounded-full"
                        style={{ backgroundColor: line.color }}
                      />
                      {line.label}
                    </button>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="px-3 sm:px-5">
                <div
                  className="h-[240px] w-full min-w-0"
                  role="img"
                  aria-label="Gráfico de evolução diária; os totais estão nos cartões acima"
                >
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <AreaChart
                      data={data.series}
                      margin={{ top: 10, right: 12, left: -24, bottom: 0 }}
                    >
                      <defs>
                        {lines.map((line) => (
                          <linearGradient
                            key={line.key}
                            id={gradientId + line.key}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor={line.color}
                              stopOpacity={0.23}
                            />
                            <stop
                              offset="100%"
                              stopColor={line.color}
                              stopOpacity={0.015}
                            />
                          </linearGradient>
                        ))}
                      </defs>
                      <CartesianGrid
                        strokeDasharray="4 5"
                        vertical={false}
                        stroke="#e2e8f0"
                      />
                      <XAxis
                        dataKey="day"
                        tick={axis}
                        axisLine={false}
                        tickLine={false}
                        minTickGap={20}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={axis}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={tip}
                        labelFormatter={(label) => "Dia " + label}
                      />
                      {lines
                        .filter((line) => visible.includes(line.key))
                        .map((line) => (
                          <Area
                            key={line.key}
                            type="monotone"
                            dataKey={line.key}
                            name={line.label}
                            stroke={line.color}
                            fill={"url(#" + gradientId + line.key + ")"}
                            strokeWidth={2.5}
                            activeDot={{ r: 4 }}
                            isAnimationActive={false}
                          />
                        ))}
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </DashboardCard>
            <DashboardCard className="col-span-12 flex flex-col lg:col-span-5">
              <CardHeader className="border-b px-6 py-4">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Users size={16} className="text-muted-foreground" />{" "}
                  Indicadores do período
                </CardTitle>
                <CardDescription>
                  Seleccione um indicador para abrir o módulo
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 p-0">
                <div className="grid h-full grid-cols-2 gap-px bg-border">
                  {metrics.map(
                    ({ label, value, icon: Icon, section, note }) => (
                      <button
                        key={label}
                        onClick={() => onNavigate(section)}
                        className="group flex min-h-[112px] flex-col justify-between gap-3 bg-background p-4 text-left transition-colors hover:bg-muted/60 sm:p-6"
                      >
                        <div className="flex items-start justify-between">
                          <span className="w-fit rounded-md border p-2">
                            <Icon size={17} />
                          </span>
                          <ArrowUpRight
                            size={16}
                            className="text-muted-foreground group-hover:text-foreground"
                          />
                        </div>
                        <div>
                          <h3 className="text-2xl font-semibold tabular-nums">
                            {format(value)}
                          </h3>
                          <p className="text-sm">{label}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {note}
                          </p>
                        </div>
                      </button>
                    ),
                  )}
                </div>
              </CardContent>
            </DashboardCard>
            <DashboardCard
              className={cardClass + " col-span-12 md:col-span-6 lg:col-span-4"}
            >
              <CardHeader className="pb-1">
                <CardTitle className="text-base">
                  Situação dos registos
                </CardTitle>
                <CardDescription>
                  Distribuição dos membros · total geral
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative mx-auto h-[180px] w-full">
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <PieChart>
                      <Pie
                        data={data.status.filter((s) => s.value > 0)}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={58}
                        outerRadius={83}
                        paddingAngle={3}
                        cornerRadius={5}
                        isAnimationActive={false}
                      >
                        {data.status
                          .filter((s) => s.value > 0)
                          .map((s) => (
                            <Cell
                              key={s.name}
                              fill={
                                palette[
                                  data.status.findIndex(
                                    (v) => v.name === s.name,
                                  )
                                ] ?? emerald
                              }
                              opacity={
                                selectedStatus && s.name !== selectedStatus
                                  ? 0.25
                                  : 1
                              }
                            />
                          ))}
                      </Pie>
                      <Tooltip contentStyle={tip} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold tabular-nums">
                      {selectedCount}
                    </span>
                    <span className="text-xs text-slate-500">
                      {selectedStatus ?? "Registos"}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {data.status.map((s, i) => (
                    <button
                      key={s.name}
                      aria-pressed={selectedStatus === s.name}
                      onClick={() =>
                        setSelectedStatus((prev) =>
                          prev === s.name ? null : s.name,
                        )
                      }
                      className={
                        "flex items-center gap-2 rounded-md border px-2 py-2 text-left text-xs " +
                        (selectedStatus === s.name
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-slate-100 hover:bg-slate-50")
                      }
                    >
                      <span
                        className="size-2 shrink-0 rounded-full"
                        style={{ backgroundColor: palette[i] ?? emerald }}
                      />
                      <span className="min-w-0 flex-1 truncate text-slate-600">
                        {s.name}
                      </span>
                      <strong>{s.value}</strong>
                    </button>
                  ))}
                </div>
              </CardContent>
            </DashboardCard>

            <DashboardCard
              className={cardClass + " col-span-12 md:col-span-6 lg:col-span-4"}
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  Tramitação de processos
                </CardTitle>
                <CardDescription>
                  Situação dos processos do período
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-md border bg-muted/30 p-3">
                    <Clock3 className="mb-2 text-amber-600" size={18} />
                    <div className="text-xl font-bold">{open}</div>
                    <div className="text-xs text-slate-500">Em curso</div>
                  </div>
                  <div className="rounded-md border bg-muted/30 p-3">
                    <CircleCheck className="mb-2 text-emerald-600" size={18} />
                    <div className="text-xl font-bold">{closed}</div>
                    <div className="text-xs text-slate-500">Decididos</div>
                  </div>
                </div>
                <div
                  className="mt-4 h-[155px] w-full"
                  role="img"
                  aria-label="Processos por estado"
                >
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <BarChart
                      data={data.processStatus}
                      layout="vertical"
                      margin={{ top: 4, right: 10, bottom: 0, left: 12 }}
                    >
                      <XAxis
                        type="number"
                        allowDecimals={false}
                        tick={axis}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={79}
                        tick={axis}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip contentStyle={tip} />
                      <Bar
                        dataKey="value"
                        name="Processos"
                        fill={blue}
                        radius={[0, 5, 5, 0]}
                        barSize={16}
                        isAnimationActive={false}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </DashboardCard>
            <DashboardCard className="col-span-12 flex flex-col lg:col-span-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  Resumo de actividades
                </CardTitle>
                <CardDescription>
                  Actividades registadas no período
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between gap-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-4xl font-semibold tabular-nums">
                      {data.activities.length}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Registadas no período
                    </p>
                  </div>
                  <div className="rounded-md border p-3">
                    <CalendarDays size={22} />
                  </div>
                </div>
                <div className="space-y-2">
                  {data.activities.slice(0, 4).map((r) => (
                    <div
                      key={r.id}
                      className="flex items-center justify-between gap-3 border-b pb-3 text-sm"
                    >
                      <span>{r.title}</span>
                      <span className="text-xs text-muted-foreground">
                        {r.date}
                      </span>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-fit"
                  onClick={() => onNavigate("Actividades")}
                >
                  Ver actividades <ArrowRight size={16} />
                </Button>
              </CardContent>
            </DashboardCard>
            <DashboardCard className={cardClass + " col-span-12"}>
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">
                      Registos recentes
                    </CardTitle>
                    <CardDescription className="mt-1">
                      Últimas entradas no período
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onNavigate("Relatórios")}
                  >
                    Ver relatórios <ArrowUpRight size={14} />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="px-3 sm:px-6">
                <div className="divide-y divide-slate-100">
                  {data.recent.map((r) => (
                    <button
                      onClick={() => onNavigate(r.section)}
                      key={r.id}
                      className="flex w-full items-center gap-3 rounded-md py-3 text-left transition hover:bg-slate-50"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-slate-100 text-xs font-bold text-slate-600">
                        {r.module.slice(0, 2)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">
                          {r.title}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {r.module} · {r.date}
                        </span>
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
                        {r.status}
                      </span>
                    </button>
                  ))}
                  {data.recent.length === 0 && (
                    <p className="py-8 text-center text-sm text-slate-500">
                      Sem registos no período.
                    </p>
                  )}
                </div>
              </CardContent>
            </DashboardCard>
          </>
        )}{" "}
      </div>
    </div>
  );
}
