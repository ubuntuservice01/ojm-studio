import {demoId} from "./example";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";
import {
  allowed,
  fields,
  notes,
  rows,
  sections,
  unpack,
  type Case,
  type Profile,
} from "./model";
import { issuingOffice } from "./office";
import { getFile, saveBlob } from "./api";
async function picture(blob: Blob, x = 0, y = 0, width = 1, height = 1) {
  const im = await createImageBitmap(blob);
  const c = document.createElement("canvas");
  c.width = Math.min(600, im.width * width);
  c.height = (c.width * im.height * height) / (im.width * width);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(
    im,
    x * im.width,
    y * im.height,
    width * im.width,
    height * im.height,
    0,
    0,
    c.width,
    c.height,
  );
  im.close();
  return c.toDataURL("image/jpeg", 0.93);
}
export async function build(m: Case, p: Profile) {
  const f = unpack(m);
  const doc = new jsPDF({ compress: true });
  const [arms, left, right] = await Promise.all(
    [
      "/branding/images.png",
      "/frelimo-01-scaled.png",
      "/branding/OJM_Emblem.svg.webp",
    ].map(async (path, i) => {
      const b = await (await fetch(path)).blob();
      return i === 1
        ? picture(b, 727 / 2560, 333 / 1897, 1108 / 2560, 1234 / 1897)
        : picture(b);
    }),
  );
  doc.addImage(arms!, "JPEG", 99, 12, 12, 13);
  doc.addImage(left!, "JPEG", 17, 32, 18, 20);
  doc.addImage(right!, "JPEG", 174, 32, 18, 20);
  doc
    .setFont("times", "bold")
    .setFontSize(12)
    .text("REPÚBLICA DE MOÇAMBIQUE", 105, 35, { align: "center" });
  doc
    .setFont("times", "normal")
    .setFontSize(10)
    .text(
      ["Província de " + (p.provincia || "Niassa"), "Organização da Juventude Moçambicana", ...(p.nivel_emissao === "Nacional" ? ["Secretariado Nacional"] : p.nivel_emissao === "Provincial" ? ["Secretariado Provincial"] : ["Distrito de " + p.distrito])],
      105,
      40,
      { align: "center" },
    );
  const issuer = m.id===demoId ? "Utilizador de demonstração" : p.nome_emissor || p.uid || "Utilizador autorizado";
  const stamp = new Date().toLocaleString("pt-PT",{ timeZone:"Africa/Maputo",dateStyle:"short",timeStyle:"short" });
  doc.setFont("times","bold").setFontSize(10)
    .text("VISTO",168,11,{align:"center"})
    .setFont("times","normal").text("O Secretário " + (p.nivel_emissao || "Distrital"),168,15.5,{align:"center"})
    .setDrawColor(55).line(143,23,193,23);
  if(p.secretario){
    doc.setFont("times","bold").setFontSize(9);
    let size=9;
    while(doc.splitTextToSize(p.secretario,52).length>2 && size>6)doc.setFontSize(--size);
    doc.text(doc.splitTextToSize(p.secretario,52),168,26.5,{align:"center",lineHeightFactor:1.05});
  }
  doc.setDrawColor(165, 22, 35).line(16, 56, 194, 56);
  doc
    .setFont("times", "bold")
    .setFontSize(15)
    .text("Processo Individual de Membro", 16, 66);
  doc
    .setFontSize(11)
    .text("N.º " + m.numero + (m.draft ? " · RASCUNHO" : ""), 16, 73);
  const portrait = f.photo ? await picture(await getFile(m.id, f.photo, true)) : null;
  sections.forEach(([label], i) => {
    if (!allowed(i, p)) return;
    const body: string[][] = [];
    body.push([(i ? i + ". " : "") + label, notes[i] ?? ""]);
    rows(f, i).forEach((row, n) =>
      fields(i).forEach(([k, l]) =>
        body.push([
          (rows(f, i).length > 1 ? n + 1 + " · " : "") + l,
          row[k] || "—",
        ]),
      ),
    );
    if (i === 23)
      f.files.forEach((a) => body.push([a.type, a.side + " · " + a.name]));
    const withPortrait = i === 1 && portrait !== null;
    const tableRows = withPortrait ? body.map(([key, value], index) => {
      if (index === 0) return [{content: key!, colSpan: 3}];
      if (index === 1) return [key!, value!, {content: "", rowSpan: 6}];
      if (index <= 6) return [key!, value!];
      return [key!, {content: value!, colSpan: 2}];
    }) : body;
    autoTable(doc, {
      ...(i === 0 ? { startY: 79 } : {}),
      pageBreak: "avoid",
      margin: { left: 16, right: 16, top: 19, bottom: 24 },
      body: tableRows,
      theme: "grid",
      rowPageBreak: "avoid",
      styles: { fontSize: 9, cellPadding: 2, overflow: "linebreak" },
      columnStyles: withPortrait
        ? { 0: { cellWidth: 55 }, 1: { cellWidth: 84 }, 2: { cellWidth: 39 } }
        : { 0: { cellWidth: 70 } },
      didDrawCell: ({cell, column, row}) => {
        if (!withPortrait || !portrait || column.index !== 2 || row.index !== 1) return;
        const width = Math.min(35, cell.width - 4, (cell.height - 4) * 35 / 45);
        const height = width * 45 / 35;
        doc.addImage(portrait, "JPEG", cell.x + (cell.width - width) / 2,
          cell.y + (cell.height - height) / 2, width, height);
      },
      didParseCell: ({ cell, row }) => {
        if (i === 1 && row.index === 1) cell.styles.fontStyle = "bold";
        if (withPortrait && row.index >= 1 && row.index <= 6) cell.styles.minCellHeight = 8.2;
        if (
          sections.some(
            ([s], i) => body[row.index]?.[0] === (i ? i + ". " : "") + s,
          )
        ) {
          cell.styles.fillColor = [251, 238, 239];
          cell.styles.fontStyle = "bold";
          cell.styles.textColor = [139, 18, 34];
        }
      },
    });
  });
  let y = (doc as jsPDF & {lastAutoTable:{finalY:number}}).lastAutoTable.finalY + 10;
  if (y + 36 > 273) { doc.addPage(); y=35; }
  doc.setFont("times","normal").setFontSize(11).setTextColor(24).setDrawColor(55)
    .text("O Responsável pela Emissão",105,y,{align:"center"})
    .line(64,y+24,146,y+24).setFont("times","bold")
    .text(issuer,105,y+29,{align:"center"})
    .setFont("times","normal").setFontSize(10)
    .text(p.perfil,105,y+34,{align:"center"});
  for (let i = 1; i <= doc.getNumberOfPages(); i++) {
    doc.setPage(i);
    if(m.id===demoId)doc.setFont("helvetica","bold").setFontSize(9).setTextColor(164,18,34).text("DEMONSTRAÇÃO · SEM VALIDADE OFICIAL",105,9,{align:"center"});
    doc.setFillColor(167,25,32).rect(16,276,59,1,"F")
      .setFillColor(234,179,8).rect(75,276,60,1,"F")
      .setFillColor(0,107,69).rect(135,276,59,1,"F");
    doc.setFont("helvetica","normal")
      .setFontSize(8)
      .setTextColor(80)
      .text("Gerado por: " + issuer + " · " + stamp + " (Maputo)",16,281.5)
      .text("SG-OJM · Ubuntu Service, Limitada · Confidencial · Processo n.º " + m.numero, 16, 286)
      .text(i + " / " + doc.getNumberOfPages(), 193, 286, { align: "right" });
  }
  return doc.output("blob");
}
export async function output(m: Case, _p: Profile, print: boolean) {
  const b = await build(m, await issuingOffice());
  if (!print) return saveBlob(b, m.id===demoId?"DEMO-Manuel-Matola.pdf":"Processo-" + m.numero + ".pdf");
  const frame = document.createElement("iframe");
  frame.style.cssText = "position:fixed;width:1px;height:1px;bottom:0;right:0";
  frame.src = URL.createObjectURL(b);
  frame.onload = () => frame.contentWindow?.print();
  document.body.append(frame);
  setTimeout(() => {
    frame.remove();
    URL.revokeObjectURL(frame.src);
  }, 120000);
}
