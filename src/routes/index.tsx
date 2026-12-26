import { lazy, Suspense, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DemoStudio } from "@/modules/demo/DemoStudio";
import { LoginPage } from "@/modules/login/LoginPage";
import type { PreviewAccount } from "@/modules/login/account-auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SG-OJM | Iniciar sessão — Lichinga" },
      { name: "description", content: "Sistema de Gestão SG-OJM — ambiente de demonstração." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Index,
});

const Members = lazy(() => import("@/modules/members/Members"));

function Index() {
  const [members, setMembers] = useState(false);
  const [demo, setDemo] = useState(false);
  const [account, setAccount] = useState<PreviewAccount | null>(null);
  if (members) return <Suspense fallback={<p className="p-6">A abrir processos…</p>}><Members exit={()=>setMembers(false)}/></Suspense>;
  if (demo) return <DemoStudio onMembers={()=>setMembers(true)} account={account} onExit={()=>{setDemo(false);setAccount(null);}}/>;
  return <LoginPage onMembers={()=>setMembers(true)} onDemo={()=>{setAccount(null);setDemo(true);}} onAccount={value=>{setAccount(value);setDemo(true);}}/>;
}
