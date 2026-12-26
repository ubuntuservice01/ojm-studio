import type { Case, Profile } from "./model";
export const demoId = "exemplo-manuel";
export function demoCase(p: Profile): Case {
  const name = "Manuel António Matola",
    card = "DEMO-0012",
    cell = "Célula Horizonte · Exemplo",
    secretary = "Amélia Exemplo";
  return {
    id: demoId,
    distrito: "Lichinga",
    numero: 12,
    draft: false,
    versao: 2,
    dados: {
      name,
      card,
      cell,
      birth: "2001-03-14",
      photo: "foto",
      values: {
        province: "Niassa",
        district: "Lichinga",
        unit: cell,
        opening: "2023-03-06",
        card,
        joined: "2023-03-06",
        status: "Activo",
        name,
        birth: "2001-03-14",
        sex: "Masculino",
        origin: "Lichinga, Niassa",
        nation: "Moçambicana",
        civil: "Solteiro",
        father: "António Manuel Matola",
        mother: "Rosa Luís Matola",
        identity: "BI",
        identityNo: "DEMO-BI-0012",
        home: "Bairro de demonstração, quarteirão 4, casa 12",
        phone: "+258 00 000 0012",
        mail: "manuel.matola@example.org",
        emergency: "Rosa Matola · +258 00 000 0013",
        cell,
        zone: "Zona Horizonte",
        committee: "Comité da Cidade de Lichinga",
        position: "Responsável pela comunicação",
        party: "Sem cartão",
        fees: "Regularizadas até Dezembro de 2026",
        proposer: "Celso Exemplo",
        opinion: "Favorável",
        approved: "2023-03-06",
        secretary,
        signature: "Assinatura simulada",
        work: "Técnico de informática",
        location: "Centro Digital Horizonte",
        support: "Formação digital e comunicação",
        issuedAt: "Lichinga",
        issued: "2024-04-10",
        expiry: "2029-04-10",
        skills: "Informática, Comunicação, Liderança",
        other: "Fotografia",
        days: "Sábados e domingos",
        hours: "08h00 às 12h00",
        channels: "Chamada, WhatsApp",
        second: "+258 00 000 0014",
        goal: "Coordenação de projectos comunitários",
        training: "Gestão de projectos e oratória",
        mentor: secretary,
        review: "2027-03-06",
        received: card,
        receivedOn: "2023-03-15",
        signed: "Assinatura simulada",
        checkedBy: secretary,
        checkedOn: "2026-12-15",
        missing: "Nada pendente na simulação",
        notes:
          "Menção de mérito pela organização de oficinas de informática. Exemplo sem validade oficial.",
        attached:
          "Fotografias tipo passe, Cópia do documento de identificação, Certificados académicos, Curriculum vitae, Ficha de inscrição",
        access: "Perfis autorizados da organização",
        storage: "Demonstração local, sem registo na base de dados",
        member: "Assinatura simulada",
        memberDate: "2023-03-06",
        agent: secretary,
        agentDate: "2023-03-06",
      },
      rows: {
        s3: [
          {
            course: "Técnico médio de informática",
            school: "Instituto Horizonte",
            start: "2019",
            end: "2021",
            certificate: "DEMO-CERT-12",
          },
        ],
        s4: [
          {
            job: "Técnico de informática",
            company: "Centro Digital Horizonte",
            start: "2022",
            end: "Actual",
            place: "Lichinga",
          },
        ],
        s5: [
          {
            job: "Membro",
            body: "Célula Nascente",
            start: "2023",
            end: "2024",
            notes: "Transferido por mudança de residência",
          },
          {
            job: "Responsável pela comunicação",
            body: cell,
            start: "2024",
            end: "Actual",
            notes: "Apoio às actividades locais",
          },
        ],
        s6: [
          { skill: "Português", level: "Fluente", year: "2021" },
          {
            skill: "Formação em fotografia",
            level: "Centro Digital Horizonte",
            year: "2025",
          },
        ],
        s8: [
          {
            year: "2026",
            months: "Janeiro a Dezembro",
            amount: "600",
            receipt: "DEMO-2026-12",
            receiver: secretary,
          },
        ],
        s9: [
          {
            date: "2024-02-12",
            kind: "Transferência",
            reason: "Mudança de residência para a zona Horizonte",
            by: "Comité da Cidade",
          },
        ],
        s10: [
          {
            date: "2026-06-20",
            activity: "Oficina de informática",
            place: "Lichinga",
            role: "Formador",
          },
          {
            date: "2026-10-10",
            activity: "Jornada de limpeza",
            place: "Zona Horizonte",
            role: "Voluntário",
          },
        ],
        s21: [
          {
            date: "2024-02-12",
            change: "Actualização da célula",
            author: secretary,
          },
          {
            date: "2026-12-15",
            change: "Conferência dos documentos e quotas",
            author: secretary,
          },
        ],
      },
      files: [
        ["BI", "Frente"],
        ["BI", "Verso"],
        ["Certificado", "Página"],
        ["Curriculum vitae", "Página"],
        ["Outro", "Ficha de inscrição"],
      ].map(([type, side], i) => ({
        path: "anexo-" + i,
        type: type!,
        side: side!,
        name:
          ["BI-frente", "BI-verso", "Certificado", "CV", "Inscricao"][i] +
          "-DEMO.pdf",
      })),
    },
    ...(p.saude
      ? {
          health: {
            blood: "O+",
            care: "Sem cuidados específicos indicados no exemplo.",
          },
        }
      : {}),
    ...(p.disciplina
      ? {
          discipline: [
            {
              date: "2026-07-01",
              kind: "Louvor",
              reason: "Apoio à formação digital de jovens",
              body: "Comité da Cidade",
            },
          ],
        }
      : {}),
    events: [
      {
        actor: secretary,
        evento: "Verificação simulada",
        instante: "2026-12-15T08:00:00Z",
      },
      {
        actor: secretary,
        evento: "Registo simulado",
        instante: "2023-03-06T08:00:00Z",
      },
    ],
  };
}
export async function demoFile(path: string) {
  if (path === "foto") {
    const response = await fetch("/membro-demonstracao.jpg");
    if (!response.ok) throw Error("Fotografia indisponível");
    return response.blob();
  }
  const { jsPDF } = await import("jspdf");
  const content: Record<string, string[]> = {
    "anexo-0": [
      "BI · Frente",
      "Identificador fictício DEMO-BI-0012",
      "Nascimento em 14/03/2001",
    ],
    "anexo-1": [
      "BI · Verso",
      "Emitido em Lichinga em 10/04/2024",
      "Validade simulada até 10/04/2029",
    ],
    "anexo-2": [
      "Percurso académico",
      "Técnico médio de informática · Instituto Horizonte, 2019 a 2021",
    ],
    "anexo-3": [
      "Curriculum vitae",
      "Técnico de informática · Centro Digital Horizonte, desde 2022",
      "Competências em fotografia, informática e comunicação.",
    ],
    "anexo-4": [
      "Ficha de inscrição",
      "Ingresso em 06/03/2023 · Lichinga",
      "Cartão de exemplo DEMO-0012",
    ],
  };
  const lines = content[path];
  if (!lines) throw Error("Anexo indisponível");
  const doc = new jsPDF();
  doc
    .setTextColor(150, 20, 35)
    .setFontSize(14)
    .text("DEMONSTRAÇÃO · SEM VALIDADE OFICIAL", 20, 25);
  doc
    .setTextColor(30)
    .setFontSize(12)
    .text(["Manuel António Matola · Personagem fictícia", ...lines], 20, 45, {
      lineHeightFactor: 1.8,
    });
  return doc.output("blob");
}
