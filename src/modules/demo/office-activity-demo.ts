// Immutable office-maintenance examples; no political events, people, locations or operational scheduling.
export const activityStates=["Planificada","Em curso","Realizada","Adiada","Cancelada"] as const;
export type ActivityStatus=typeof activityStates[number];
export const officeExamples=[
 {id:"EX-ADM-01",day:10,title:"Verificação de material de escritório",status:"Realizada",planned:1200,spent:1000,resource:"Material de teste"},
 {id:"EX-ADM-02",day:18,title:"Revisão de modelo documental",status:"Em curso",planned:500,spent:200,resource:"Papel de exemplo"},
 {id:"EX-ADM-03",day:22,title:"Ensaio de equipamento",status:"Planificada",planned:1500,spent:0,resource:"Equipamento de exemplo"},
 {id:"EX-ADM-04",day:28,title:"Verificação de arquivo vazio",status:"Planificada",planned:800,spent:0,resource:"Pastas de exemplo"}
] as const satisfies readonly {id:string;day:number;title:string;status:ActivityStatus;planned:number;spent:number;resource:string}[];
export function activitySummary(){
 return {total:officeExamples.length,planned:officeExamples.reduce((s,a)=>s+a.planned,0),spent:officeExamples.reduce((s,a)=>s+a.spent,0),byStatus:activityStates.map(status=>({status,total:officeExamples.filter(a=>a.status===status).length}))};
}
export function officeActivityReport(){
 const s=activitySummary();
 return {title:"Relatório de actividades de demonstração",subtitle:"Amostra administrativa fixa · Dezembro 2026",table:"Resumo dos exemplos de escritório",columns:["Indicador","Total"],rows:[["Total de exemplos",s.total],...s.byStatus.map(a=>[a.status,a.total]),["Orçamento previsto (MT)",s.planned],["Despesa ilustrativa (MT)",s.spent]],note:"Montantes e actividades inteiramente inventados. Sem participantes, transacções ou validade oficial."};
}
