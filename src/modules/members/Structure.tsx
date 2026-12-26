import { useEffect, useState } from "react";
import { office } from "./office";
import "./members.css";

const levels = [
  "Nacional",
  "Provincial",
  "Distrital",
  "Zona",
  "Localidade",
  "Círculo",
  "Célula",
];
type Unit = {
  contacto?: string;
  codigo?: string;
  inicio?: string;
  fim?: string;
  ativo?: boolean;
  id: string;
  superior: string | null;
  nome: string;
  secretario: string | null;
  nivel: string;
  versao: number;
};
type Data = { raiz: string; editar: boolean; orgaos: Unit[] };
export function Structure() {
  const [data, setData] = useState<Data>(),
    [edit, setEdit] = useState<Unit | null>(null),
    [q, setQ] = useState(""),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState("");
  async function run(op = "listar", dados: object = {}) {
    setBusy(true);
    setNotice("");
    try {
      if (op !== "listar") await office(op, dados);
      setData(await office<Data>("listar"));
      setEdit(null);
      if (op !== "listar")
        setNotice(
          op === "remover" ? "Órgão removido." : "Alterações guardadas.",
        );
    } catch (e) {
      setNotice(
        e instanceof Error
          ? e.message
          : "Não foi possível consultar a estrutura.",
      );
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void run();
  }, []);
  const all = data?.orgaos ?? [];
  const root = all.find((x) => x.id === data?.raiz);
  const filtered = all.filter((x) =>
    [x.nome, x.nivel, x.secretario]
      .join(" ")
      .toLowerCase()
      .includes(q.toLowerCase().trim()),
  );
  return (
    <section className="pim space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <h1 className="font-bold text-2xl">Estrutura e secretários</h1>
        <button disabled={busy || !!edit} onClick={() => void run()}>
          Actualizar
        </button>
      </div>
      {notice && <p role="status">{notice}</p>}
      {root && (
        <div className="box space-y-2">
          <p>
            Visto dos documentos · {root.nivel} · {root.nome}
          </p>
          <h2>{root.secretario || "Secretário por indicar"}</h2>
          <p>
            O nome aparece por baixo da linha de assinatura nos próximos
            documentos. Sem nome, o espaço fica em branco.
          </p>
          {data?.editar && (
            <button
              disabled={busy || !!edit}
              className="primary"
              onClick={() => setEdit(root)}
            >
              Editar secretário
            </button>
          )}
        </div>
      )}
      {edit && (
        <form
          key={edit.id || edit.superior}
          className="box space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            void run(edit.id ? "editar" : "criar", {
              ...edit,
              ...Object.fromEntries(f),
              ativo: f.has("ativo"),
              nome: String(f.get("nome")).trim(),
              secretario: String(f.get("secretario")).trim(),
            });
          }}
        >
          <h2>
            {edit.id ? "Editar" : "Criar"} · {edit.nivel}
          </h2>
          <p>{all.find((u) => u.id === edit.superior)?.nome}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label>
              Nome do órgão
              <input
                required
                name="nome"
                maxLength={80}
                defaultValue={edit.nome}
                readOnly={edit.id === data?.raiz}
              />
            </label>
            <label>
              Nome completo do secretário
              <input
                autoFocus
                name="secretario"
                maxLength={80}
                defaultValue={edit.secretario ?? ""}
              />
            </label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label>
              Código
              <input name="codigo" defaultValue={edit.codigo ?? ""} />
            </label>
            <label>
              Contacto
              <input name="contacto" defaultValue={edit.contacto ?? ""} />
            </label>
            <label>
              Início do mandato
              <input
                type="date"
                name="inicio"
                defaultValue={edit.inicio ?? ""}
              />
            </label>
            <label>
              Fim do mandato
              <input type="date" name="fim" defaultValue={edit.fim ?? ""} />
            </label>
            <label>
              <input
                name="ativo"
                type="checkbox"
                defaultChecked={edit.ativo !== false}
              />{" "}
              Órgão activo
            </label>
          </div>
          <div className="flex gap-2">
            <button className="primary" disabled={busy}>
              Guardar
            </button>
            <button type="button" disabled={busy} onClick={() => setEdit(null)}>
              Cancelar
            </button>
          </div>
        </form>
      )}
      {data && (
        <>
          <input
            type="search"
            placeholder="Pesquisar órgão ou secretário"
            aria-label="Pesquisar órgão ou secretário"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {filtered.map((x) => {
            const child = levels[levels.indexOf(x.nivel) + 1];
            return (
              <div
                key={x.id}
                className="box flex flex-wrap gap-3 items-center justify-between"
              >
                <div>
                  <p>
                    {x.nivel} ·{" "}
                    {all.find((u) => u.id === x.superior)?.nome ??
                      "Órgão emissor"}
                  </p>
                  <h2>{x.nome}</h2>
                  {x.secretario || "Sem secretário"}
                  <p>
                    {x.codigo} {x.contacto} {x.inicio} {x.fim}{" "}
                    {x.ativo === false ? "Inactivo" : ""}
                  </p>
                </div>
                {data.editar && (
                  <fieldset
                    disabled={busy || !!edit}
                    className="flex flex-wrap gap-2"
                  >
                    {child && (
                      <button
                        onClick={() =>
                          setEdit({
                            id: "",
                            superior: x.id,
                            nome: "",
                            nivel: child,
                            versao: 0,
                            secretario: null,
                          })
                        }
                      >
                        + {child}
                      </button>
                    )}
                    <button onClick={() => setEdit(x)}>Editar</button>
                    {x.id !== data.raiz && (
                      <button
                        onClick={() => {
                          if (confirm("Remover " + x.nome + " da estrutura?"))
                            void run("remover", x);
                        }}
                      >
                        Remover
                      </button>
                    )}
                  </fieldset>
                )}
              </div>
            );
          })}
          {!filtered.length && <p>Nenhum órgão encontrado.</p>}
        </>
      )}
    </section>
  );
}
