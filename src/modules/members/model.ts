import { z } from "zod";
export type Row = Record<string, string> & {
  name?: string;
  birth?: string;
  sex?: string;
  cell?: string;
  card?: string;
};
export type Attachment = {
  path: string;
  type: string;
  side: string;
  name: string;
};
export type FormDataPIM = {
  values: Row;
  rows: Record<string, Row[]>;
  health?: Row;
  discipline?: Row[];
  photo?: string;
  files: Attachment[];
};
export type Profile = {
  secretario?: string | null;
  provincia?: string;
  uid?: string;
  nome_emissor?: string | null;
  nivel_emissao?: "Distrital" | "Provincial" | "Nacional";
  orgao?: string; perfil: "administrador" | "secretário" | "consulta" | "financeiro" | "superadministrador";
  distrito: string;
  saude: boolean;
  disciplina: boolean;
};
export type Case = { arquivado?: boolean; unidade?: string;
  distrito: string;
  id: string;
  numero: number;
  draft: boolean;
  versao: number;
  dados: Omit<FormDataPIM, "health" | "discipline"> & {
    name?: string;
    birth?: string;
    cell?: string;
    card?: string;
  };
  health?: Row;
  discipline?: Row[];
  events: { actor: string; evento: string; instante: string }[];
};
export type Hit = Pick<Case, "id" | "numero" | "draft"> &
  Row & { photo?: string;status?:string;position?:string;fees?:string };
