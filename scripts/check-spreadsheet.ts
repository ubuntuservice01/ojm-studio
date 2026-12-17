// Validate opening legacy Excel XML in an independent spreadsheet application.
import {mkdtempSync,writeFileSync,readFileSync,existsSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
import {execFileSync} from "node:child_process";
import {sampleSpreadsheet} from "../src/modules/demo/institutional-sample";
import type {ReportOptions} from "../src/modules/demo/report-projection";
const dir=mkdtempSync(join(tmpdir(),"sg-ojm-sheet-"));
const variants:{name:string;options:ReportOptions}[]=[
 {name:"completo",options:{fields:["indicador","total","periodo"],landscape:true}},
 {name:"coluna",options:{fields:["total"]}}
];
try{
 for(const v of variants){
  const input=join(dir,v.name+".xml");
  const xlsx=join(dir,v.name+".xlsx");
  const csv=join(dir,v.name+".csv");
  writeFileSync(input,sampleSpreadsheet("17/12/2026, 05:00:00 (CAT)",v.options));
  const profile="-env:UserInstallation="+pathToFileURL(join(dir,"profile-"+v.name)).href;
  execFileSync("libreoffice",[profile,"--headless","--convert-to","xlsx:Calc MS Excel 2007 XML","--outdir",dir,input],{timeout:90000,stdio:"pipe"});
  if(!existsSync(xlsx))throw new Error("Falha na abertura/conversão XML: "+v.name);
  execFileSync("libreoffice",[profile,"--headless","--convert-to","csv:Text - txt - csv (StarCalc):44,34,76,1","--outdir",dir,xlsx],{timeout:90000,stdio:"pipe"});
  if(!existsSync(csv))throw new Error("Falha na leitura do XLSX convertido: "+v.name);
  const text=readFileSync(csv,"utf8");
  for(const required of ["SEM VALIDADE OFICIAL","O Responsável pela Emissão","Utilizador de demonstração","Ubuntu Service, Limitada","Total"]){
   if(!text.includes(required))throw new Error("Conteúdo ausente: "+required);
  }
  if(v.name==="coluna"&&text.includes("Actividades previstas"))throw new Error("Coluna excluída reapareceu");
  if(v.name==="completo"&&!text.includes("Actividades previstas"))throw new Error("Dados esperados ausentes");
  const values=text.split(/\r?\n/).map(row=>row.split(",").map(cell=>cell.trim().replace(/^"|"$/g,"")));
  for(const n of ["8","5","3"])if(!values.some(row=>row.includes(n)))throw new Error("Valor ausente: "+n);
  console.log("OK Excel XML "+v.name+" — importação, conversão XLSX e leitura verificadas.");
 }
}finally{rmSync(dir,{recursive:true,force:true});}
