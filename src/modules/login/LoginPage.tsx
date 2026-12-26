import { useState, type FormEvent } from "react";
import { LockKeyhole, LogIn, Rocket, ShieldCheck, UserRound } from "lucide-react";
import "./login.css";
import { verifyAccount, type PreviewAccount } from "./account-auth";

export function LoginPage({ onDemo, onAccount, onMembers }: { onMembers?: () => void; onDemo: () => void; onAccount?: (account: PreviewAccount) => void }) {
  const [confirmed, setConfirmed] = useState(false);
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
      onAccount(await verifyAccount(email, password));
    } catch {
      setNotice("Não foi possível iniciar sessão. Verifique o e-mail, a palavra-passe e a ligação à Internet.");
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
              <input name="email" type="email" placeholder="Utilizador" autoComplete="username" required disabled={!onAccount || busy}/>
            </label>
            <label className="sg-login-field">
              <LockKeyhole className="sg-login-icon" aria-hidden="true"/>
              <span className="sr-only">Palavra-passe</span>
              <input name="password" placeholder="Palavra-passe" type="password" autoComplete="current-password" required disabled={!onAccount || busy}/>
            </label>
            <div className="sg-login-options">
              <label><input type="checkbox" disabled/> Lembrar-me</label>
              <button className="sg-login-link" type="button" onClick={()=>setNotice("Para recuperar a palavra-passe, contacte o administrador do SG-OJM.")}>Esqueceu a palavra-passe?</button>
            </div>
            <button className="sg-login-submit" type="submit" disabled={!onAccount || busy}><LogIn size={30}/> {busy ? "A validar..." : "Entrar"}</button>
            <p className="sg-login-note">{onAccount ? "Acesso por e-mail e palavra-passe de uma conta autorizada. O painel continua a utilizar exclusivamente dados fictícios." : "Ambiente de demonstração. Não introduza credenciais ou dados pessoais reais. A autenticação encontra-se desactivada."}</p>
            {notice&&<p className="sg-login-note" role="status">{notice}</p>}
            {onMembers && <button type="button" className="w-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-semibold text-red-800 hover:bg-red-100" onClick={onMembers}>Processo Individual de Membro</button>}
            <div className="sg-login-or">OU</div>
            <label className="sg-login-consent"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> Confirmo que utilizarei apenas exemplos fictícios.</label>
            <button type="button" className="sg-login-dev" disabled={!confirmed || busy} onClick={()=>{if(confirmed)onDemo();}}>
              <Rocket size={36} color="#0068d9" aria-hidden="true"/>
              <span>Login de Desenvolvimento<small>(Apenas para ambiente de testes)</small></span>
            </button>
            <footer className="sg-login-footer"><ShieldCheck size={20} aria-hidden="true"/><span>SG-OJM © 2026 | Desenvolvido por <a href="https://ubuntuservice.digital/" target="_blank" rel="noopener noreferrer" className="sg-login-company underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-red-700">Ubuntu Service, Limitada</a></span></footer>
          </form>
        </section>
      </div>
    </main>
  );
}
