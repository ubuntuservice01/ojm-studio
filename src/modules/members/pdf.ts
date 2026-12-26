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
  doc.addImage(arms!, "JPEG", 99, 10, 12, 13);
  doc.addImage(left!, "JPEG", 17, 26, 18, 20);
  doc.addImage(right!, "JPEG", 174, 26, 18, 20);
  doc
    .setFont("times", "bold")
    .setFontSize(12)
    .text("REPÚBLICA DE MOÇAMBIQUE", 105, 31, { align: "center" });
  doc
    .setFont("times", "normal")
    .setFontSize(10)
    .text(
      ["Organização da Juventude Moçambicana", "Distrito de " + m.distrito],
      105,
      37,
      { align: "center" },
    );
  doc.setDrawColor(165, 22, 35).line(16, 49, 194, 49);
  doc
    .setFont("times", "bold")
    .setFontSize(15)
    .text("Processo Individual de Membro", 16, 60);
  doc
    .setFontSize(11)
    .text("N.º " + m.numero + (m.draft ? " · RASCUNHO" : ""), 16, 67);
  if (f.photo)
    doc.addImage(
      await picture(await getFile(m.id, f.photo, true)),
      "JPEG",
      175,
      52,
      17.5,
      22.5,
    );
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
    autoTable(doc, {
      ...(i === 0 ? { startY: 78 } : {}),
      pageBreak: "avoid",
      margin: { left: 16, right: 16, top: 19, bottom: 19 },
      body,
      theme: "grid",
      rowPageBreak: "avoid",
      styles: { fontSize: 9, cellPadding: 2, overflow: "linebreak" },
      columnStyles: { 0: { cellWidth: 70 } },
      didParseCell: ({ cell, row }) => {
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
  for (let i = 1; i <= doc.getNumberOfPages(); i++) {
    doc.setPage(i);
    doc
      .setFontSize(9)
      .setTextColor(80)
      .text("Confidencial · OJM · Processo n.º " + m.numero, 16, 286)
      .text(i + " / " + doc.getNumberOfPages(), 193, 286, { align: "right" });
  }
  return doc.output("blob");
}
export async function output(m: Case, p: Profile, print: boolean) {
  const b = await build(m, p);
  if (!print) return saveBlob(b, "Processo-" + m.numero + ".pdf");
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
