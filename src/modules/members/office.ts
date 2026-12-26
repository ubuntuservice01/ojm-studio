import { db } from "./api";
import type { Profile } from "./model";
export async function office<T = boolean>(
  op: string,
  dados: object = {},
): Promise<T> {
  const { data, error } = await db.rpc("ojm_estrutura", { op, dados });
  if (error) throw new Error(error.message);
  return data as T;
}
export const issuingOffice = () => office<Profile>("visto");
