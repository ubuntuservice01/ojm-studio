import { api } from "../members/api";
import type { Profile } from "../members/model";
import { useState } from "react";
import { Download, FileText, Printer, Table2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sampleHtml, sampleSpreadsheet, type SampleDocument } from "./institutional-sample";

import { dateTime, type LogDemoEvent } from "./demo-audit";
import type { ReportOptions } from "./report-projection";
const generated=()=>dateTime();
async function embeddedLogo(path:string,mime:string):Promise<string>{
 const response=await fetch(path);
 if(!response.ok)throw new Error("Logótipo indisponível");
 const blob=await response.blob();
 const file=new Blob([blob],{type:mime});
 return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>typeof reader.result==="string"?resolve(reader.result):reject(new Error("Logótipo inválido"));reader.onerror=()=>reject(reader.error);reader.readAsDataURL(file);});
}
async function renderDocument(kind:SampleDocument,options:ReportOptions){
 const [logo,frelimo,national]=await Promise.all([embeddedLogo("/branding/OJM_Emblem.svg.webp","image/webp"),embeddedLogo("/frelimo-01-scaled.png","image/png"),embeddedLogo("/branding/images.png","image/png")]);
 return sampleHtml(kind,logo,generated(),options,frelimo,national,(await api<Profile>("perfil")).nivel_emissao);
}
function download(content:string,mime:string,name:string){
 const url=URL.createObjectURL(new Blob([content],{type:mime}));
 const a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export function InstitutionalSamples({kind,options={},onLog}:{kind:SampleDocument;options?:ReportOptions;onLog?:LogDemoEvent}){
 const [notice,setNotice]=useState("");
 const [busy,setBusy]=useState(false);
 async function save(){
  setBusy(true);setNotice("");
  try{download(await renderDocument(kind,options),"text/html;charset=utf-8","sg-ojm-"+kind+"-exemplo.html");setNotice("Modelo HTML preparado para descarga.");onLog?.("Modelo HTML preparado",kind,"Preparado");}catch{setNotice("Não foi possível preparar o ficheiro com logótipo. Tente novamente.");onLog?.("Preparação de HTML",kind,"Falhou");}finally{setBusy(false);}
 }
 async function print(){
  const win=window.open("","_blank");
  if(!win){setNotice("Autorize a abertura de janelas para imprimir.");onLog?.("Pedido de impressão",kind,"Falhou");return;}
  setBusy(true);setNotice("");
  try{
   win.opener=null;
   win.document.open();win.document.write(await renderDocument(kind,options));win.document.close();
   const imgs=Array.from(win.document.images);
   await Promise.all(imgs.map(img=>img.complete?Promise.resolve():new Promise<void>(resolve=>{img.addEventListener("load",()=>resolve(),{once:true});img.addEventListener("error",()=>resolve(),{once:true});})));
   win.focus();onLog?.("Impressão / PDF solicitados",kind,"Solicitado");win.print();
  }catch{win.close();setNotice("Não foi possível preparar a impressão.");onLog?.("Preparação da impressão",kind,"Falhou");}finally{setBusy(false);}
 }
 return <section className="rounded-lg border bg-background p-4 sm:p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div className="flex min-w-0 items-start gap-3"><div className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted"><FileText size={20}/></div><div><h2 className="font-semibold">{({ficha:"Ficha individual",relatorio:"Relatório",recibo:"Recibo",financeiro:"Resumo financeiro",acta:"Acta",oficio:"Ofício"}[kind])+" — modelo de demonstração"}</h2><p className="mt-1 text-xs text-muted-foreground">Cabeçalho duplo · Tabela fechada · Assinatura · Rodapé compacto · Dados fictícios.</p></div></div><div className="flex flex-wrap gap-2"><Button variant="outline" size="sm" disabled={busy} onClick={save}><Download size={15}/> Baixar modelo HTML</Button><Button size="sm" disabled={busy} onClick={print}><Printer size={15}/> Imprimir / PDF</Button>{kind==="relatorio"&&<Button variant="outline" size="sm" onClick={()=>{download(sampleSpreadsheet(generated(),options),"application/xml;charset=utf-8","sg-ojm-relatorio-exemplo.xml");onLog?.("Excel XML preparado",kind,"Preparado");}}><Table2 size={15}/> Excel (XML)</Button>}</div></div>{notice&&<p role="status" className="mt-3 text-sm text-muted-foreground">{notice}</p>}</section>;
}
