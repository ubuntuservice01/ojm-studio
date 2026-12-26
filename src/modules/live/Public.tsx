import { useEffect, useState } from "react";
import { db } from "../members/api";
import { date } from "./data";
import "../members/members.css";
export default function Public({
  verify,
  code,
}: {
  verify: boolean;
  code: string;
}) {
  const [status, set] = useState(""),
    [busy, wait] = useState(false);
  useEffect(() => {
    if (verify)
      void db
        .rpc("ojm_verificar", { codigo: code })
        .then(({ data, error }) =>
          set(
            error || !data
              ? "Não foi possível validar esta referência."
              : data.tipo +
                  " n.º " +
                  data.numero +
                  " · " +
                  date(data.data) +
                  " · " +
                  data.estado +
                  ". Confira estes dados com o original.",
          ),
        );
  }, [verify, code]);
  return (
    <main className="pim bg-slate-50 min-h-screen p-5">
      <section className="box max-w-xl mx-auto space-y-4">
        <img src="/branding/OJM_Emblem.svg.webp" className="h-16" alt="OJM" />
        <h2>
          {verify ? "Verificação de referência" : "Pré-inscrição de membro"}
        </h2>
        {!verify && status !== "Pedido recebido para análise." && (
          <form
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              wait(true);
              const { error } = await db.rpc("ojm_inscrever", {
                codigo: code,
                formulario: Object.fromEntries(new FormData(e.currentTarget)),
              });
              set(
                error
                  ? "Não foi possível enviar. Verifique os dados e a validade do link."
                  : "Pedido recebido para análise.",
              );
              wait(false);
            }}
          >
            <label>
              Nome completo
              <input name="nome" required maxLength={150} />
            </label>
            <label>
              Data de nascimento
              <input name="nascimento" required type="date" />
            </label>
            <label>
              Sexo
              <select name="sexo" required>
                <option value="">Seleccionar</option>
                <option>Masculino</option>
                <option>Feminino</option>
                <option>Outro</option>
              </select>
            </label>
            <label>
              Telefone
              <input type="tel" name="telefone" maxLength={25} />
            </label>
            <label>
              <input
                type="checkbox"
                name="consentimento"
                value="sim"
                required
              />{" "}
              Autorizo a OJM a tratar estes dados para analisar a minha
              inscrição e, em caso de aprovação, gerir o meu processo.
            </label>
            <button className="primary" disabled={busy}>
              Enviar pedido
            </button>
          </form>
        )}
        <p role="status">
          {status ||
            (verify ? "A consultar…" : "Link pessoal de utilização única.")}
        </p>
        <a href="/">Voltar ao SG-OJM</a>
      </section>
    </main>
  );
}
