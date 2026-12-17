import type { Section } from "./demo-data";

export const searchCategories = ["Todos", "Gestão", "Operações", "Finanças", "Documentos e relatórios", "Administração"] as const;
export type SearchCategory = typeof searchCategories[number];
const categoryBySection: Record<Section, Exclude<SearchCategory,"Todos">> = {
 painel:"Gestão", membros:"Gestão", registos:"Gestão", estrutura:"Gestão", merito:"Gestão",
 processos:"Operações", actividades:"Operações", comunicacao:"Operações",
 quotas:"Finanças", documentos:"Documentos e relatórios", relatorios:"Documentos e relatórios",
 administracao:"Administração"
};
const aliases: Partial<Record<Section,string>> = {painel:"painel dashboard início",merito:"bom jovem estrelas certificado",quotas:"finanças pagamentos",estrutura:"zonas localidades círculos células",administracao:"configurações",documentos:"actas ficheiros"};
const normalize=(value:string)=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt").trim();
export function filterModules<T extends {key:Section;label:string}>(items:T[],query:string,category:SearchCategory):T[]{
 const words=normalize(query).split(/\s+/).filter(Boolean);
 return items.filter(item=>(category==="Todos"||categoryBySection[item.key]===category)&&words.every(word=>normalize(item.label+" "+(aliases[item.key]??"")).includes(word)));
}
