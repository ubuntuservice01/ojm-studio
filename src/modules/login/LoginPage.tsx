import { useState, type FormEvent } from "react";
import { LockKeyhole, LogIn, ShieldCheck, UserRound } from "lucide-react";
import "./login.css";
import { api, db } from "../members/api";
import type { Profile } from "../members/model";
import type { PreviewAccount } from "./account-auth";

export function LoginPage({ onAccount }: { onAccount: (account: PreviewAccount & {profile: Profile}) => void }) {
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!onAccount || busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "");
    const password = String(data.get("password") ?? "");
    setBusy(true);
    setNotice("");
    form.reset();
    try {
      const {data, error} = await db.auth.signInWithPassword({email:email.trim(), password});
      if (error || !data.session) {
        setNotice(error?.code === "email_not_confirmed" ? "Confirme o seu e-mail antes de entrar." : "Verifique o e-mail e a palavra-passe.");
        return;
      }
      const profile = await api<Profile>("perfil");
      onAccount({id:data.user.id, email:data.user.email ?? email.trim(), profile});
    } catch {
      await db.auth.signOut({scope:"local"});
      setNotice("Não foi possível validar o perfil. Verifique a ligação ou contacte o administrador.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="sg-login">
      <div className="sg-login-card">
        <section className="sg-login-hero" aria-labelledby="sg-welcome">
          <h1 id="sg-welcome" className="sr-only">Bem-vindo</h1>
          <p className="sr-only">Sistema de Gestão da Organização<br className="hidden sm:inline"/> da Juventude Moçambicana (SG-OJM)</p>
          
          <div className="sr-only">Juventude Organizada,<br/> Moçambique Mais Forte!</div>
        </section>
        <section className="sg-login-form-side" aria-label="Iniciar sessão">
          <form className="sg-login-form" onSubmit={submit}>
            <img className="sg-login-logo" src="/branding/OJM_Emblem.svg.webp" alt="Emblema da Organização da Juventude Moçambicana" width="1184" height="1300"/>
            <label className="sg-login-field">
              <UserRound className="sg-login-icon" aria-hidden="true" fill="currentColor"/>
              <span className="sr-only">Utilizador</span>
              <input name="email" type="email" placeholder="E-mail" autoComplete="username" required disabled={!onAccount || busy}/>
            </label>
            <label className="sg-login-field">
              <LockKeyhole className="sg-login-icon" aria-hidden="true"/>
              <span className="sr-only">Palavra-passe</span>
              <input name="password" placeholder="Palavra-passe" type="password" autoComplete="current-password" required disabled={!onAccount || busy}/>
            </label>
            <div className="sg-login-options">

              <button className="sg-login-link" type="button" onClick={()=>setNotice("Para recuperar a palavra-passe, contacte o administrador do SG-OJM.")}>Esqueceu a palavra-passe?</button>
            </div>
            <button className="sg-login-submit" type="submit" disabled={!onAccount || busy}><LogIn size={30}/> {busy ? "A validar..." : "Entrar"}</button>
            {notice&&<p className="sg-login-note" role="alert">{notice}</p>}
            <footer className="sg-login-footer"><ShieldCheck size={20} aria-hidden="true"/><span>SG-OJM © 2026 | Desenvolvido por <a href="https://ubuntuservice.digital/" target="_blank" rel="noopener noreferrer" className="sg-login-company underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-red-700">Ubuntu Service, Limitada</a></span></footer>
          </form>
        </section>
      </div>
    </main>
  );
}
