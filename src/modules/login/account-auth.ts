// Account verification for the local, fictional-data preview only.
// This is a publishable key, not an administrator or service-role secret.
const AUTH_URL = "https://gazfzqmdjfvboxaajgkj.supabase.co/auth/v1";
const PUBLIC_KEY = "sb_publishable_yJJeZAL0WDCJBE2PQDrCkA_SaBluckN";

export type PreviewAccount = { id: string; email: string };

export async function verifyAccount(email: string, password: string): Promise<PreviewAccount> {
  const response = await fetch(`${AUTH_URL}/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: PUBLIC_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email: email.trim(), password }),
    cache: "no-store",
    redirect: "error",
  });
  if (!response.ok) throw new Error("Não foi possível validar as credenciais.");
  const result = await response.json();
  if (typeof result.access_token !== "string" || typeof result.user?.id !== "string" || typeof result.user?.email !== "string") {
    throw new Error("Resposta de autenticação inválida.");
  }
  // The preview never accesses protected data. Revoke this temporary session
  // and do not retain the password, access token or refresh token in storage.
  const logout = await fetch(`${AUTH_URL}/logout?scope=local`, {
    method: "POST",
    headers: { apikey: PUBLIC_KEY, Authorization: `Bearer ${result.access_token}` },
    cache: "no-store",
    redirect: "error",
  });
  if (!logout.ok) throw new Error("Não foi possível concluir a verificação segura.");
  return { id: result.user.id, email: result.user.email };
}
