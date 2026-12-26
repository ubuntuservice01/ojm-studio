import { useEffect, useState, type FormEvent } from "react";
import {
  LockKeyhole,
  LogIn,
  ShieldCheck,
  UserRound,
  Eye,
  EyeOff,
} from "lucide-react";
import "./login.css";
import { api, db } from "../members/api";
import type { Profile } from "../members/model";
import type { PreviewAccount } from "./account-auth";

export function LoginPage({
  onAccount,
}: {
  onAccount: (a: PreviewAccount & { profile: Profile }) => void;
}) {
  const [mode, change] = useState<
    "entrar" | "activar" | "recuperar" | "nova" | "codigo"
  >("entrar");
  const [factor, setFactor] = useState(""),
    [recover, recovery] = useState(false),
    [show, toggle] = useState(false),
    [notice, setNotice] = useState(""),
    [busy, setBusy] = useState(false);
  const names = {
    entrar: "Entrar",
    activar: "Activar conta",
    recuperar: "Enviar ligação",
    nova: "Guardar nova palavra-passe",
    codigo: "Confirmar código",
  };
  async function gate(reset = false) {
    const { data, error } = await db.auth.mfa.getAuthenticatorAssuranceLevel();
    if (error || !data) throw Error("Não foi possível validar a sessão.");
    if (data.nextLevel === "aal2" && data.currentLevel !== "aal2") {
      const factors = await db.auth.mfa.listFactors();
      const f = factors.data?.totp[0];
      if (!f) throw Error("Segundo factor indisponível.");
      setFactor(f.id);
      recovery(reset);
      change("codigo");
      return;
    }
    if (reset) {
      change("nova");
      return;
    }
    const {
      data: { user },
    } = await db.auth.getUser();
    if (!user) throw Error("Sessão inválida.");
    const profile = await api<Profile>("perfil");
    onAccount({ id: user.id, email: user.email ?? "", profile });
  }
  useEffect(() => {
    const hash = new URLSearchParams(location.hash.slice(1));
    if (hash.has("error")) {
      setNotice("A ligação já não é válida. Solicite uma nova.");
      history.replaceState(null, "", location.pathname);
      return;
    }
    if (!hash.has("access_token")) return;
    history.replaceState(null, "", location.pathname);
    if (hash.get("type") !== "recovery") {
      setNotice("Confirmação recebida. Inicie sessão.");
      return;
    }
    setBusy(true);
    void db.auth
      .setSession({
        access_token: hash.get("access_token")!,
        refresh_token: hash.get("refresh_token") ?? "",
      })
      .then(async (r) => {
        if (r.error) throw r.error;
        await gate(true);
      })
      .catch(() => setNotice("Solicite uma nova ligação de recuperação."))
      .finally(() => setBusy(false));
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget),
      email = String(data.get("email") ?? "").trim(),
      password = String(data.get("password") ?? "");
    setBusy(true);
    setNotice("");
    try {
      if (mode === "recuperar") {
        const { error } = await db.auth.resetPasswordForEmail(email, {
          redirectTo: location.origin + "/",
        });
        if (error)
          throw Error("Não foi possível enviar a ligação. Tente mais tarde.");
        setNotice("Se a conta existir, receberá uma ligação por e-mail.");
        change("entrar");
        return;
      }
      if (mode === "activar") {
        const { error } = await db.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: location.origin + "/" },
        });
        if (error)
          throw Error(
            "Não foi possível activar a conta. Verifique o e-mail e use pelo menos 12 caracteres.",
          );
        await db.auth.signOut({ scope: "local" });
        setNotice(
          "Confirme o e-mail. Apenas contas autorizadas pela administração têm acesso.",
        );
        change("entrar");
        return;
      }
      if (mode === "nova") {
        const { error } = await db.auth.updateUser({ password });
        if (error)
          throw Error(
            "Escolha outra palavra-passe com pelo menos 12 caracteres.",
          );
        await db.auth.signOut({ scope: "local" });
        change("entrar");
        setNotice("Palavra-passe alterada. Inicie sessão.");
        return;
      }
      if (mode === "codigo") {
        const { error } = await db.auth.mfa.challengeAndVerify({
          factorId: factor,
          code: String(data.get("code")),
        });
        if (error)
          throw Error("Verifique o código da aplicação de autenticação.");
        await gate(recover);
        return;
      }
      const { error } = await db.auth.signInWithPassword({ email, password });
      if (error)
        throw Error(
          error.code === "email_not_confirmed"
            ? "Confirme o e-mail antes de entrar."
            : "Verifique o e-mail e a palavra-passe.",
        );
      await gate();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Verifique a sua ligação.");
      if (mode === "entrar") await db.auth.signOut({ scope: "local" });
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="sg-login">
      <div className="sg-login-card">
        <section className="sg-login-hero">
          <h1 className="sr-only">
            Sistema de Gestão da Organização da Juventude Moçambicana
          </h1>
        </section>
        <section className="sg-login-form-side">
          <form key={mode} className="sg-login-form" onSubmit={submit}>
            <img
              className="sg-login-logo"
              src="/branding/OJM_Emblem.svg.webp"
              alt="OJM"
            />
            {mode !== "entrar" && (
              <strong>
                {mode === "codigo"
                  ? "Código da aplicação de autenticação"
                  : mode === "recuperar"
                    ? "Recuperar palavra-passe"
                    : mode === "nova"
                      ? "Nova palavra-passe"
                      : "Primeiro acesso autorizado"}
              </strong>
            )}
            {mode !== "nova" && mode !== "codigo" && (
              <label className="sg-login-field">
                <UserRound className="sg-login-icon" />
                <input
                  type="email"
                  name="email"
                  required
                  aria-label="E-mail"
                  placeholder="E-mail"
                  autoComplete="username"
                />
              </label>
            )}
            {mode === "codigo" ? (
              <label className="sg-login-field">
                <input
                  name="code"
                  aria-label="Código"
                  autoComplete="one-time-code"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  required
                />
              </label>
            ) : (
              mode !== "recuperar" && (
                <div className="sg-login-field">
                  <LockKeyhole className="sg-login-icon" />
                  <input
                    aria-label="Palavra-passe"
                    name="password"
                    type={show ? "text" : "password"}
                    placeholder={
                      mode === "entrar"
                        ? "Palavra-passe"
                        : "Pelo menos 12 caracteres"
                    }
                    required
                    minLength={mode === "entrar" ? 1 : 12}
                    autoComplete={
                      mode === "entrar" ? "current-password" : "new-password"
                    }
                  />
                  <button
                    type="button"
                    aria-label={
                      show ? "Ocultar palavra-passe" : "Mostrar palavra-passe"
                    }
                    onClick={() => toggle(!show)}
                  >
                    {show ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              )
            )}
            {mode === "entrar" && (
              <button
                type="button"
                className="sg-login-link"
                onClick={() => {
                  change("recuperar");
                  setNotice("");
                }}
              >
                Esqueceu a palavra-passe?
              </button>
            )}
            <button className="sg-login-submit" type="submit" disabled={busy}>
              <LogIn />
              {busy ? "A validar…" : names[mode]}
            </button>
            {notice && (
              <p className="sg-login-note" role="alert">
                {notice}
              </p>
            )}
            <button
              className="sg-login-link"
              type="button"
              disabled={busy}
              onClick={() => {
                if (mode === "codigo" || mode === "nova")
                  void db.auth.signOut({ scope: "local" });
                toggle(false);
                setNotice("");
                change(mode === "entrar" ? "activar" : "entrar");
              }}
            >
              {mode === "entrar"
                ? "Primeiro acesso autorizado"
                : "Voltar ao início"}
            </button>
            <footer className="sg-login-footer">
              <ShieldCheck size={18} />
              SG-OJM © 2026 · Ubuntu Service, Limitada
            </footer>
          </form>
        </section>
      </div>
    </main>
  );
}
