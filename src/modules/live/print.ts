import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";
import QRCode from "qrcode";
import { saveBlob } from "../members/api";
import { issuingOffice } from "../members/office";
import { date, link, money, type Item, type Person } from "./data";
async function base(title: string) {
  const p = await issuingOffice(),
    doc = new jsPDF();
  const logo = async (
    path: string,
    x: number,
    y: number,
    w: number,
    h: number,
    crop = false,
  ) => {
    const image = await createImageBitmap(await (await fetch(path)).blob());
    const c = document.createElement("canvas");
    c.width = 330;
    c.height = 365;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 330, 365);
    if (crop) ctx.drawImage(image, 727, 333, 1108, 1234, 0, 0, 330, 365);
    else ctx.drawImage(image, 0, 0, 330, 365);
    image.close();
    doc.addImage(c.toDataURL("image/jpeg", 0.95), "JPEG", x, y, w, h);
  };
  await logo("/branding/images.png", 99, 10, 12, 13);
  await logo("/frelimo-01-scaled.png", 16, 32, 18, 20, true);
  await logo("/branding/OJM_Emblem.svg.webp", 176, 32, 18, 20);
  doc
    .setFont("times", "bold")
    .setFontSize(10)
    .text("VISTO", 168, 10, { align: "center" })
    .text("O Secretário " + p.nivel_emissao, 168, 15, { align: "center" })
    .line(142, 23, 194, 23);
  doc
    .setFontSize(8)
    .text(doc.splitTextToSize(p.secretario ?? "", 52), 168, 26, {
      align: "center",
    });
  doc
    .setFontSize(12)
    .text("REPÚBLICA DE MOÇAMBIQUE", 105, 33, { align: "center" })
    .setFont("times", "normal")
    .setFontSize(11)
    .text(
      [
        "Província de " + p.provincia,
        "Organização da Juventude Moçambicana",
        p.nivel_emissao === "Distrital"
          ? "Distrito de " + p.distrito
          : "Secretariado " + p.nivel_emissao,
      ],
      105,
      39,
      { align: "center" },
    );
  doc
    .setDrawColor(165, 22, 35)
    .line(16, 56, 194, 56)
    .setFont("times", "bold")
    .setFontSize(15)
    .text(title, 16, 68);
  return { doc, p };
}
async function finish(
  { doc, p }: Awaited<ReturnType<typeof base>>,
  file: string,
  url?: string,
) {
  let y =
    (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable
      .finalY + 13;
  if (y > 230) {
    doc.addPage();
    y = 35;
  }
  const name = p.nome_emissor ?? p.perfil;
  doc
    .setFont("times", "normal")
    .setFontSize(11)
    .setTextColor(22)
    .text("O Responsável pela Emissão", 105, y, { align: "center" })
    .setDrawColor(30)
    .line(64, y + 21, 146, y + 21)
    .text(name, 105, y + 27, { align: "center" })
    .text(p.perfil, 105, y + 32, { align: "center" });
  if (url)
    doc.addImage(
      await QRCode.toDataURL(url, { margin: 1 }),
      "PNG",
      162,
      y,
      29,
      29,
    );
  for (let page = 1; page <= doc.getNumberOfPages(); page++) {
    doc.setPage(page);
    doc
      .setFillColor(167, 25, 32)
      .rect(16, 276, 59, 1, "F")
      .setFillColor(234, 179, 8)
      .rect(75, 276, 60, 1, "F")
      .setFillColor(0, 107, 69)
      .rect(135, 276, 59, 1, "F");
    doc
      .setFontSize(9)
      .text(
        "Gerado por " +
          name +
          " · " +
          new Date().toLocaleString("pt-PT", { timeZone: "Africa/Maputo" }),
        16,
        282,
      )
      .text("SG-OJM · Ubuntu Service, Limitada · Confidencial", 16, 287)
      .text(page + " / " + doc.getNumberOfPages(), 194, 287, {
        align: "right",
      });
  }
  saveBlob(doc.output("blob"), file + ".pdf");
}
export async function printItem(i: Item, m?: Person) {
  const d = i.dados,
    title =
      i.tipo === "Quota" ? "Recibo de quota" : (d["categoria"] ?? "Documento");
  const b = await base(title + " · N.º " + i.numero);
  const rows = [
    ["Data de registo", date(i.criado)],
    ["Assunto", i.titulo],
  ];
  if (m)
    rows.push(
      ["Membro", m.nome],
      ["Cartão", m.cartao || "—"],
      ["Célula", m.celula || "—"],
    );
  if (i.tipo === "Quota")
    rows.push(
      ["Total recebido", money(Number(i.valor))],
      ["Período", d["meses"] + " mês(es) a partir de " + d["mes"]],
      ["Pagamento", d["metodo"] ?? ""],
      ["Referência", d["referencia"] || "—"],
    );
  else rows.push(["Data", d["data"] ?? ""], ["Conteúdo", d["texto"] ?? ""]);
  autoTable(b.doc, {
    startY: 76,
    margin: { left: 16, right: 16, bottom: 26 },
    body: rows,
    theme: "grid",
    columnStyles: { 0: { cellWidth: 46 } },
  });
  await finish(b, title + "-" + i.numero, link("verificar", i.id));
}
export async function report(title: string, rows: (string | number)[][]) {
  const b = await base("Relatório · " + title);
  autoTable(b.doc, {
    startY: 75,
    margin: { left: 16, right: 16, bottom: 25 },
    head: rows.slice(0, 1),
    body: rows.slice(1),
    headStyles: { fillColor: [155, 24, 42] },
    styles: { fontSize: 9 },
  });
  await finish(b, "Relatorio-" + title);
}
