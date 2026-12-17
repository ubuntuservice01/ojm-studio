// Standalone, immutable numerical examples. Never reads member records or the organisational tree.
export const exampleScopes=["Província","Distrito","Zona","Localidade","Círculo","Célula"] as const;
export type ExampleScope=typeof exampleScopes[number];
export const exampleEducation=["Todas","Ensino primário","Ensino secundário","Ensino técnico-profissional","Licenciatura","Mestrado","Doutoramento"] as const;
export type ExampleEducation=typeof exampleEducation[number];
export const aggregateFields=[
 {key:"unidade",label:"Unidade fictícia"},
 {key:"total",label:"Total"},
 {key:"habilitacao",label:"Habilitação literária"},
 {key:"idade",label:"Faixas etárias (exemplo)"},
 {key:"sexo",label:"Distribuição por sexo (exemplo)"},
 {key:"periodo",label:"Período"}
] as const;
export type AggregateField=typeof aggregateFields[number]["key"];
export type AggregateOptions={scope:ExampleScope;unit:"Todas"|"A"|"B";education:ExampleEducation;fields:readonly AggregateField[]};
export const initialAggregate:AggregateOptions={scope:"Distrito",unit:"Todas",education:"Todas",fields:["unidade","total","habilitacao","periodo"]};
// These are invented totals, deliberately independent of any demo people or geographic data.
const factors:Record<ExampleScope,number>={"Província":12,"Distrito":8,"Zona":4,"Localidade":3,"Círculo":2,"Célula":1};
const counts=[120,40,30,20,15,10,5] as const;
export function projectAggregate(options:AggregateOptions){
 const scope=exampleScopes.includes(options.scope)?options.scope:"Distrito";
 const education=exampleEducation.includes(options.education)?options.education:"Todas";
 const units=options.unit==="A"||options.unit==="B"?[options.unit]:["A","B"];
 const selected=aggregateFields.filter(f=>options.fields.includes(f.key));
 const rows=units.map(unit=>{
  const total=(counts[exampleEducation.indexOf(education)]??120)*factors[scope]*(unit==="B"?2:1);
  const younger=Math.floor(total/2),female=Math.floor(total/2);
  const row:Record<AggregateField,string|number>={unidade:scope+" "+unit+" (fictícia)",total,habilitacao:education,idade:"18–24: "+younger+"; 25–35: "+(total-younger),sexo:"F: "+female+"; M: "+(total-female),periodo:"Dezembro 2026"};
  return selected.map(f=>row[f.key]);
 });
 return {title:"Mapa estatístico de demonstração",subtitle:scope+" · "+education+" · Unidades fictícias",table:"Indicadores agregados ilustrativos",note:"Números inventados, sem relação com pessoas, unidades reais ou registos. Sem validade oficial.",columns:selected.map(f=>f.label),rows};
}
