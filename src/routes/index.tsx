import { lazy, Suspense, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LoginPage } from "@/modules/login/LoginPage";
import { db } from "@/modules/members/api";
import type { Profile } from "@/modules/members/model";
const Studio = lazy(() => import("@/modules/live/Studio"));
const Public = lazy(() => import("@/modules/live/Public"));
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SG-OJM | Gestão de membros" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Index,
});
function Index() {
  const [profile, set] = useState<Profile | null>(null),
    [params, query] = useState<URLSearchParams>();
  useEffect(() => {
    query(new URLSearchParams(location.search));
    const { data } = db.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") set(null);
      else if (session) set((p) => (p?.uid === session.user.id ? p : null));
    });
    return () => data.subscription.unsubscribe();
  }, []);
  function exit() {
    set(null);
    void db.auth.signOut({ scope: "local" });
  }
  const code = params?.get("verificar") || params?.get("inscricao");
  return (
    <Suspense fallback={<p className="p-6">A carregar…</p>}>
      {code ? (
        <Public verify={!!params?.has("verificar")} code={code} />
      ) : profile ? (
        <Studio profile={profile} exit={exit} />
      ) : (
        <LoginPage onAccount={(a) => set(a.profile)} />
      )}
    </Suspense>
  );
}
