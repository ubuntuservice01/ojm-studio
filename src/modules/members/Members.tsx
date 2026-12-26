import { useEffect, useState } from "react";
import { Search, Printer, Download, Plus, ShieldCheck } from "lucide-react";
import { api, db, getFile, saveBlob } from "./api";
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
      const fresh = await api<Case>(print ? "impressão" : "PDF", { id: m.id });
      await (await import("./pdf")).output(fresh, p, print);
    });
  }
  return (
    <fieldset disabled={busy} className="space-y-4 min-w-0">
      <div className="flex flex-wrap gap-2">
        <button onClick={back}>← Pesquisa</button>
        {p.perfil !== "consulta" && (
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

export default function Members({ exit }: { exit: () => void }) {
  const [profile, setProfile] = useState<Profile | null>(null),
    [editing, setEditing] = useState(false),
    [m, setM] = useState<Case | null>(null);
  const [query, setQuery] = useState(""),
    [hits, setHits] = useState<Hit[]>([]),
    [offset, setOffset] = useState(0);
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [newUser, setNew] = useState(false),
    [msg, setMsg] = useState("");
  useEffect(() => {
    const { data } = db.auth.onAuthStateChange((e) => {
      if (e === "SIGNED_OUT") {
        setProfile(null);
        setM(null);
        setHits([]);
        setEditing(false);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);
  async function run(task: () => Promise<void>) {
    setBusy(true);
    setError("");
    setMsg("");
    try {
      await task();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível concluir.");
    } finally {
      setBusy(false);
    }
  }
  async function search(n = 0) {
    const results = await api<Hit[]>("pesquisar", { q: query, offset: n });
    setHits(results);
    setOffset(n);
  }
  async function login(form: FormData) {
    const credentials = {
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
    };
    const { data, error } = newUser
      ? await db.auth.signUp({
          ...credentials,
          options: { emailRedirectTo: location.origin },
        })
      : await db.auth.signInWithPassword(credentials);
    if (error)
      throw Error(
        "Verifique o e-mail, a confirmação da conta e a palavra-passe.",
      );
    if (!data.session) {
      setNew(false);
      setMsg(
        "Consulte o seu e-mail para confirmar a conta. Depois volte para entrar.",
      );
      return;
    }
    try {
      const p = await api<Profile>("perfil");
      setProfile(p);
      await search();
    } catch (e) {
      await db.auth.signOut({ scope: "local" });
      throw e;
    }
  }
  function back() {
    setM(null);
    setEditing(false);
    void run(() => search(offset));
  }
  return (
    <main className="pim min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-red-800 text-white">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <img src="/branding/OJM_Emblem.svg.webp" alt="OJM" className="h-12" />
          <div className="flex-1">
            <div className="text-xs uppercase tracking-wider">
              {profile
                ? profile.distrito + " · " + profile.perfil
                : "SG-OJM · Acesso reservado"}
            </div>
            <h1 className="font-bold text-lg">Processo Individual de Membro</h1>
          </div>
          <button
            disabled={busy}
            onClick={() =>
              void run(async () => {
                if (
                  editing &&
                  !confirm("Sair e perder alterações por guardar?")
                )
                  return;
                await db.auth.signOut({ scope: "local" });
                exit();
              })
            }
          >
            {profile ? "Sair" : "Voltar"}
          </button>
        </div>
      </header>
      <div className="max-w-5xl mx-auto p-4 sm:p-7 space-y-4">
        {error && <p role="alert">{error}</p>}
        {msg && <p role="status">{msg}</p>}
        {!profile ? (
          <form
            className="box mx-auto max-w-md space-y-5 mt-10"
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              void run(() => login(form));
            }}
          >
            <ShieldCheck className="text-red-800" />
            <h2>{newUser ? "Activar conta autorizada" : "Iniciar sessão"}</h2>
            <p>Utilize o e-mail autorizado pela organização.</p>
            <label>
              E-mail
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Palavra-passe
              <input
                name="password"
                type="password"
                autoComplete={newUser ? "new-password" : "current-password"}
                minLength={newUser ? 10 : 1}
                required
              />
            </label>
            <button className="primary w-full" disabled={busy}>
              {busy ? "A validar…" : newUser ? "Activar conta" : "Entrar"}
            </button>
            <button
              className="w-full"
              type="button"
              onClick={() => setNew(!newUser)}
            >
              {newUser ? "Já tenho conta" : "Primeiro acesso"}
            </button>
          </form>
        ) : editing ? (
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
              hits.map((h) => (
                <button
                  className="hit"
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
                      {h.birth?.split("-").reverse().join("/") || "Sem data"} ·{" "}
                      {h.cell || "Sem célula"} · Cartão {h.card || "—"}
                    </small>
                  </span>
                  <span>
                    {h.draft ? "Rascunho · " : ""}N.º {h.numero}
                  </span>
                </button>
              ))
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
    </main>
  );
}
