import { FloatingNavigation } from "./FloatingNavigation";
import { GlobalSearch } from "./GlobalSearch";
import { PanelLeftOpen, PanelLeftClose } from "lucide-react";
import { Button } from "@/components/ui/button";
import "../demo/studio-header.css";
const Dashboard = lazy(() => import("./Dashboard"));
import { lazy, Suspense, useState, useEffect } from "react";
import {
  Home,
  Users,
  Network,
  CalendarDays,
  FolderOpen,
  MessageSquare,
  Wallet,
  ClipboardList,
  FileText,
  Settings,
  ShieldCheck,
  Menu,
  LogOut,
  Award,
  Bell,
  RefreshCw,
  UserPlus,
  ArrowLeftRight,
} from "lucide-react";
import { api, db } from "../members/api";
import type { Profile } from "../members/model";
import { office } from "../members/office";
import { Structure } from "../members/Structure";
import {
  admin,
  writer,
  finance,
  list,
  rpc,
  csv,
  money,
  message,
  type Unit,
  type Item,
  type Person,
  type Info,
} from "./data";
import { Admin, Security } from "./Admin";
import { Operations } from "./Operations";
import "../members/members.css";
import "./studio.css";
const Members = lazy(() => import("../members/Members"));
const entries = [
  ["Visão geral", Home],
  ["Membros", Users],
  ["Registos", UserPlus, "Inscrição"],
  ["Estrutura", Network],
  ["Processos", ClipboardList, "Processo"],
  ["Transferências", ArrowLeftRight, "Transferência"],
  ["Actividades", CalendarDays, "Actividade", "Presença"],
  ["Mérito", Award, "Mérito"],
  ["Quotas e finanças", Wallet, "Quota", "Tarifa", "Despesa", "Fecho"],
  ["Documentos", FolderOpen, "Documento"],
  ["Comunicação", MessageSquare, "Comunicado"],
  ["Relatórios", FileText],
  ["Administração", Settings],
  ["Segurança", ShieldCheck],
] as const;
const dirty = () => !!document.querySelector('[data-dirty="yes"]');
export default function Studio({
  profile: p,
  exit,
}: {
  profile: Profile;
  exit: () => void;
}) {
  const [active, select] = useState("Visão geral"),
    [mobile, open] = useState(false),
    [small, collapse] = useState(false),
    [initial, setInitial] = useState(""),
    [key, renew] = useState(0);
  const [info, summary] = useState<Info>(),
    [people, persons] = useState<Person[]>([]),
    [units, orgs] = useState<Unit[]>([]),
    [news, announcements] = useState<Item[]>([]),
    [agenda, calendar] = useState<Item[]>([]),
    [notice, say] = useState(""),
    [busy, wait] = useState(false);
  const onlyFinance = p.perfil === "financeiro";
  const nav = entries.filter(([name]) => {
    if (onlyFinance)
      return [
        "Visão geral",
        "Quotas e finanças",
        "Comunicação",
        "Relatórios",
        "Segurança",
      ].includes(name);
    if (name === "Administração") return admin(p);
    if (name === "Registos") return writer(p);
    if (name === "Quotas e finanças") return finance(p);
    return true;
  });
  const current = nav.find((t) => t[0] === active);
  const types = current?.slice(2) as string[] | undefined;
  async function refresh() {
    wait(true);
    say("");
    try {
      const [stats, all, tree, posts, events] = await Promise.all([
        rpc<Info>("painel"),
        rpc<Person[]>("directorio"),
        office<{ orgaos: Unit[] }>("listar"),
        list("Comunicado"),
        onlyFinance ? Promise.resolve([]) : list("Actividade"),
      ]);
      summary(stats);
      persons(all);
      orgs(tree.orgaos);
      announcements(posts);
      calendar(events);
    } catch (e) {
      say(message(e));
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    void refresh();
    let access = Date.now();
    const touch = () => {
      access = Date.now();
    };
    const check = async () => {
      if (Date.now() - access > 15 * 60 * 1000) {
        exit();
        return;
      }
      try {
        const next = await api<Profile>("perfil");
        if (
          next.perfil !== p.perfil ||
          p.orgao !== next.orgao ||
          next.saude !== p.saude ||
          next.disciplina !== p.disciplina
        )
          exit();
      } catch (e) {
        if (navigator.onLine && message(e).includes("Sem perfil")) exit();
      }
    };
    const timer = setInterval(() => void check(), 30000);
    window.addEventListener("pointerdown", touch);
    window.addEventListener("keydown", touch);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pointerdown", touch);
      window.removeEventListener("keydown", touch);
    };
  }, []);
  function go(name: string, search = "") {
    if (dirty() && !confirm("Sair sem guardar as alterações?")) return;
    select(name);
    setInitial(search);
    renew((x) => x + 1);

    open(false);
    window.scrollTo(0, 0);
    void refresh();
  }
  const user = p.nome_emissor || p.perfil;
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Africa/Maputo",
  }).format(new Date());
  const upcoming = agenda
    .filter((x) => (x.dados["data"] ?? "") >= today)
    .sort((a, b) =>
      String(a.dados["data"]).localeCompare(String(b.dados["data"])),
    )
    .slice(0, 4);
  const metricList: [string, number | string, string][] = info
    ? [
        ["Membros", info.total, "Membros"],
        ["Activos", info.activos, "Membros"],
        ["Mulheres", info.mulheres, "Membros"],
        ["Homens", info.homens, "Membros"],
        ["Novos este mês", info.novos, "Membros"],
        ["Rascunhos", info.rascunhos, "Membros"],
        ["Pendentes", info.pendentes, "Processos"],
      ]
    : [];
  if (info && finance(p))
    metricList.push(
      ["Recebido este mês", money(info.recebido ?? 0), "Quotas e finanças"],
      ["Sem quota do mês", info.atraso ?? 0, "Quotas e finanças"],
    );
  const table = [
    ["N.º", "Membro", "Cartão", "Célula", "Situação"],
    ...people.map((x) => [
      x.numero,
      x.nome,
      x.cartao ?? "",
      x.celula ?? "",
      x.estado ?? "",
    ]),
  ];
  const totals = [
    ["Indicador", "Valor"],
    ...metricList.map(([n, v]) => [n, v]),
  ];
  const [read, seen] = useState(() =>
    sessionStorage.getItem("avisos-" + p.uid),
  );
  const count = news.filter((i) => i.numero > Number(read ?? 0)).length;
  const navigation = nav.map(([key, icon]) => ({ key, icon, label: key }));
  const districtDisplayName =
    p.nivel_emissao === "Nacional"
      ? "Moçambique"
      : p.nivel_emissao === "Provincial"
        ? p.provincia || p.distrito
        : p.distrito;
  return (
    <div className="min-h-screen bg-slate-100/70 text-foreground">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-3"
      >
        Saltar para o conteúdo
      </a>
      <FloatingNavigation
        level={p.nivel_emissao || "Distrito"}
        role={p.perfil}
        items={navigation}
        active={active}
        district={districtDisplayName}
        mobile={mobile}
        collapsed={small}
        onClose={() => open(false)}
        onCollapse={() => collapse((v) => !v)}
        onNavigate={go}
      />
      <div
        className={
          "min-w-0 transition-[padding] duration-200 motion-reduce:transition-none " +
          (small ? "lg:pl-[5.5rem]" : "lg:pl-[16.75rem]")
        }
      >
        <header className="sg-studio-header sticky top-3 z-20 mx-3 mt-3 flex min-h-[68px] flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl border px-3 py-2.5 text-white sm:mx-6 sm:px-5">
          <div className="flex min-w-0 items-center gap-1 sm:gap-2.5">
            <Button
              variant="outline"
              size="icon"
              className="sg-header-control size-9 lg:hidden"
              aria-label="Abrir menu"
              aria-expanded={mobile}
              aria-controls="sg-menu"
              onClick={() => open(true)}
            >
              <Menu size={19} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="sg-header-control hidden size-9 lg:inline-flex"
              aria-label={
                small ? "Expandir menu lateral" : "Recolher menu lateral"
              }
              aria-expanded={!small}
              aria-controls="sg-menu"
              onClick={() => collapse((v) => !v)}
            >
              {small ? (
                <PanelLeftOpen size={18} />
              ) : (
                <PanelLeftClose size={18} />
              )}
            </Button>
            <div className="flex min-w-0 items-center gap-1 sm:gap-2.5">
              <img
                src="/branding/OJM_Emblem.svg.webp"
                alt="OJM"
                className="size-8 sm:size-10 shrink-0 object-contain"
              />
              <div className="min-w-0">
                <p
                  className="max-w-[90px] sm:max-w-[170px] truncate text-sm sm:text-lg font-bold uppercase leading-tight tracking-tight"
                  title={districtDisplayName}
                >
                  {districtDisplayName}
                </p>
                <p className="text-[11px] leading-snug text-white/85">SG-OJM</p>
              </div>
            </div>
            <div className="ml-1 hidden items-center gap-2 border-l border-white/25 pl-3 2xl:flex">
              <button
                type="button"
                className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
                onClick={() => go("Visão geral")}
                aria-label="Ir para a visão geral"
              >
                <Home size={16} /> SG-OJM
              </button>
              <span className="max-w-[125px] truncate rounded-full bg-red-600 px-3 py-1.5 text-xs font-medium text-white">
                {active}
              </span>
            </div>
          </div>
          <div className="order-3 w-full min-w-0 md:order-none md:w-auto md:max-w-xl md:flex-1">
            <GlobalSearch
              people={onlyFinance ? [] : people}
              items={navigation}
              onNavigate={go}
            />
          </div>
          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <button
              className="sg-header-control relative grid size-9 place-items-center rounded-lg border"
              aria-label="Comunicados"
              onClick={() => {
                seen(String(news[0]?.numero ?? 0));
                sessionStorage.setItem(
                  "avisos-" + p.uid,
                  String(news[0]?.numero ?? 0),
                );
                go("Comunicação");
              }}
            >
              <Bell size={19} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 rounded-full px-1 bg-white text-red-700 text-xs">
                  {count}
                </span>
              )}
            </button>
            <button
              className="grid size-9 place-items-center rounded-full bg-white text-xs font-bold text-slate-900 shadow-sm"
              onClick={() => go("Segurança")}
              title={user}
              aria-label="Perfil e segurança"
            >
              {user[0]?.toUpperCase()}
            </button>
            <button
              className="sg-header-exit flex items-center gap-1.5 rounded-lg border p-2 text-sm"
              onClick={() => {
                if (!dirty() || confirm("Sair sem guardar alterações?")) exit();
              }}
              aria-label="Terminar sessão"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </header>
        <main
          id="conteudo"
          className="sg-live mx-auto max-w-[1440px] space-y-4 p-4 sm:px-6 sm:py-4"
        >
          {active === "Visão geral" && !onlyFinance && info && (
            <Suspense fallback={<p>A carregar gráficos…</p>}>
              <Dashboard
                key={key}
                info={info}
                members={people}
                units={units}
                agenda={agenda}
                districtName={districtDisplayName}
                onNavigate={go}
                refresh={() => go(active)}
                busy={busy}
              />
            </Suspense>
          )}
          <div className="pim space-y-4">
            {(active !== "Visão geral" || onlyFinance || !info) && (
              <>
                <div className="flex items-center justify-between gap-2">
                  <h1 className="font-bold text-xl sm:text-2xl">
                    {active === "Membros"
                      ? "Processo Individual de Membro"
                      : active === "Estrutura"
                        ? "Organização"
                        : active}
                  </h1>
                  <button
                    aria-label="Actualizar dados"
                    disabled={busy}
                    onClick={() => go(active, initial)}
                  >
                    <RefreshCw
                      size={16}
                      className={busy ? "animate-spin" : ""}
                    />
                  </button>
                </div>
              </>
            )}{" "}
            {notice && <p role="alert">{notice}</p>}
            {active === "Visão geral" && (
              <>
                {onlyFinance && (
                  <div className="sg-metrics">
                    {metricList
                      .filter(
                        (x) => !onlyFinance || x[2] === "Quotas e finanças",
                      )
                      .map(([label, value, target]) => (
                        <button key={label} onClick={() => go(target)}>
                          <span>{label}</span>
                          <strong>{value}</strong>
                        </button>
                      ))}
                  </div>
                )}
                {info && (
                  <div className="grid gap-4 md:grid-cols-2">
                    {!onlyFinance && (
                      <>
                        <section className="box">
                          <h2>Próximas actividades</h2>
                          {upcoming.map((i) => (
                            <p key={i.id}>
                              {i.dados["data"]} · {i.titulo}
                            </p>
                          ))}
                          {!upcoming.length && (
                            <p>Não há actividades agendadas.</p>
                          )}
                          <button onClick={() => go("Actividades")}>
                            Ver calendário
                          </button>
                        </section>
                        <section className="box">
                          <h2>Aniversários de hoje</h2>
                          <p>
                            {info.aniversarios?.join(", ") ||
                              "Nenhum aniversário hoje."}
                          </p>
                        </section>
                        <section className="box">
                          <h2>Estrutura</h2>
                          {Array.from(new Set(units.map((u) => u.nivel))).map(
                            (n) => (
                              <p key={n}>
                                {n} ·{" "}
                                {units.filter((x) => x.nivel === n).length}
                              </p>
                            ),
                          )}
                          <button onClick={() => go("Estrutura")}>
                            Consultar órgãos
                          </button>
                        </section>
                      </>
                    )}
                    <section className="box">
                      <h2>Comunicados</h2>
                      {news.slice(0, 3).map((i) => (
                        <p key={i.id}>{i.titulo}</p>
                      ))}
                      {!news.length && <p>Sem comunicados.</p>}
                      <button onClick={() => go("Comunicação")}>Abrir</button>
                    </section>
                  </div>
                )}
              </>
            )}
            <Suspense fallback={<p>A carregar…</p>}>
              {active === "Membros" && (
                <Members key={key} profile={p} initial={initial} />
              )}
              {active === "Estrutura" && <Structure key={key} />}
              {active === "Administração" && admin(p) && (
                <Admin key={key} units={units} profile={p} />
              )}
              {active === "Segurança" && <Security />}
              {types && types.length > 0 && (
                <Operations
                  key={key}
                  types={types}
                  people={people}
                  units={units}
                  p={p}
                  refresh={() => void refresh()}
                />
              )}
            </Suspense>
            {active === "Relatórios" && (
              <section className="box space-y-4">
                <h2>Indicadores e listagens</h2>
                <p>
                  Os relatórios por período estão disponíveis em cada módulo. Os
                  ficheiros com dados pessoais são confidenciais.
                </p>
                {["Indicadores", onlyFinance ? "Quotas do mês" : "Membros"].map(
                  (name, index) => {
                    const rows =
                      index === 0
                        ? totals
                        : onlyFinance
                          ? [
                              ["N.º", "Nome", "Quota do mês"],
                              ...people.map((i) => [
                                i.numero,
                                i.nome,
                                i.pago ? "Paga" : "Por pagar",
                              ]),
                            ]
                          : table;
                    return (
                      <div
                        className="flex gap-3 flex-wrap items-center"
                        key={name}
                      >
                        <strong>{name}</strong>
                        <button
                          onClick={() =>
                            void csv(name, rows).catch((e) => say(message(e)))
                          }
                        >
                          CSV
                        </button>
                        <button
                          onClick={() =>
                            void rpc("exportar")
                              .then(async () =>
                                (await import("./print")).report(name, rows),
                              )
                              .catch((e) => say(message(e)))
                          }
                        >
                          PDF
                        </button>
                      </div>
                    );
                  },
                )}
              </section>
            )}
            <footer className="text-xs py-6 text-slate-500 border-t">
              SG-OJM · Desenvolvido pela Ubuntu Service, Limitada · Todos os
              direitos reservados
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
