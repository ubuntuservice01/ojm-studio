import type {AggregateOptions} from "./aggregate-demo";
export const reportFields=[{key:"indicador",label:"Indicador"},{key:"total",label:"Total"},{key:"periodo",label:"Período"}] as const;
export type ReportField=typeof reportFields[number]["key"];
const sampleRows=[{indicador:"Actividades previstas",total:8,periodo:"Dezembro 2026"},{indicador:"Actividades concluídas",total:5,periodo:"Dezembro 2026"},{indicador:"Actividades por concluir",total:3,periodo:"Dezembro 2026"}] as const;
export type ReportOptions={fields?:readonly ReportField[];landscape?:boolean;aggregateDemo?:AggregateOptions;officeActivityDemo?:boolean};
export function projectReport(fields:readonly ReportField[]=["indicador","total"]){
 const selected=reportFields.filter(f=>fields.includes(f.key));
 return {columns:selected.map(f=>f.label),rows:sampleRows.map(r=>selected.map(f=>r[f.key]))};
}
