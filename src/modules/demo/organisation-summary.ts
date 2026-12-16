import { demoUnits, organisationLevels, sections, type DemoRow, type DemoUnit } from "./demo-data";

export function getOrganisationSummary(members:DemoRow[]=sections.membros.rows,units:DemoUnit[]=demoUnits) {
  const women = members.filter(m=>m.gender==="Mulher").length;
  const men = members.filter(m=>m.gender==="Homem").length;
  const active = members.filter(m=>m.status==="Activo").length;
  const levels = organisationLevels.map(level=>({level,count:units.filter(u=>u.level===level).length}));
  const paid = sections.quotas.rows.filter(r=>r.status==="Pago");
  const overdue = sections.quotas.rows.filter(r=>r.status==="Em atraso");
  const sum = (rows:typeof sections.quotas.rows)=>rows.reduce((total,r)=>total+(Number.parseFloat(r.date.replace(/[^0-9.]/g,""))||0),0);
  return { total:members.length,women,men,unspecified:members.length-women-men,active,levels,paid:sum(paid),overdue:sum(overdue),pendingProcesses:sections.processos.rows.filter(r=>["Submetido","Em análise"].includes(r.status)).length,scheduled:sections.actividades.rows.filter(r=>r.status==="Agendado").length };
}