export const blank = (): FormDataPIM => ({
  values: { opening: new Date().toISOString().slice(0, 10), status: "Activo" },
  rows: {},
  files: [],
});
export const essential = z.object({
  name: z.string().trim().min(1),
  birth: z.iso.date().refine((d) => d <= new Date().toISOString().slice(0, 10)),
  sex: z.enum(["Masculino", "Feminino", "Outro"]),
});
export const steps = [
  "Identificação",
  "Organização",
  "Percurso",
  "Participação",
  "Desenvolvimento",
  "Acesso restrito",
  "Documentos",
  "Conclusão",
];
export const sections = [
  [
    "Ficha do membro",
    "province:Província|district:Distrito / Cidade|unit:Comité / Célula|opening:Data de abertura:date|card:Cartão de membro n.º|joined:Data de ingresso:date|status:Situação:Activo,Inactivo,Transferido",
  ],
  [
    "Dados pessoais",
    "name:Nome completo|birth:Data de nascimento:date|sex:Sexo:Masculino,Feminino,Outro|origin:Naturalidade (distrito e província)|nation:Nacionalidade|civil:Estado civil|father:Nome do pai|mother:Nome da mãe|identity:Tipo de documento|identityNo:N.º do documento|home:Residência (bairro, quarteirão, casa)|phone:Telefone:tel|mail:E-mail:email|emergency:Contacto de emergência",
  ],
  [
    "Dados na organização",
    "cell:Célula|zone:Círculo / Zona|committee:Comité (cidade ou distrito)|position:Função actual|party:Cartão de membro do Partido (se tiver)|fees:Estado das quotas",
  ],
  [
    "Percurso académico",
    "course:Nível / Curso|school:Instituição|start:Início|end:Conclusão|certificate:Certificado",
  ],
  [
    "Percurso profissional",
    "job:Cargo / Actividade|company:Instituição|start:Início|end:Fim|place:Local",
  ],
  [
    "Historial na organização",
    "job:Função exercida|body:Órgão / Nível|start:Início|end:Fim|notes:Observações",
  ],
  [
    "Formações, competências e línguas",
    "skill:Formação / Competência / Língua|level:Entidade ou nível|year:Ano",
  ],
  [
    "Proposta e aprovação",
    "proposer:Proposto por|opinion:Parecer da célula|approved:Data de aprovação:date|secretary:Nome do secretário|signature:Assinatura do secretário",
  ],
  [
    "Controlo de quotas",
    "year:Ano|months:Meses pagos|amount:Valor (MT):number|receipt:N.º do recibo|receiver:Recebido por",
  ],
  [
    "Movimentos do membro",
    "date:Data:date|kind:Movimento:Transferência,Suspensão,Reingresso,Desvinculação|reason:Motivo|by:Decidido por",
  ],
  [
    "Participação em actividades",
    "date:Data:date|activity:Actividade|place:Local|role:Papel do membro",
  ],
  [
    "Situação actual",
    "work:Ocupação|location:Local de trabalho ou escola|support:Áreas de colaboração",
  ],
  [
    "Documento de identificação",
    "issuedAt:Local de emissão|issued:Data de emissão:date|expiry:Validade:date",
  ],
  [
    "Habilidades e interesses",
    "skills:Habilidades:+Informática,Desporto,Cultura,Comunicação,Liderança|other:Outras",
  ],
  ["Disponibilidade", "days:Dias disponíveis|hours:Horários disponíveis"],
  [
    "Meios de contacto preferidos",
    "channels:Meios:+Chamada,SMS,WhatsApp|second:Segundo número:tel",
  ],
  [
    "Metas e desenvolvimento do membro",
    "goal:Função ou área onde quer crescer|training:Formações de que precisa|mentor:Responsável pelo acompanhamento|review:Data da próxima revisão:date",
  ],
  [
    "Disciplina e reconhecimento",
    "date:Data:date|kind:Tipo:Louvor,Advertência,Sanção|reason:Motivo|body:Órgão que decidiu",
  ],
  [
    "Saúde em emergências · voluntário",
    "blood:Grupo sanguíneo|care:Cuidados a ter em actividades no terreno",
  ],
  [
    "Termo de entrega do cartão",
    "received:Declaro que recebi o cartão de membro n.º|receivedOn:Data de recepção:date|signed:Assinatura do membro",
  ],
  [
    "Verificação do processo",
    "checkedBy:Documentos conferidos por|checkedOn:Data da verificação:date|missing:O que ainda falta",
  ],
  [
    "Histórico de actualizações",
    "date:Data:date|change:O que foi alterado|author:Quem alterou",
  ],
  ["Distinções e observações", "notes:Distinções e observações"],
  [
    "Documentos anexos",
    "attached:Lista de conferência:+Fotografias tipo passe,Cópia do documento de identificação,Certificados académicos,Curriculum vitae,Ficha de inscrição",
  ],
  [
    "Confidencialidade",
    "access:Quem pode consultar|storage:Onde fica guardado",
  ],
  [
    "Declaração e assinaturas",
    "member:Assinatura do membro|memberDate:Data do membro:date|agent:Responsável pelo registo|agentDate:Data do responsável:date",
  ],
];
export const groups = [
  [1, 0, 12, 15],
  [2, 7, 19],
  [3, 4, 5, 6],
  [8, 9, 10],
  [11, 13, 14, 16],
  [17, 18],
  [23],
  [20, 21, 22, 24, 25],
];
export const later = [8, 9, 17, 20];
export const multiple = [3, 4, 5, 6, 8, 9, 10, 17, 21];
export const notes: Record<number, string> = {
  18: "Preencher apenas se o membro quiser.",
  24: "Este processo é confidencial. Só pode ser consultado por responsáveis autorizados pela organização.",
  25: "Declaro que as informações acima são verdadeiras e autorizo o seu registo e uso pela organização para fins de gestão de membros.",
};
export function allowed(i: number, p: Profile) {
  return i === 17 ? p.disciplina : i === 18 ? p.saude : true;
}
export function fields(i: number) {
  return sections[i]![1]!.split("|").map(
    (s) => s.split(":") as [string, string, string?],
  );
}
export function rows(f: FormDataPIM, i: number): Row[] {
  return i === 18
    ? [f.health ?? {}]
    : i === 17
      ? (f.discipline ?? [])
      : multiple.includes(i)
        ? (f.rows["s" + i] ?? [])
        : [f.values];
}
export function unpack(m: Case): FormDataPIM {
  return {
    ...blank(),
    ...m.dados,
    health: m.health ?? {},
    discipline: m.discipline ?? [],
  };
}
export function pack(
  f: FormDataPIM,
  m: Case | null,
  p: Profile,
  draft: boolean,
) {
  const { values, rows, files, photo, health, discipline } = f;
  return {
    id: m?.id,
    versao: m?.versao ?? 0,
    draft,
    dados: {
      values,
      rows,
      files,
      photo,
      name: values.name,
      birth: values.birth,
      cell: values.cell,
      card: values.card,
    },
    ...(p.saude ? { health: health ?? {} } : {}),
    ...(p.disciplina ? { discipline: discipline ?? [] } : {}),
  };
}
export const types = [
  "BI",
  "Passaporte",
  "Cartão de eleitor",
  "Cartão de membro",
  "Certificado",
  "Curriculum vitae",
  "Outro",
];
export function sides(type: string) {
  return [types[0]!, types[2]!, types[3]!].includes(type)
    ? ["Frente", "Verso"]
    : type === types[1]
      ? ["Página de identificação"]
      : ["Página"];
}
export function incomplete(files: Attachment[]) {
  return types.flatMap((t) =>
    files.some((a) => a.type === t)
      ? sides(t)
          .filter((s) => !files.some((a) => a.type === t && a.side === s))
          .map((s) => t + " · falta " + s)
      : [],
  );
}

