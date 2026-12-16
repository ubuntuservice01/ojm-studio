import { sections, type DemoRow } from "./demo-data";

export const DEMO_DATE = "2026-12-16";
export type Period = 7 | 14 | 30;
export function parseDemoDate(value: string): number {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  return match ? Date.UTC(Number(match[3]), Number(match[2])-1, Number(match[1])) : NaN;
}
const DAY = 86400000;
const END = Date.parse(DEMO_DATE);
export function getDashboardData(period: Period, memberRows:DemoRow[]=sections.membros.rows) {
  const start = END - (period - 1) * DAY;
  const inside = (r: DemoRow) => {
    const date = parseDemoDate(r.date);
    return date >= start && date <= END;
  };
  const members = memberRows.filter(inside);
  const processes = sections.processos.rows.filter(inside);
  const documents = sections.documentos.rows.filter(inside);
  const completed = sections.actividades.rows.filter(r => inside(r) && r.status === "Concluído");
  const series = Array.from({length:period}, (_,i) => {
    const timestamp = start+i*DAY;
    const date = new Date(timestamp);
    return {
      day: String(date.getUTCDate()).padStart(2,"0")+"/"+String(date.getUTCMonth()+1).padStart(2,"0"),
      registos: members.filter(r=>parseDemoDate(r.date)===timestamp).length,
      processos: processes.filter(r=>parseDemoDate(r.date)===timestamp).length,
      documentos: documents.filter(r=>parseDemoDate(r.date)===timestamp).length,
    };
  });
  const status = ["Activo","Inactivo","Transferido","Falecido"].map(name=>({name,value:members.filter(r=>r.status===name).length}));
  const processStatus = ["Submetido","Em análise","Concluído"].map(name=>({name,value:processes.filter(r=>r.status===name).length}));
  const recent = [
    ...members.map(r=>({...r,module:"Membros",section:"membros" as const})),
    ...processes.map(r=>({...r,module:"Processos",section:"processos" as const})),
    ...documents.map(r=>({...r,module:"Documentos",section:"documentos" as const})),
  ].sort((a,b)=>parseDemoDate(b.date)-parseDemoDate(a.date)).slice(0,5);
  return { members,processes,documents,completed,series,status,processStatus,recent };
}
