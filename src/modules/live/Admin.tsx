import { useEffect, useState } from "react";
import { db } from "../members/api";
import { rpc, date, message, type Unit } from "./data";
import type { Profile } from "../members/model";
type Account = {
  uid: string | null;
  nome: string;
  email: string;
  perfil: string;
  orgao: string;
  ativo: boolean;
  saude: boolean;
  disciplina: boolean;
  ultimo: string | null;
};
type Log = { actor: string; evento: string; instante: string; ref: string };
export function Admin({ units, profile }: { units: Unit[]; profile: Profile }) {
  const [accounts, set] = useState<Account[]>([]),
    [edit, choose] = useState<Account | null>(),
    [logs, history] = useState<Log[]>([]),
    [notice, say] = useState(""),
    [busy, wait] = useState(false);
  async function run(op?: string, d: object = {}) {
    wait(true);
    say("");
    try {
      if (op) await rpc(op, d);
      set(await rpc<Account[]>("contas"));
      history(await rpc<Log[]>("auditoria"));
      choose(undefined);
      if (op)
        say(
          "Alteração guardada. Para activar uma nova conta, indique ao titular que use «Primeiro acesso autorizado» com o e-mail registado.",
        );
    } catch (e) {
      say(message(e));
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    void run();
  }, []);
  return (
    <fieldset className="space-y-4" disabled={busy}>
      <div className="flex flex-wrap gap-3">
        <button className="primary" onClick={() => choose(null)}>
          Autorizar utilizador
        </button>
        <button onClick={() => void run()}>Actualizar</button>
      </div>
      {notice && <p role="status">{notice}</p>}
      {edit !== undefined && (
        <form
          key={edit?.email ?? "nova"}
          className="box grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            void run("conta", {
              ...Object.fromEntries(f),
              saude: f.has("saude"),
              disciplina: f.has("disciplina"),
            });
          }}
        >
          <label>
            Nome completo
            <input
              name="nome"
              maxLength={65}
              defaultValue={edit?.nome ?? ""}
              required
            />
          </label>
          <label>
            E-mail
            <input
              name="email"
              type="email"
              readOnly={!!edit}
              defaultValue={edit?.email}
              required
            />
          </label>
          <label>
            Perfil
            <select name="perfil" defaultValue={edit?.perfil ?? "consulta"}>
              {["consulta", "secretário", "financeiro", "administrador"].map(
                (v) => (
                  <option key={v}>{v}</option>
                ),
              )}
            </select>
          </label>
          <label>
            Âmbito de acesso
            <select
              name="orgao"
              required
              defaultValue={edit?.orgao ?? profile.orgao}
            >
              {units
                .filter((u) => u.ativo)
                .map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nivel} · {u.nome}
                  </option>
                ))}
            </select>
          </label>
          <label>
            <input
              name="saude"
              type="checkbox"
              disabled={!profile.saude}
              defaultChecked={edit?.saude}
            />{" "}
            Saúde
          </label>
          <label>
            <input
              name="disciplina"
              type="checkbox"
              disabled={!profile.disciplina}
              defaultChecked={edit?.disciplina}
            />{" "}
            Disciplina
          </label>
          <button className="primary">Guardar permissões</button>
          <button type="button" onClick={() => choose(undefined)}>
            Cancelar
          </button>
        </form>
      )}
      {accounts.map((a) => (
        <article key={a.email} className="box space-y-2">
          <h2>{a.nome || a.email}</h2>
          <p>
            {a.email} · {a.perfil} · {units.find((u) => u.id === a.orgao)?.nome}{" "}
            · {!a.uid ? "Por activar" : a.ativo ? "Activo" : "Suspenso"}
          </p>
          {a.ultimo && <p>Último acesso em {date(a.ultimo)}</p>}
          {a.uid !== profile.uid && a.perfil !== "superadministrador" && (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  choose(a);
                  window.scrollTo(0, 0);
                }}
              >
                Editar
              </button>
              {(a.uid
                ? [a.ativo ? "suspender" : "reactivar", "terminar"]
                : ["cancelar"]
              ).map((op) => (
                <button
                  key={op}
                  onClick={() => {
                    if (confirm("Confirmar a operação para " + a.email + "?"))
                      void run(op, { id: a.uid, email: a.email });
                  }}
                >
                  {op === "terminar"
                    ? "Terminar sessões"
                    : op === "cancelar"
                      ? "Cancelar autorização"
                      : op === "reactivar"
                        ? "Reactivar"
                        : "Suspender"}
                </button>
              ))}
            </div>
          )}
        </article>
      ))}
      <details className="box">
        <summary>Auditoria · últimos 250 eventos</summary>
        {logs.map((l, i) => (
          <p className="border-t py-2" key={i}>
            {new Date(l.instante).toLocaleString("pt-PT")} · {l.actor} ·{" "}
            {l.evento} · {l.ref}
          </p>
        ))}
      </details>
    </fieldset>
  );
}
export function Security() {
  const [factor, set] = useState<{ id: string; qr: string }>(),
    [info, say] = useState(""),
    [enabled, toggle] = useState(false);
  useEffect(() => {
    void db.auth.mfa.listFactors().then((r) => toggle(!!r.data?.totp.length));
  }, []);
  async function begin() {
    const { data, error } = await db.auth.mfa.enroll({
      factorType: "totp",
      friendlyName: "SG-OJM " + Date.now(),
    });
    if (error) return say("Não foi possível iniciar a configuração.");
    set({ id: data.id, qr: data.totp.qr_code });
  }
  return (
    <section className="box space-y-4">
      <h2>Segurança da conta</h2>
      {info && <p role="status">{info}</p>}
      {enabled ? (
        <p>Autenticação em dois passos activa.</p>
      ) : factor ? (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const { error } = await db.auth.mfa.challengeAndVerify({
              factorId: factor.id,
              code: String(new FormData(e.currentTarget).get("code")),
            });
            if (error) return say("Código incorrecto.");
            toggle(true);
            set(undefined);
            say("Segundo factor activado.");
          }}
        >
          <p>
            Leia este código na aplicação de autenticação e confirme os seis
            algarismos. Mantenha o acesso ao dispositivo.
          </p>
          <img className="w-52" alt="Código de configuração" src={factor.qr} />
          <label>
            Código
            <input
              name="code"
              required
              inputMode="numeric"
              pattern="[0-9]{6}"
            />
          </label>
          <button>Confirmar</button>
        </form>
      ) : (
        <button onClick={() => void begin()}>
          Activar autenticação em dois passos
        </button>
      )}
      <form
        className="space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const { error } = await db.auth.updateUser({
            password: String(new FormData(form).get("password")),
          });
          form.reset();
          say(
            error
              ? "Não foi possível alterar. Volte a iniciar sessão e tente outra palavra-passe."
              : "Palavra-passe alterada.",
          );
        }}
      >
        <label>
          Nova palavra-passe
          <input
            type="password"
            name="password"
            minLength={12}
            autoComplete="new-password"
            required
          />
        </label>
        <button>Alterar palavra-passe</button>
      </form>
    </section>
  );
}
