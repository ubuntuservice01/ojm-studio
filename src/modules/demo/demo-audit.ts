export const demoAuthor="Utilizador de demonstração";
export type DemoEvent={id:string;date:string;action:string;area:string;result:"Preparado"|"Solicitado"|"Concluído"|"Falhou";author:string};
export type LogDemoEvent=(action:string,area:string,result:DemoEvent["result"])=>void;
export function dateTime(value:Date=new Date()){
 return new Intl.DateTimeFormat("pt-MZ",{timeZone:"Africa/Maputo",dateStyle:"short",timeStyle:"medium"}).format(value)+" (CAT)";
}
export function makeDemoEvent(id:string,action:string,area:string,result:DemoEvent["result"],at:Date=new Date()):DemoEvent{
 return {id,date:dateTime(at),action,area,result,author:demoAuthor};
}
