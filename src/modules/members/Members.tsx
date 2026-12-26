import { admin, csv, type Unit } from "../live/data";
import { office } from "./office";
import { demoId } from "./example";
import { useEffect, useState } from "react";
import { Search, Printer, Download, Plus } from "lucide-react";
import { api, getFile, saveBlob } from "./api";
import { Editor } from "./Editor";
import { Photo } from "./Photo";
import {
  allowed,
  fields,
  incomplete,
  notes,
  rows,
  sections,
  unpack,
  type Case,
  type Hit,
  type Profile,
} from "./model";
import "./members.css";

function Detail({
  m,
  p,
  edit,
  back,
}: {
  m: Case;
  p: Profile;
  edit: () => void;
  back: () => void;
}) {
  const f = unpack(m);
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function run(task: () => Promise<void>) {
    setError("");
    setBusy(true);
    try {
      await task();
    } catch {
      setError(
        "Não foi possível concluir. Verifique o acesso e tente novamente.",
      );
    } finally {
      setBusy(false);
    }
  }
  function exportCase(print: boolean) {
    return run(async () => {
      const fresh =
        m.id === demoId
          ? m
          : await api<Case>(print ? "impressão" : "PDF", { id: m.id });
      await (await import("./pdf")).output(fresh, p, print);
    });
  }
  return (
    <fieldset disabled={busy} className="space-y-4 min-w-0">
      <div className="flex flex-wrap gap-2">
        <button onClick={back}>← Pesquisa</button>
        {admin(p) && (
          <button
            onClick={() =>
              void run(async () => {
                if (
                  confirm(
                    m.arquivado
                      ? "Restaurar este processo?"
                      : "Arquivar este processo?",
                  )
                ) {
                  await api(m.arquivado ? "restaurar" : "arquivar", {
                    id: m.id,
                  });
                  back();
                }
              })
            }
          >
            {m.arquivado ? "Restaurar" : "Arquivar"}
          </button>
        )}
        {!m.arquivado && m.id !== demoId && p.perfil !== "consulta" && (
          <button className="primary" onClick={edit}>
            {m.draft ? "Continuar rascunho" : "Editar"}
          </button>
        )}
        <button onClick={() => void exportCase(false)}>
          <Download size={16} />
          Descarregar PDF
        </button>
        <button onClick={() => void exportCase(true)}>
          <Printer size={16} />
          Imprimir
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      {m.id === demoId && (
        <p role="alert">Demonstração · Dados fictícios sem validade oficial</p>
      )}
      <section className="box flex items-center gap-4">
        <Photo id={m.id} path={f.photo} />
        <div>
          <p>
            N.º {m.numero} · {m.draft ? "Rascunho" : f.values["status"]}
          </p>
          <h2>{f.values.name || "Sem nome"}</h2>
          {f.values.cell}
        </div>
      </section>
      {sections.map(
        ([label], i) =>
          allowed(i, p) && (
            <details className="box" key={i} open={i === 1 || i === 23}>
              <summary>
                {i ? i + ". " : ""}
                {label}
              </summary>
              {notes[i] && <p>{notes[i]}</p>}
              {rows(f, i).map((r, n) => (
                <dl
                  key={n}
                  className="grid sm:grid-cols-2 gap-3 border-t mt-3 pt-3"
                >
                  {fields(i).map(([k, l]) => (
                    <div key={k}>
                      <dt>{l}</dt>
                      <dd>{r[k] || "—"}</dd>
                    </div>
                  ))}
                </dl>
              ))}
              {!rows(f, i).length && <p>Sem registos.</p>}
              {i === 23 && (
                <>
                  {incomplete(f.files).map((w) => (
                    <p role="alert" key={w}>
                      {w}
                    </p>
                  ))}
                  {f.files.map((a) => (
                    <button
                      key={a.path}
                      onClick={() =>
                        void run(async () =>
                          saveBlob(await getFile(m.id, a.path), a.name),
                        )
                      }
                    >
                      <Download size={16} />
                      {a.type} · {a.side} · {a.name}
                    </button>
                  ))}
                </>
              )}
            </details>
          ),
      )}
      <details className="box">
        <summary>Últimos acessos e alterações</summary>
        {m.events.map((a, i) => (
          <p key={i}>
            {new Date(a.instante).toLocaleString("pt-PT")} · {a.evento} ·{" "}
            {a.actor}
          </p>
        ))}
      </details>
    </fieldset>
  );
}

