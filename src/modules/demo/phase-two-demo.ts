// Fixed examples for testing a generic administrative workflow. No person records.
export const stages=["Rascunho","Submetido","Em análise","Aprovado","Rejeitado","Concluído"] as const;
export type ProcessStage=typeof stages[number];
export const nextStages:Record<ProcessStage,readonly ProcessStage[]>={"Rascunho":["Submetido"],"Submetido":["Em análise"],"Em análise":["Aprovado","Rejeitado"],"Aprovado":["Concluído"],"Rejeitado":[],"Concluído":[]};
export type ProcessExample={id:string;title:string;stage:ProcessStage;history:{stage:ProcessStage;date:string;author:string}[]};
export const initialProcesses=():ProcessExample[]=>[
 {id:"EX-P01",title:"Pedido fictício de material de escritório",stage:"Rascunho",history:[]},
 {id:"EX-P02",title:"Revisão de modelo documental",stage:"Submetido",history:[]},
 {id:"EX-P03",title:"Verificação de equipamento de teste",stage:"Em análise",history:[]}
];
export function transitionProcess(p:ProcessExample,next:ProcessStage,date:string):ProcessExample{
 if(!nextStages[p.stage].includes(next))return p;
 return {...p,stage:next,history:[...p.history,{stage:next,date,author:"Utilizador de demonstração"}]};
}
export const activityExamples=[
 {id:"EX-A01",day:10,title:"Teste de sala de formação",status:"Concluído",total:12},
 {id:"EX-A02",day:18,title:"Revisão de documentação de teste",status:"Agendado",total:null},
 {id:"EX-A03",day:22,title:"Verificação de equipamento",status:"Agendado",total:null}
] as const;
