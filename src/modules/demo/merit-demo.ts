// Standalone demonstration of voluntary community achievements.
// No link to member identifiers, political affiliation, quotas or case records.
export const criteria = [
 {id:"formacao",label:"Formação",description:"Conclusão de uma formação ou capacitação.",example:"Certificado fictício de formação em informática"},
 {id:"voluntariado",label:"Voluntariado",description:"Contributo voluntário numa iniciativa comunitária.",example:"Declaração fictícia de voluntariado comunitário"},
 {id:"solidariedade",label:"Solidariedade",description:"Contributo voluntário para uma iniciativa de apoio social.",example:"Declaração fictícia de apoio comunitário"},
 {id:"inovacao",label:"Inovação",description:"Iniciativa útil à comunidade, com resultado demonstrável.",example:"Relatório fictício de projecto comunitário"},
 {id:"realizacao",label:"Realização pessoal",description:"Mérito académico, profissional, desportivo ou cultural.",example:"Certificado fictício de realização académica"},
] as const;
export type CriterionId=typeof criteria[number]["id"];
export type Contribution={criterion:CriterionId;status:"Pendente"|"Validado"|"Por corrigir";date:string};
export type HistoryEntry={criterion:CriterionId;action:"Submetido"|"Validado"|"Devolvido para correcção";date:string;reference:string};
export type MeritState={contributions:Contribution[];history:HistoryEntry[]};
export const initialMerit=():MeritState=>({contributions:[],history:[]});
export function starCount(state:MeritState){return new Set(state.contributions.filter(c=>c.status==="Validado"&&criteria.some(k=>k.id===c.criterion)).map(c=>c.criterion)).size;}
export function hasDistinction(state:MeritState){return starCount(state)===criteria.length;}
export function updateMerit(state:MeritState,id:CriterionId,action:HistoryEntry["action"],date:string):MeritState{
 const criterion=criteria.find(c=>c.id===id);
 if(!criterion)return state;
 const current=state.contributions.find(c=>c.criterion===id);
 if(action==="Submetido"&&current&&current.status!=="Por corrigir")return state;
 if(action!=="Submetido"&&current?.status!=="Pendente")return state;
 const status:Contribution["status"]=action==="Validado"?"Validado":action==="Submetido"?"Pendente":"Por corrigir";
 return {contributions:[...state.contributions.filter(c=>c.criterion!==id),{criterion:id,status,date}],history:[...state.history,{criterion:id,action,date,reference:criterion.example}]};
}
