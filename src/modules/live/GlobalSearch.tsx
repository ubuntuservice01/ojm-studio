import { useEffect, useRef, useState } from "react";
import {
  Search,
  ArrowRight,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { menuGroups, type NavigationItem } from "./FloatingNavigation";
import type { Person } from "./data";
import { Users } from "lucide-react";
type Section = string;
type SearchCategory = string;
const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
export function GlobalSearch({
  items,
  onNavigate,
  people,
}: {
  items: NavigationItem[];
  people: Person[];
  onNavigate: (section: string, q?: string) => void;
}) {
  const groups = menuGroups.filter((g) =>
    items.some((i) => g.keys.includes(i.key)),
  );
  const members = items.some((i) => i.key === "Membros");
  const searchCategories = [
    "Todos",
    ...groups.map((g) => g.label),
    ...(members ? ["Membros"] : []),
  ];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [category, setCategory] = useState<SearchCategory>("Todos");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const q = norm(query);
  const results = items.filter(
    (i) =>
      norm(i.label).includes(q) &&
      (category === "Todos" ||
        groups.some((g) => g.label === category && g.keys.includes(i.key))),
  );
  if (members && q && (category === "Todos" || category === "Membros")) {
    for (const x of people
      .filter((x) =>
        norm([x.nome, x.numero, x.cartao, x.celula].join(" ")).includes(q),
      )
      .slice(0, 8))
      results.push({
        key: "#" + x.numero,
        label: [x.nome, "N.º " + x.numero, x.celula]
          .filter(Boolean)
          .join(" · "),
        icon: Users,
      });
    results.push({
      key: "*",
      label: "Pesquisar em todos os membros",
      icon: Users,
    });
  }
  const changeOpen = (value: boolean) => {
    setOpen(value);
    setQuery("");
    setSelected(0);
    setCategory("Todos");
  };
  const choose = (key: Section) => {
    changeOpen(false);
    if (key === "*" || key.startsWith("#"))
      onNavigate("Membros", key === "*" ? query.trim() : key.slice(1));
    else onNavigate(key);
  };
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setQuery("");
        setSelected(0);
        setCategory("Todos");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
  useEffect(() => {
    list.current
      ?.querySelector('[data-selected="true"]')
      ?.scrollIntoView?.({ block: "nearest" });
  }, [selected]);
  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Pesquisar no sistema"
          className="sg-header-search flex h-11 w-full min-w-0 items-center gap-3 rounded-full border border-slate-300 bg-white px-3.5 text-left text-sm font-medium text-slate-700 shadow-sm transition hover:border-emerald-500 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Search size={20} className="shrink-0 text-emerald-700" />
          <span className="flex-1 truncate">Pesquisar no sistema...</span>
          <kbd className="hidden shrink-0 rounded border bg-white px-1.5 py-0.5 font-sans text-[11px] text-slate-500 md:inline">
            Ctrl K
          </kbd>
          <SlidersHorizontal size={16} className="shrink-0 text-slate-500" />
        </button>
      </DialogTrigger>
      <DialogContent
        className="flex max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl flex-col overflow-hidden rounded-2xl p-0 shadow-2xl"
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          input.current?.focus();
        }}
      >
        <div className="space-y-1 px-5 pt-5 pr-12">
          <DialogTitle>Pesquisa global</DialogTitle>
          <DialogDescription>
            {members
              ? "Pesquise por módulo, nome, processo ou cartão."
              : "Encontre e abra um módulo do sistema."}
          </DialogDescription>
        </div>
        <div className="relative mx-5">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <Input
            ref={input}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            placeholder="Pesquisar..."
            aria-label="Pesquisar módulos"
            className="h-11 pl-10"
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelected((v) =>
                  Math.min(v + 1, Math.max(0, results.length - 1)),
                );
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelected((v) => Math.max(0, v - 1));
              } else if (e.key === "Enter" && results[selected]) {
                e.preventDefault();
                choose(results[selected].key);
              }
            }}
          />
        </div>
        <div
          className="flex flex-wrap items-center gap-1.5 px-5"
          role="group"
          aria-label="Filtrar por categoria"
        >
          <SlidersHorizontal size={15} className="mr-1 text-muted-foreground" />
          {searchCategories.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              onClick={() => {
                setCategory(value);
                setSelected(0);
              }}
              className={
                "rounded-full border px-3 py-1.5 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring " +
                (category === value
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-border bg-background text-muted-foreground hover:bg-muted")
              }
            >
              {value}
            </button>
          ))}
        </div>
        <div
          ref={list}
          className="min-h-0 flex-1 overflow-y-auto px-3 pb-2"
          aria-label="Resultados da pesquisa"
        >
          <p className="px-2 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {query.trim() || category !== "Todos"
              ? "Resultados"
              : "Acesso rápido"}{" "}
            · {results.length}
          </p>
          {results.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              Nenhum resultado encontrado. Experimente outra pesquisa ou
              categoria.
            </p>
          ) : (
            results.map(({ key, label, icon: Icon }, i) => (
              <button
                type="button"
                key={key}
                data-selected={i === selected}
                onMouseEnter={() => setSelected(i)}
                onClick={() => choose(key)}
                className={
                  "flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring " +
                  (i === selected
                    ? "bg-muted font-medium"
                    : "hover:bg-muted/50")
                }
              >
                <Icon size={18} className="shrink-0 text-muted-foreground" />
                <span className="flex-1">{label}</span>
                <ArrowRight size={15} className="text-muted-foreground" />
              </button>
            ))
          )}
        </div>
        <div className="border-t bg-muted/30 px-5 py-3 text-xs text-muted-foreground">
          ↑ ↓ Navegar · Enter Abrir · Esc Fechar
        </div>
      </DialogContent>
    </Dialog>
  );
}
