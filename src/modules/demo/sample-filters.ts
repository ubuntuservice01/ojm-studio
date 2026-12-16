// UI demonstration only. These attributes are invented and never read from real records.
export const educationOptions=["Ensino primário","Ensino secundário","Ensino técnico-profissional","Ensino superior"];
export const skillOptions=["Informática","Electricidade","Contabilidade","Agricultura","Comunicação","Gestão"];
export const sampleProfiles=[
 {id:"M-001",age:22,education:educationOptions[1],skills:["Informática","Comunicação"]},
 {id:"M-002",age:28,education:educationOptions[2],skills:["Electricidade"]},
 {id:"M-003",age:24,education:educationOptions[3],skills:["Contabilidade","Gestão"]},
 {id:"M-004",age:19,education:educationOptions[1],skills:["Agricultura"]},
 {id:"M-005",age:31,education:educationOptions[0],skills:["Agricultura","Gestão"]},
 {id:"M-006",age:26,education:educationOptions[3],skills:["Informática","Contabilidade"]},
];
export const ageRanges=[{value:"18-24",label:"18–24 anos",min:18,max:24},{value:"25-29",label:"25–29 anos",min:25,max:29},{value:"30-35",label:"30–35 anos",min:30,max:35},{value:"36+",label:"36 anos ou mais",min:36,max:Infinity}];
export type FacetFilters={education:string[];skills:string[];ages:string[];gender:string[];status:string[];area:string[]};
export const emptyFilters=():FacetFilters=>({education:[],skills:[],ages:[],gender:[],status:[],area:[]});
export const normalize=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase().trim();
export function matchSample(id:string,filters:FacetFilters){
 const p=sampleProfiles.find(x=>x.id===id);
 const match=(selected:string[],value:string|undefined)=>!selected.length||(value!==undefined&&selected.includes(value));
 return match(filters.education,p?.education)&&(!filters.skills.length||!!p?.skills.some(s=>filters.skills.includes(s)))&&(!filters.ages.length||!!p&&ageRanges.some(a=>filters.ages.includes(a.value)&&p.age>=a.min&&p.age<=a.max));
}
