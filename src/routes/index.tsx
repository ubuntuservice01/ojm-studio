import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DemoStudio } from "@/modules/demo/DemoStudio";
import { LoginPage } from "@/modules/login/LoginPage";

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
  return demo ? <DemoStudio onExit={()=>setDemo(false)}/> : <LoginPage onDemo={()=>setDemo(true)}/>;
}
