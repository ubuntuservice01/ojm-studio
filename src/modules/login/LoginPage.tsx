import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LockKeyhole, LogIn, Rocket, ShieldCheck, UserRound } from "lucide-react";
import "./login.css";

export function LoginPage({ onDemo }: { onDemo: () => void }) {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setShowPassword(false);
    setNotice("A autenticação real ainda não está configurada. Utilize o Login de Desenvolvimento apenas com dados fictícios.");
  }
  return (
    <main className="sg-login">
      <div className="sg-login-card">
        <section className="sg-login-hero" aria-labelledby="sg-welcome">
          <h1 id="sg-welcome">Bem-vindo</h1>
          <p>Sistema de Gestão da Organização<br className="hidden sm:inline"/> da Juventude Moçambicana (SG-OJM)</p>
          <div className="sg-login-rule" aria-hidden="true"/>
          <div className="sg-login-motto">Juventude Organizada,<br/> Moçambique Mais Forte!</div>
        </section>
        <section className="sg-login-form-side" aria-label="Iniciar sessão">
          <form className="sg-login-form" onSubmit={submit}>
            <img className="sg-login-logo" src="/branding/ojm-emblem.svg" alt="Emblema da Organização da Juventude Moçambicana" width="280" height="307"/>
            <label className="sg-login-field">
              <UserRound className="sg-login-icon" aria-hidden="true" fill="currentColor"/>
              <span className="sr-only">Utilizador</span>
              <input name="username" placeholder="Utilizador" autoComplete="off" required/>
            </label>
            <label className="sg-login-field">
              <LockKeyhole className="sg-login-icon" aria-hidden="true"/>
              <span className="sr-only">Palavra-passe</span>
              <input name="password" placeholder="Palavra-passe" type={showPassword?"text":"password"} autoComplete="off" required/>
              <button type="button" className="sg-login-eye" aria-label={showPassword?"Ocultar palavra-passe":"Mostrar palavra-passe"} aria-pressed={showPassword} onClick={()=>setShowPassword(v=>!v)}>{showPassword?<Eye size={25}/>:<EyeOff size={25}/>}</button>
            </label>
            <div className="sg-login-options">
              <label><input type="checkbox" name="remember"/> Lembrar-me</label>
              <button className="sg-login-link" type="button" onClick={()=>setNotice("A recuperação da palavra-passe será disponibilizada quando a autenticação segura estiver configurada.")}>Esqueceu a palavra-passe?</button>
            </div>
            <button className="sg-login-submit" type="submit"><LogIn size={30}/> Entrar</button>
            {notice&&<p className="sg-login-note" role="status">{notice}</p>}
            <div className="sg-login-or">OU</div>
            <button type="button" className="sg-login-dev" onClick={onDemo}>
              <Rocket size={36} color="#0068d9" aria-hidden="true"/>
              <span>Login de Desenvolvimento<small>(Apenas para ambiente de testes)</small></span>
            </button>
            <footer className="sg-login-footer"><ShieldCheck size={20} aria-hidden="true"/><span>SG-OJM © 2026 | Desenvolvido por <span className="sg-login-company">Ubuntu Service, Limitada</span></span></footer>
          </form>
        </section>
      </div>
    </main>
  );
}
