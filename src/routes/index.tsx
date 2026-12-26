import { lazy, Suspense, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DemoStudio } from "@/modules/demo/DemoStudio";
import { LoginPage } from "@/modules/login/LoginPage";
import { db } from "@/modules/members/api";
import type { Profile } from "@/modules/members/model";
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
  const [account, setAccount] = useState<(PreviewAccount & {profile: Profile}) | null>(null);
  useEffect(() => {
    const {data} = db.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") setAccount(null);
      else if (session) setAccount(current => current?.id === session.user.id ? current : null);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  if (!account) return <LoginPage onAccount={setAccount}/>;
  return <DemoStudio account={account} districtName={account.profile.distrito}
    onExit={() => {setAccount(null); void db.auth.signOut({scope:"local"});}}
    memberPanel={<Suspense fallback={<p className="p-6">A abrir processos…</p>}>
      <Members profile={account.profile}/>
    </Suspense>}/>;
}
