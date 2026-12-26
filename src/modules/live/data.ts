import { db, saveBlob } from "../members/api";
import type { Profile } from "../members/model";
export type Unit = {
  id: string;
  nome: string;
  nivel: string;
  ativo: boolean;
  superior: string | null;
};
export type Person = {
  id: string;
  nome: string;
  numero: number;
  estado: string;
  cartao: string;
  celula: string;
  pago: boolean | null;
};
export type Info = {
  total: number;
  activos: number;
  homens: number;
  mulheres: number;
  novos: number;
  rascunhos: number;
  pendentes: number;
  recebido: number | null;
  atraso: number | null;
  aniversarios: string[] | null;
};
export type Item = {
  id: string;
  numero: number;
  titulo: string;
  tipo: string;
  criado: string;
  valor: number | null;
  estado: string;
  dados: Record<string, string>;
  membro: string | null;
};
export const admin = (p: Profile) =>
  ["administrador", "superadministrador"].includes(p.perfil);
export const finance = (p: Profile) => admin(p) || p.perfil === "financeiro";
export const writer = (p: Profile) => admin(p) || p.perfil === "secretário";
export async function rpc<T = boolean>(op: string, d: object = {}) {
  const { data, error } = await db.rpc("sg_ojm", { op, d });
  if (error) throw Error(error.message);
  return data as T;
}
export const money = (x: number) =>
  new Intl.NumberFormat("pt-MZ", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(x) + " MT";
export const date = (x: string) =>
  new Date(x).toLocaleDateString("pt-PT", { timeZone: "Africa/Maputo" });
export const message = (e: unknown) =>
  e instanceof Error ? e.message : "Ocorreu um erro. Tente novamente.";
export function csvCell(x: unknown) {
  const s = String(x ?? "");
  return (
    '"' + (/^[\s]*[=+@-]/.test(s) ? "'" : "") + s.replaceAll('"', '""') + '"'
  );
}
export async function csv(label: string, rows: unknown[][]) {
  await rpc("exportar", { titulo: label });
  saveBlob(
    new Blob(
      ["\uFEFF" + rows.map((r) => r.map(csvCell).join(";")).join("\r\n")],
      { type: "text/csv;charset=utf-8" },
    ),
    label + ".csv",
  );
}
export async function list(tipo: string, de = "", ate = "") {
  const all: Item[] = [];
  for (;;) {
    const a = await rpc<Item[]>("lista", { tipo, de, ate, offset: all.length });
    all.push(...a);
    if (a.length < 500) return all;
  }
}
export const link = (key: string, code: string) =>
  location.origin + "/?" + key + "=" + encodeURIComponent(code);
