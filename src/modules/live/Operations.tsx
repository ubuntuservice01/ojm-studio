import { useEffect, useState } from "react";
import { db, saveBlob } from "../members/api";
import { type Profile } from "../members/model";
import {
  admin,
  writer,
  finance,
  list,
  link,
  csv,
  rpc,
  date,
  money,
  message,
  type Item,
  type Person,
  type Unit,
} from "./data";

const fields: Record<string, string[]> = {
  Inscrição: [
    "nascimento|Nascimento|date",
    "sexo|Sexo|Masculino,Feminino,Outro",
    "telefone|Telefone|tel",
  ],
  Processo: [
    "categoria|Categoria|Entrada,Saída,Pedido interno",
    "data|Data|date",
    "origem|Remetente ou destinatário",
  ],
  Transferência: ["destino|Célula de destino"],
  Actividade: ["data|Data|date", "local|Local", "responsavel|Responsável"],
  Presença: ["actividade|Actividade", "papel|Papel do membro"],
  Mérito: [
    "data|Data|date",
    "categoria|Distinção|Louvor,Certificado,Menção honrosa",
    "motivo|Fundamentação",
  ],
  Quota: [
    "mes|Primeiro mês|month",
    "meses|Meses pagos|1,3,12",
    "valor|Total recebido em MT|number",
    "metodo|Pagamento|Dinheiro,M-Pesa,e-Mola,Banco",
    "referencia|Referência do pagamento",
  ],
  Tarifa: ["valor|Quota mensal em MT|number"],
  Despesa: [
    "valor|Valor em MT|number",
    "motivo|Justificação",
    "destinatario|Beneficiário",
  ],
  Fecho: ["contado|Total líquido apurado hoje em MT|number"],
  Documento: [
    "categoria|Modelo|Declaração,Credencial,Convocatória,Acta,Ofício,Guia de transferência,Cartão de membro,Arquivo",
    "data|Data|date",
    "texto|Conteúdo|textarea",
  ],
  Comunicado: ["texto|Mensagem|textarea"],
};
const titles: Record<string, string> = {
  Inscrição: "Nome completo",
  Quota: "Recebimento",
  Transferência: "Motivo da transferência",
  Fecho: "Caixa ou turno",
  Documento: "Assunto",
  Tarifa: "Designação",
};
const financial = ["Quota", "Despesa", "Fecho", "Tarifa"];
export function Operations({
  types,
  p,
  people,
  units,
  refresh,
}: {
  types: string[];
  p: Profile;
  people: Person[];
  units: Unit[];
  refresh: () => void;
}) {
  const [tipo, tab] = useState(types[0]!),
    [items, set] = useState<Item[]>([]),
    [events, activities] = useState<Item[]>([]),
    [rate, tarifa] = useState(0),
    [busy, wait] = useState(false),
    [notice, say] = useState(""),
    [adding, add] = useState(false),
    [q, find] = useState(""),
    [de, from] = useState(""),
    [ate, to] = useState(""),
    [url, setUrl] = useState(""),
    [months, period] = useState(1);
  const needs = ["Quota", "Presença", "Mérito", "Transferência"].includes(tipo);
  const can =
    tipo === "Tarifa"
      ? admin(p)
      : financial.includes(tipo)
        ? finance(p)
        : writer(p);
  const visible = items.filter((i) =>
    [
      i.numero,
      i.titulo,
      i.estado,
      i.dados["categoria"],
      people.find((m) => m.id === i.membro)?.nome,
    ]
      .join(" ")
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  async function load() {
    set(await list(tipo, de, ate));
    if (tipo === "Presença") activities(await list("Actividade"));
    if (tipo === "Quota") tarifa((await list("Tarifa"))[0]?.valor ?? 0);
  }
  async function run(task: () => Promise<void>) {
    wait(true);
    say("");
    try {
      await task();
    } catch (e) {
      say(message(e));
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    set([]);
    add(false);
    find("");
    setUrl("");
    void run(load);
  }, [tipo]);
  async function submit(f: FormData) {
    const file = f.get("file");
    f.delete("file");
    const d = Object.fromEntries(f) as Record<string, string>;
    if (file instanceof File && file.size) {
      if (
        file.size > 15728640 ||
        !["image/png", "image/jpeg", "application/pdf"].includes(file.type)
      )
        throw Error("Seleccione PDF, JPG ou PNG até 15 MB.");
      const path =
        p.uid +
        "/" +
        crypto.randomUUID() +
        "." +
        (file.type.split("/")[1] ?? "pdf");
      const { error } = await db.storage
        .from("ojm-arquivo")
        .upload(path, file, { cacheControl: "0" });
      if (error) throw Error(error.message);
      d["ficheiro"] = path;
    }
    const event = events.find((i) => i.id === d["actividade"]);
    if (tipo === "Presença" && event) {
      d["titulo"] = event.titulo;
      d["local"] = event.dados["local"] ?? "";
      d["data"] = event.dados["data"] ?? "";
    }
    if (tipo === "Quota")
      d["titulo"] =
        "Quota · " +
        (people.find((m) => m.id === d["membro"])?.nome ?? "Membro");
    const record = await rpc<Item>("criar", { ...d, tipo });
    add(false);
    say("Registo n.º " + record.numero + " · " + record.estado);
    await load();
    refresh();
  }
  async function download(it: Item) {
    const path = await rpc<string>("anexo", { id: it.id });
    const { data, error } = await db.storage
      .from("ojm-arquivo")
      .createSignedUrl(path, 60);
    if (error) throw Error(error.message);
    const res = await fetch(data.signedUrl, { cache: "no-store" });
    if (!res.ok) throw Error("Anexo indisponível.");
    saveBlob(
      await res.blob(),
      "Documento-" + it.numero + "." + path.split(".").pop(),
    );
  }
  const table = [
    ["Número", "Data", "Tipo", "Descrição", "Estado", "Valor (MT)"],
    ...visible.map((i) => [
      i.numero,
      date(i.criado),
      i.tipo,
      i.titulo,
      i.estado,
      i.valor ?? "",
    ]),
  ];
  return (
    <fieldset disabled={busy} className="space-y-4 min-w-0">
      <nav className="flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t}
            className={t === tipo ? "primary" : ""}
            onClick={() => {
              if (!adding || confirm("Fechar o formulário?")) tab(t);
            }}
          >
            {t}
          </button>
        ))}
      </nav>
      <div className="flex flex-wrap gap-2">
        {can && (
          <button className="primary" onClick={() => add(!adding)}>
            {adding ? "Cancelar" : "+ " + tipo}
          </button>
        )}
        {tipo === "Inscrição" && can && (
          <button
            onClick={() =>
              void run(async () =>
                setUrl(link("inscricao", await rpc<string>("link"))),
              )
            }
          >
            Gerar link pessoal · 48 h
          </button>
        )}
        <button onClick={() => void run(() => csv(tipo, table))}>
          Exportar CSV
        </button>
        <button
          onClick={() =>
            void run(async () => {
              await rpc("exportar");
              await (await import("./print")).report(tipo, table);
            })
          }
        >
          Relatório PDF
        </button>
      </div>
      {url && (
        <label>
          Copie e entregue apenas ao candidato
          <input readOnly value={url} onFocus={(e) => e.target.select()} />
        </label>
      )}
      {busy && <p>A processar…</p>}
      {notice && <p role="status">{notice}</p>}
      {adding && (
        <form
          data-dirty="yes"
          className="box grid gap-3 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            void run(() => submit(f));
          }}
        >
          {!["Quota", "Presença"].includes(tipo) && (
            <label>
              {titles[tipo] ?? "Título"}
              <input name="titulo" required maxLength={220} />
            </label>
          )}
          {(needs || tipo === "Documento") && (
            <label>
              Membro
              <select name="membro" required={needs}>
                <option value="">Seleccionar</option>
                {people.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.nome} · N.º {x.numero} · {x.celula}
                  </option>
                ))}
              </select>
            </label>
          )}
          {fields[tipo]?.map((raw) => {
            const [k = "", title, t = "text"] = raw.split("|");
            return (
              <label key={k}>
                {title}
                {k === "destino" ? (
                  <select required name={k}>
                    <option value="">Seleccionar</option>
                    {units
                      .filter((u) => u.nivel === "Célula" && u.ativo)
                      .map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.nome}
                        </option>
                      ))}
                  </select>
                ) : k === "actividade" ? (
                  <select required name={k}>
                    <option value="">Seleccionar</option>
                    {events.map((i) => (
                      <option key={i.id} value={i.id}>
                        {i.titulo} · {i.dados["data"]}
                      </option>
                    ))}
                  </select>
                ) : t.includes(",") ? (
                  <select
                    required
                    name={k}
                    onChange={(e) => {
                      if (k === "meses") period(Number(e.target.value));
                    }}
                  >
                    {t.split(",").map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : t === "textarea" ? (
                  <textarea
                    required
                    name={k}
                    rows={5}
                    maxLength={10000}
                    className="w-full rounded-lg border p-3"
                  />
                ) : (
                  <input
                    key={k + months}
                    name={k}
                    required={!["referencia", "telefone"].includes(k)}
                    type={t}
                    step={t === "number" ? "0.01" : undefined}
                    min={k === "valor" ? 0.01 : undefined}
                    defaultValue={
                      k === "valor" && tipo === "Quota" && rate
                        ? rate * months
                        : ""
                    }
                  />
                )}
              </label>
            );
          })}
          {tipo === "Documento" && (
            <label>
              Anexo facultativo
              <input
                type="file"
                name="file"
                accept="application/pdf,image/jpeg,image/png"
              />
            </label>
          )}
          <div className="sm:col-span-2">
            <button className="primary">Guardar</button>
          </div>
        </form>
      )}
      <div className="box space-y-3">
        <form
          className="grid gap-2 sm:grid-cols-4"
          onSubmit={(e) => {
            e.preventDefault();
            void run(load);
          }}
        >
          <label>
            Pesquisar
            <input value={q} onChange={(e) => find(e.target.value)} />
          </label>
          <label>
            Registado desde
            <input
              type="date"
              value={de}
              onChange={(e) => from(e.target.value)}
            />
          </label>
          <label>
            Até
            <input
              type="date"
              value={ate}
              onChange={(e) => to(e.target.value)}
            />
          </label>
          <button className="self-end">Filtrar</button>
        </form>
        <p>
          {visible.length} registo(s){" "}
          {["Quota", "Despesa"].includes(tipo) &&
            " · Total confirmado " +
              money(
                visible
                  .filter(
                    (i) => i.estado === "Registado" || i.estado === "Aprovado",
                  )
                  .reduce((s, i) => s + Number(i.valor), 0),
              )}
        </p>
        {visible.map((i) => (
          <details key={i.id} className="border-t py-3">
            <summary>
              N.º {i.numero} · {i.titulo} · {i.estado}{" "}
              {i.valor !== null && money(i.valor)}
            </summary>
            <p>
              {date(i.criado)} · {people.find((m) => m.id === i.membro)?.nome}
            </p>
            {(fields[tipo] ?? []).map((raw) => {
              const [k = "", title] = raw.split("|");
              const v = i.dados[k];
              return v ? (
                <p className="whitespace-pre-wrap" key={k}>
                  {title} ·{" "}
                  {k === "destino"
                    ? units.find((u) => u.id === v)?.nome
                    : k === "actividade"
                      ? i.titulo
                      : v}
                </p>
              ) : null;
            })}
            {tipo === "Fecho" && (
              <p>Diferença · {money(Number(i.dados["diferenca"]))}</p>
            )}
            {i.dados["parecer"] && <p>Parecer · {i.dados["parecer"]}</p>}
            <div className="flex flex-wrap gap-2 mt-3">
              {i.estado === "Pendente" &&
                admin(p) &&
                ["aprovar", "recusar"].map((op) => (
                  <button
                    key={op}
                    onClick={() => {
                      const parecer = prompt(
                        "Parecer para " + op + " o pedido n.º " + i.numero,
                      );
                      if (parecer?.trim())
                        void run(async () => {
                          await rpc(op, { id: i.id, parecer });
                          await load();
                          refresh();
                        });
                    }}
                  >
                    {op === "aprovar" ? "Aprovar" : "Recusar"}
                  </button>
                ))}
              {i.dados["ficheiro"] && (
                <button onClick={() => void run(() => download(i))}>
                  Descarregar anexo
                </button>
              )}
              {["Quota", "Documento"].includes(tipo) && (
                <button
                  onClick={() =>
                    void run(async () => {
                      await rpc("exportar", { id: i.id });
                      await (
                        await import("./print")
                      ).printItem(
                        i,
                        people.find((m) => m.id === i.membro),
                      );
                    })
                  }
                >
                  {tipo === "Quota" ? "Recibo PDF" : "Documento PDF"}
                </button>
              )}
            </div>
          </details>
        ))}
      </div>
    </fieldset>
  );
}
