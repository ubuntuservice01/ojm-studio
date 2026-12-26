import {demoId,demoFile} from "./example";
import { createClient } from "@supabase/supabase-js";
export const db = createClient(
  "https://gazfzqmdjfvboxaajgkj.supabase.co",
  "sb_publishable_yJJeZAL0WDCJBE2PQDrCkA_SaBluckN",
  {
    auth: {
      persistSession: false,
      detectSessionInUrl: false,
      autoRefreshToken: true,
    },
  },
);
export async function api<T>(op: string, payload: object = {}): Promise<T> {
  const { data, error } = await db.rpc("pim_api", { op, payload });
  if (error)
    throw new Error(
      error.code === "23505"
        ? "Este número de cartão já existe."
        : error.message,
    );
  return data as T;
}
const bucket = db.storage.from("ojm-processos");
export async function upload(id: string, file: Blob) {
  const ext = (
    {
      "application/pdf": "pdf",
      "image/jpeg": "jpg",
      "image/png": "png",
    } as Record<string, string>
  )[file.type];
  if (!ext || file.size > 15728640)
    throw new Error("Use PDF, JPG ou PNG até 15 MB.");
  const path = id + "/" + crypto.randomUUID() + "." + ext;
  const { error } = await bucket.upload(path, file, {
    contentType: file.type,
    cacheControl: "0",
  });
  if (error) throw new Error("Não foi possível guardar o ficheiro.");
  return path;
}
export async function getFile(id: string, path: string, photo = false) {
  if(id===demoId)return demoFile(path);
  await api(photo ? "fotografia" : "documento", { id, path });
  const { data, error } = await bucket.createSignedUrl(path, 60);
  if (error) throw error;
  const response = await fetch(data.signedUrl, {
    cache: "no-store",
    referrerPolicy: "no-referrer",
  });
  if (!response.ok) throw new Error("Ficheiro indisponível.");
  return response.blob();
}
export function saveBlob(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
