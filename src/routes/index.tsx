import { useState } from "react";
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

function Index() {
  const [demo, setDemo] = useState(false);
  const [account, setAccount] = useState<PreviewAccount | null>(null);
  if (demo) return <DemoStudio account={account} onExit={()=>{setDemo(false);setAccount(null);}}/>;
  return <LoginPage onDemo={()=>{setAccount(null);setDemo(true);}} onAccount={value=>{setAccount(value);setDemo(true);}}/>;
}
