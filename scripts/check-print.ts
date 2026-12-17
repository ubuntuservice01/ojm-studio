// Browser print smoke checks for the fixed, non-official demonstration documents.
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
import {execFileSync} from "node:child_process";
import {sampleHtml,type SampleDocument} from "../src/modules/demo/institutional-sample";
import type {ReportOptions} from "../src/modules/demo/report-projection";

const dir=mkdtempSync(join(tmpdir(),"sg-ojm-print-"));
const logo="data:image/webp;base64,"+readFileSync("public/branding/OJM_Emblem.svg.webp").toString("base64");
const national="data:image/png;base64,"+readFileSync("public/branding/images.png").toString("base64");
const cases:{name:string;kind:SampleDocument;options:ReportOptions}[]=[
 ...(["ficha","relatorio","recibo","financeiro","acta","oficio"] as const).map(kind=>({name:kind,kind,options:{}})),
 {name:"relatorio-horizontal",kind:"relatorio",options:{landscape:true,fields:["indicador","total","periodo"]}},
 {name:"relatorio-coluna",kind:"relatorio",options:{fields:["total"]}}
];
const chrome=process.env.CHROME_BIN??"google-chrome";
let failures=0;
try{
 for(const item of cases){
  try{
   const html=join(dir,item.name+".html"),pdf=join(dir,item.name+".pdf");
   writeFileSync(html,sampleHtml(item.kind,logo,"17/12/2026, 05:00:00 (CAT)",item.options,national));
   execFileSync(chrome,["--headless","--disable-gpu","--disable-dev-shm-usage","--no-pdf-header-footer","--user-data-dir="+join(dir,"chrome-"+item.name),"--print-to-pdf="+pdf,pathToFileURL(html).href],{timeout:45000,stdio:"pipe"});
   const info=execFileSync("pdfinfo",[pdf],{encoding:"utf8"});
   const pages=Number(info.match(/^Pages:\s+(\d+)/m)?.[1]);
   const size=info.match(/^Page size:\s+([\d.]+) x ([\d.]+)/m);
   const expected=item.options.landscape?[841.9,595.3]:[595.3,841.9];
   if(pages!==1)throw new Error("Esperada uma página; obtidas "+pages);
   if(!size||Math.abs(Number(size[1])-expected[0]!)>3||Math.abs(Number(size[2])-expected[1]!)>3)throw new Error("Formato A4/orientação incorrectos");
   const content=execFileSync("pdftotext",["-layout",pdf,"-"],{encoding:"utf8"}).replace(/\s+/g," ");
   for(const required of ["SEM VALIDADE OFICIAL","O Responsável pela Emissão","Utilizador de demonstração","Ubuntu Service, Limitada"]){
    if(!content.includes(required))throw new Error("Texto ausente: "+required);
   }
   if(item.name==="relatorio-coluna"&&content.includes("Actividades previstas"))throw new Error("Coluna excluída reapareceu");
   const images=execFileSync("pdfimages",["-list",pdf],{encoding:"utf8"}).split("\n").filter(line=>/^\s*\d+\s+\d+\s+image\s/.test(line));
   if(images.length<2)throw new Error("Os dois emblemas não foram encontrados no PDF");
   console.log("OK "+item.name+" — A4, uma página, dois emblemas e assinatura.");
  }catch(error){failures++;console.error("FALHOU "+item.name,error instanceof Error?error.message:error);}
 }
}finally{rmSync(dir,{recursive:true,force:true});}
if(failures)process.exitCode=1;
