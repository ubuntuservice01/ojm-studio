import { useState, useEffect } from "react";
import {
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
type Section = string;

export type NavigationItem = { key: Section; label: string; icon: LucideIcon };
export const menuGroups: { label: string; keys: Section[] }[] = [
  {
    label: "Área de trabalho",
    keys: ["Visão geral", "Membros", "Registos", "Estrutura"],
  },
  {
    label: "Gestão operacional",
    keys: ["Processos", "Transferências", "Actividades", "Mérito"],
  },
  {
    label: "Recursos e comunicação",
    keys: ["Quotas e finanças", "Documentos", "Comunicação"],
  },
  { label: "Sistema", keys: ["Relatórios", "Administração", "Segurança"] },
];
type Props = {
  items: NavigationItem[];
  active: Section;
  role: string;
  level: string;
  district: string;
  mobile: boolean;
  collapsed: boolean;
  onClose: () => void;
  onCollapse: () => void;
  onNavigate: (key: Section) => void;
};
export function FloatingNavigation({
  items,
  active,
  district,
  role,
  level,
  mobile,
  collapsed,
  onClose,
  onCollapse,
  onNavigate,
}: Props) {
  const [closed, setClosed] = useState<string[]>([]);
  useEffect(() => {
    if (!mobile) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [mobile, onClose]);
  const compact = collapsed && !mobile;
  const toggle = (label: string) =>
    setClosed((prev) =>
      prev.includes(label) ? prev.filter((v) => v !== label) : [...prev, label],
    );
  return (
    <>
      {mobile && (
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
        />
      )}
      <aside
        id="sg-menu"
        aria-label="Navegação do sistema"
        className={
          "fixed bottom-3 left-3 top-3 z-40 flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-slate-800 shadow-lg shadow-slate-900/5 transition-[width,transform,visibility] duration-200 motion-reduce:transition-none lg:visible lg:translate-x-0 " +
          (mobile
            ? "visible translate-x-0 w-[min(17rem,calc(100vw-1.5rem))]"
            : "invisible -translate-x-[110%] w-[min(17rem,calc(100vw-1.5rem))]") +
          (collapsed ? " lg:w-[4.75rem]" : " lg:w-[16rem]")
        }
      >
        <div
          className={
            "flex shrink-0 items-center gap-3 border-b border-slate-100 py-3 " +
            (compact ? "justify-center px-2" : "px-4")
          }
        >
          {!compact ? (
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">
                {level}
              </p>
              <p
                className="mt-1 break-words text-base font-bold uppercase leading-tight text-slate-900"
                title={district}
              >
                {district}
              </p>
            </div>
          ) : (
            <button
              type="button"
              onClick={onCollapse}
              aria-label="Expandir menu do distrito"
              title={district}
              className="grid size-10 place-items-center rounded-xl border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-slate-500"
            >
              <PanelLeftOpen size={19} />
            </button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Fechar menu"
            className="ml-auto size-8 shrink-0 lg:hidden"
          >
            <X size={18} />
          </Button>
        </div>
        <nav
          aria-label="Menu principal"
          className="sg-navigation-scroll min-h-0 flex-1 space-y-3 overflow-y-auto overflow-x-hidden px-2.5 py-3"
        >
          {menuGroups.map((group) => {
            const groupItems = group.keys
              .map((k) => items.find((item) => item.key === k))
              .filter((item): item is NavigationItem => Boolean(item));
            const expanded =
              compact ||
              !closed.includes(group.label) ||
              group.keys.includes(active);
            if (!groupItems.length) return null;
            return (
              <div key={group.label} className="space-y-1">
                {compact ? (
                  <div className="mx-auto h-px w-7 bg-slate-200" />
                ) : (
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => toggle(group.label)}
                    disabled={group.keys.includes(active)}
                    className="flex w-full items-center justify-between gap-1 rounded-md px-2 py-1 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      size={13}
                      className={
                        "shrink-0 transition-transform " +
                        (expanded ? "" : "-rotate-90")
                      }
                    />
                  </button>
                )}
                {expanded &&
                  groupItems.map(({ key, label, icon: Icon }) => (
                    <button
                      type="button"
                      key={key}
                      onClick={() => onNavigate(key)}
                      aria-label={label}
                      title={compact ? label : undefined}
                      aria-current={active === key ? "page" : undefined}
                      className={
                        "group flex w-full items-center gap-2.5 rounded-lg text-left text-[13px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring " +
                        (compact ? "justify-center px-0 py-3" : "px-2.5 py-2") +
                        " " +
                        (active === key
                          ? "bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-100"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")
                      }
                    >
                      <Icon size={18} className="shrink-0" />
                      {!compact && (
                        <>
                          <span className="min-w-0 flex-1 leading-snug">
                            {label}
                          </span>
                          {active === key && (
                            <ChevronRight size={14} className="shrink-0" />
                          )}
                        </>
                      )}
                    </button>
                  ))}
              </div>
            );
          })}
        </nav>
        <div className="shrink-0 border-t border-slate-100 p-2.5">
          {!compact && (
            <div className="mb-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <ShieldCheck size={15} className="text-emerald-700" /> {role}
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                Sessão iniciada
              </p>
            </div>
          )}
          <Button
            variant="ghost"
            className={
              "hidden w-full gap-2 text-slate-600 lg:flex " +
              (compact ? "justify-center px-0" : "justify-start")
            }
            aria-controls="sg-menu"
            aria-expanded={!compact}
            aria-label={compact ? "Expandir menu" : "Recolher menu"}
            title={compact ? "Expandir menu" : "Recolher menu"}
            onClick={onCollapse}
          >
            {compact ? (
              <PanelLeftOpen size={19} />
            ) : (
              <>
                <PanelLeftClose size={18} /> Recolher menu
              </>
            )}
          </Button>
        </div>
      </aside>
    </>
  );
}
