// Fixed aggregate examples, not accounts, donations or records of individuals.
export const financeExamples=[
 {period:"Outubro 2026",income:3500,expense:1200},
 {period:"Novembro 2026",income:4200,expense:1900},
 {period:"Dezembro 2026",income:5000,expense:2100}
] as const;
export function financeSummary(rows:readonly {income:number;expense:number}[]){
 const income=rows.reduce((sum,r)=>sum+r.income,0);
 const expense=rows.reduce((sum,r)=>sum+r.expense,0);
 return {income,expense,balance:income-expense};
}
export const archiveExamples=[
 {id:"EX-D01",kind:"acta",title:"Acta de ensaio de equipamento",category:"Acta",date:"10/12/2026"},
 {id:"EX-D02",kind:"oficio",title:"Ofício de exemplo — manutenção",category:"Ofício",date:"12/12/2026"},
 {id:"EX-D03",kind:"relatorio",title:"Relatório de actividades fictícias",category:"Relatório",date:"16/12/2026"}
] as const;
