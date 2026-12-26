import { FemaleSymbol, MaleSymbol } from "../demo/SexSymbols";
import { UserRound } from "lucide-react";
type Props = { women: number; men: number; unspecified: number };
export function GenderDistributionChart({ women, men, unspecified }: Props) {
  const total = women + men + unspecified;
  const groups = [
    { name: "Mulheres", value: women, color: "#ec4899", icon: FemaleSymbol },
    { name: "Homens", value: men, color: "#3b82f6", icon: MaleSymbol },
    {
      name: "Não indicado",
      value: unspecified,
      color: "#94a3b8",
      icon: UserRound,
    },
  ].filter((g, i) => i < 2 || g.value > 0);
  const fmt = new Intl.NumberFormat("pt-MZ", { maximumFractionDigits: 1 });
  const percent = (v: number) => (total ? (v / total) * 100 : 0);
  const segments = groups.map((g, i) => ({
    ...g,
    start: groups.slice(0, i).reduce((sum, s) => sum + percent(s.value), 0),
    length: percent(g.value),
  }));
  return (
    <section
      className="px-4 py-3 sm:px-5"
      aria-labelledby="demo-sex-chart-heading"
    >
      <h3 id="demo-sex-chart-heading" className="text-sm font-semibold">
        Distribuição por sexo
      </h3>
      <p className="mt-1 text-xs text-muted-foreground">
        Composição agregada dos membros
      </p>
      <div className="mx-auto mt-3 grid max-w-xl items-center gap-3 min-[480px]:grid-cols-[132px_minmax(0,1fr)] xl:gap-3">
        <svg
          viewBox="0 0 160 160"
          className="mx-auto size-[132px]"
          role="img"
          aria-label={
            "Total: " +
            total +
            "; " +
            groups
              .map(
                (g) =>
                  g.name +
                  ": " +
                  g.value +
                  " (" +
                  fmt.format(percent(g.value)) +
                  "%)",
              )
              .join("; ")
          }
        >
          <circle
            cx="80"
            cy="80"
            r="62"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="20"
          />
          {segments
            .filter((g) => g.length > 0)
            .map((g) => (
              <circle
                key={g.name}
                cx="80"
                cy="80"
                r="62"
                fill="none"
                stroke={g.color}
                strokeWidth="20"
                pathLength="100"
                strokeDasharray={g.length + " " + (100 - g.length)}
                strokeDashoffset={-g.start}
                transform="rotate(-90 80 80)"
              />
            ))}
          <text
            x="80"
            y="79"
            textAnchor="middle"
            className="fill-foreground text-[28px] font-semibold tabular-nums"
          >
            {fmt.format(total)}
          </text>
          <text
            x="80"
            y="97"
            textAnchor="middle"
            className="fill-muted-foreground text-[10px]"
          >
            Total de membros
          </text>
        </svg>
        <div className="space-y-2">
          {groups.map((g) => (
            <div
              key={g.name}
              className="flex items-center justify-between gap-2 rounded-lg border bg-background px-2.5 py-2"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-md"
                  style={{ color: g.color, backgroundColor: g.color + "18" }}
                  aria-hidden="true"
                >
                  <g.icon size={19} />
                </span>
                <span className="text-sm font-medium">{g.name}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <strong className="text-base tabular-nums">
                  {fmt.format(g.value)}
                </strong>
                <span className="min-w-[42px] text-right text-xs tabular-nums text-muted-foreground">
                  {fmt.format(percent(g.value))}%
                </span>
              </div>
            </div>
          ))}
          {total === 0 && (
            <p className="text-xs text-muted-foreground">
              Sem registos disponíveis.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