export default function Members({
  profile,
  initial = "",
}: {
  profile: Profile;
  initial?: string;
}) {
  const [editing, setEditing] = useState(false),
    [m, setM] = useState<Case | null>(null);
  const [filters, filter] = useState({
    arquivo: false,
    sexo: "",
    estado: "",
    unidade: "",
    ordem: "",
  });
  const [units, setUnits] = useState<Unit[]>([]),
    [grid, setGrid] = useState(false);
  const [query, setQuery] = useState(initial),
    [hits, setHits] = useState<Hit[]>([]),
    [offset, setOffset] = useState(0);
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    void office<{ orgaos: Unit[] }>("listar")
      .then((x) => setUnits(x.orgaos))
      .catch(() => setError("Estrutura indisponível."));
  }, []);
  useEffect(() => {
    void run(() => search());
  }, [filters]);
  async function run(task: () => Promise<void>) {
    setBusy(true);
    setError("");

    try {
      await task();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível concluir.");
    } finally {
      setBusy(false);
    }
  }
  async function search(n = 0) {
    const results = await api<Hit[]>("pesquisar", {
      q: query,
      offset: n,
      ...filters,
    });
    setHits(results);
    setOffset(n);
  }
  function back() {
    setM(null);
    setEditing(false);
    void run(() => search(offset));
  }
  return (
    <section className="pim text-slate-900">
      <div className="space-y-4">
        <p>
          {profile.distrito} · {profile.perfil}
        </p>
        {error && <p role="alert">{error}</p>}
        {editing ? (
          <Editor
            start={m}
            profile={profile}
            cancel={back}
            done={(next) => {
              setM(next);
              setEditing(false);
              window.scrollTo(0, 0);
            }}
          />
        ) : m ? (
          <Detail m={m} p={profile} back={back} edit={() => setEditing(true)} />
        ) : (
          <fieldset disabled={busy} className="space-y-4 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2>Processos e rascunhos</h2>
              {profile.perfil !== "consulta" && (
                <button className="primary" onClick={() => setEditing(true)}>
                  <Plus size={16} />
                  Novo processo
                </button>
              )}
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {(["estado", "sexo", "ordem"] as const).map((k) => (
                <select
                  aria-label={k}
                  key={k}
                  value={filters[k]}
                  onChange={(e) => filter({ ...filters, [k]: e.target.value })}
                >
                  <option value="">
                    {k === "estado"
                      ? "Todas as situações"
                      : k === "sexo"
                        ? "Todos os sexos"
                        : "Mais recentes"}
                  </option>
                  {(k === "estado"
                    ? ["Activo", "Inactivo", "Transferido"]
                    : k === "sexo"
                      ? ["Masculino", "Feminino", "Outro"]
                      : ["nome"]
                  ).map((v) => (
                    <option value={v} key={v}>
                      {v === "nome" ? "Nome A–Z" : v}
                    </option>
                  ))}
                </select>
              ))}
              <select
                aria-label="Órgão"
                value={filters.unidade}
                onChange={(e) =>
                  filter({ ...filters, unidade: e.target.value })
                }
              >
                <option value="">Todos os órgãos</option>
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nome}
                  </option>
                ))}
              </select>
              <button
                onClick={() =>
                  filter({ ...filters, arquivo: !filters.arquivo })
                }
              >
                {filters.arquivo ? "Voltar aos actuais" : "Arquivados"}
              </button>
              <button onClick={() => setGrid(!grid)}>
                {grid ? "Lista" : "Cartões"}
              </button>
              <button
                onClick={() =>
                  void run(() =>
                    csv("Membros-pagina", [
                      ["Processo", "Nome", "Cartão", "Célula", "Situação"],
                      ...hits.map((h) => [
                        h.numero,
                        h.name,
                        h.card,
                        h.cell,
                        h.status,
                      ]),
                    ]),
                  )
                }
              >
                Exportar página
              </button>
            </div>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void run(() => search());
              }}
            >
              <input
                aria-label="Nome, número de processo ou cartão"
                placeholder="Nome, n.º de processo ou cartão"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button aria-label="Pesquisar">
                <Search size={18} />
              </button>
            </form>
            {busy ? (
              <p>A consultar…</p>
            ) : !hits.length ? (
              <section className="box">Nenhum processo encontrado.</section>
            ) : (
              <div
                className={
                  grid
                    ? "grid sm:grid-cols-2 xl:grid-cols-3 gap-3"
                    : "space-y-2"
                }
              >
                {hits.map((h) => (
                  <button
                    className={grid ? "hit flex-col" : "hit"}
                    key={h.id}
                    onClick={() =>
                      void run(async () =>
                        setM(await api<Case>("consulta", { id: h.id })),
                      )
                    }
                  >
                    <Photo id={h.id} path={h.photo} />
                    <span className="flex-1 text-left">
                      <strong>{h.name || "Sem nome"}</strong>
                      <small className="block">
                        {h.birth?.split("-").reverse().join("/") || "Sem data"}{" "}
                        · {h.cell || "Sem célula"} · Cartão {h.card || "—"} ·{" "}
                        {h.status} · {h.position} · {h.fees}
                      </small>
                    </span>
                    <span>
                      {h.draft ? "Rascunho · " : ""}N.º {h.numero}
                    </span>
                  </button>
                ))}
              </div>
            )}
            {offset > 0 && (
              <button onClick={() => void run(() => search(offset - 30))}>
                Anterior
              </button>
            )}
            {hits.length === 30 && (
              <button onClick={() => void run(() => search(offset + 30))}>
                Seguinte
              </button>
            )}
          </fieldset>
        )}
      </div>
    </section>
  );
}
