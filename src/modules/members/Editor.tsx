import type { Unit } from "../live/data";
import { office } from "./office";
import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  allowed,
  blank,
  essential,
  fields,
  groups,
  incomplete,
  later,
  multiple,
  notes,
  pack,
  rows,
  sections,
  sides,
  steps,
  types,
  unpack,
  type Case,
  type FormDataPIM,
  type Profile,
  type Row,
} from "./model";
import { api, upload } from "./api";
import { Capture } from "./Capture";
import { Photo } from "./Photo";

export function Editor({
  start,
  profile,
  done,
  cancel,
}: {
  start: Case | null;
  profile: Profile;
  done: (m: Case) => void;
  cancel: () => void;
}) {
  const [m, setM] = useState(start),
    [step, setStep] = useState(0),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [type, setType] = useState(""),
    [side, setSide] = useState(""),
    [message, setMessage] = useState("");
  const {
    control,
    watch,
    getValues,
    setValue,
    reset,
    formState: { isDirty },
  } = useForm<FormDataPIM>({
    defaultValues: start
      ? unpack(start)
      : {
          ...blank(),
          values: { ...blank().values, district: profile.distrito },
        },
  });
  const [units, setUnits] = useState<Unit[]>([]);
  useEffect(() => {
    void office<{ orgaos: Unit[] }>("listar")
      .then((x) => setUnits(x.orgaos))
      .catch(() => setError("Estrutura indisponível."));
  }, []);
  useEffect(() => {
    const guard = (e: BeforeUnloadEvent) => {
      if (isDirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", guard);
    return () => window.removeEventListener("beforeunload", guard);
  }, [isDirty]);
  const f = watch();
  const draft = !m || m.draft;
  const tabs = steps
    .map((label, i) => ({ label, i }))
    .filter((t) =>
      groups[t.i]!.some(
        (i) => allowed(i, profile) && !(draft && later.includes(i)),
      ),
    );
  const pos = tabs.findIndex((t) => t.i === step);
  function go(i: number) {
    setStep(i);
    setError("");
    window.scrollTo(0, 0);
  }
  async function store(
    asDraft: boolean,
    exit: boolean,
    attachment?: { file: Blob; name: string; portrait: boolean },
  ) {
    setError("");
    setBusy(true);
    setMessage("");
    try {
      let current = m;
      const data = getValues();
      if (!asDraft && !essential.safeParse(data.values).success) {
        go(0);
        throw Error("Verifique o nome, a data de nascimento e o sexo.");
      }
      if (attachment) {
        if (!current) {
          current = await api<Case>("guardar", pack(data, null, profile, true));
          setM(current);
        }
        const path = await upload(current.id, attachment.file);
        if (attachment.portrait) data.photo = path;
        else
          data.files = [
            ...data.files.filter(
              (a) => side === "Página" || a.type !== type || a.side !== side,
            ),
            { type, side, path, name: attachment.name },
          ];
      }
      const payload = pack(data, current, profile, asDraft);
      const next = await api<Case>("guardar", payload).catch((e) => {
        if (e.message.startsWith("Homónimo") && confirm(e.message))
          return api<Case>("guardar", { ...payload, homonimo: "sim" });
        throw e;
      });
      setM(next);
      reset(unpack(next));
      setMessage("Guardado às " + new Date().toLocaleTimeString("pt-PT"));
      if (exit) done(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível guardar.");
      if (attachment) throw e;
    } finally {
      setBusy(false);
    }
  }
  function group(i: number) {
    const list = rows(f, i),
      repeat = multiple.includes(i);
    const key =
      i === 17
        ? "discipline"
        : i === 18
          ? "health"
          : repeat
            ? "rows.s" + i
            : "values";
    function change(next: Row[]) {
      if (i === 17) setValue("discipline", next, { shouldDirty: true });
      else setValue(`rows.s${i}`, next, { shouldDirty: true });
    }
    return (
      <section key={i} className="box">
        <h2>
          {i ? i + ". " : ""}
          {sections[i]![0]}
        </h2>
        {notes[i] && <p>{notes[i]}</p>}
        {list.map((_, index) => (
          <div className="grid gap-4 sm:grid-cols-2 my-4" key={index}>
            {fields(i).map(([k, label, t = "text"]) => {
              if (draft && k === "fees") return null;
              if (k === "cell")
                return (
                  <label key={k}>
                    Órgão de vínculo
                    <select
                      value={f.values["orgId"] ?? profile.orgao ?? ""}
                      onChange={(e) =>
                        setValue("values.orgId", e.target.value, {
                          shouldDirty: true,
                        })
                      }
                    >
                      {units
                        .filter((x) => x.ativo || x.id === f.values["orgId"])
                        .map((x) => (
                          <option key={x.id} value={x.id}>
                            {x.nivel} · {x.nome}
                          </option>
                        ))}
                    </select>
                  </label>
                );
              const required = ["name", "birth", "sex"].includes(k);
              const path = key + "." + (repeat ? index + "." : "") + k;
              return (
                <Controller
                  key={path}
                  control={control}
                  name={path as "values.name"}
                  render={({ field }) => {
                    const v = field.value ?? "";
                    return t.startsWith("+") ? (
                      <fieldset className="sm:col-span-2">
                        <legend>{label}</legend>
                        <div className="flex flex-wrap gap-3">
                          {t
                            .slice(1)
                            .split(",")
                            .map((opt) => {
                              const values = v.split(", ").filter(Boolean);
                              return (
                                <label className="flex gap-2" key={opt}>
                                  <input
                                    type="checkbox"
                                    checked={values.includes(opt)}
                                    onChange={(e) =>
                                      field.onChange(
                                        (e.target.checked
                                          ? [...values, opt]
                                          : values.filter((x) => x !== opt)
                                        ).join(", "),
                                      )
                                    }
                                  />
                                  {opt}
                                </label>
                              );
                            })}
                        </div>
                      </fieldset>
                    ) : (
                      <label>
                        {label}
                        {required ? " *" : ""}
                        {t.includes(",") ? (
                          <select {...field} value={v}>
                            <option value="">Seleccionar</option>
                            {t.split(",").map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            {...field}
                            value={v}
                            readOnly={k === "district"}
                            type={t}
                            aria-required={required}
                            step="any"
                          />
                        )}
                      </label>
                    );
                  }}
                />
              );
            })}
            {repeat && (
              <button
                type="button"
                onClick={() => change(list.filter((_, j) => j !== index))}
              >
                Remover linha {index + 1}
              </button>
            )}
          </div>
        ))}
        {repeat && (
          <button onClick={() => change([...list, {}])}>
            + Adicionar linha
          </button>
        )}
      </section>
    );
  }
  return (
    <div data-dirty={isDirty ? "yes" : "no"} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => {
            if (!isDirty || confirm("Sair sem guardar as alterações?"))
              cancel();
          }}
          disabled={busy}
        >
          ← Voltar
        </button>
        <strong>
          {m ? "Processo n.º " + m.numero : "Novo processo"} · {pos + 1} de{" "}
          {tabs.length}
        </strong>
        <button disabled={busy} onClick={() => void store(draft, false)}>
          {draft ? "Guardar rascunho" : "Guardar alterações"}
        </button>
      </div>
      <fieldset disabled={busy} className="space-y-4 min-w-0">
        <nav className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.i}
              className={step === t.i ? "primary" : ""}
              onClick={() => go(t.i)}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <p role="status">
          {busy ? "A guardar…" : isDirty ? "Alterações por guardar" : message}
        </p>
        {step === 0 && (
          <section className="box">
            <h2>Fotografia tipo passe</h2>
            <div className="flex flex-wrap items-center gap-4">
              {m && <Photo id={m.id} path={f.photo} />}
              <Capture
                photo
                accept={(file, name) =>
                  store(draft, false, { file, name, portrait: true })
                }
              />
            </div>
            <p>
              * Apenas nome, data de nascimento e sexo são obrigatórios. Ao
              anexar, os dados actuais são guardados.
            </p>
          </section>
        )}
        {groups[step]!.filter(
          (i) => allowed(i, profile) && !(draft && later.includes(i)),
        ).map(group)}
        {step === 6 && (
          <section className="box space-y-4">
            <h2>Digitalizar ou anexar</h2>
            <label>
              Tipo de documento
              <select
                value={type}
                onChange={(e) => {
                  setType(e.target.value);
                  setSide(sides(e.target.value)[0]!);
                }}
              >
                <option value="">Seleccionar</option>
                {types.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            {type && (
              <>
                <div className="flex gap-3">
                  {sides(type).map((s) => (
                    <button
                      key={s}
                      className={side === s ? "primary" : ""}
                      onClick={() => setSide(s)}
                    >
                      {s} ·{" "}
                      {
                        f.files.filter((a) => a.type === type && a.side === s)
                          .length
                      }
                    </button>
                  ))}
                </div>
                <p>
                  PDF, JPG ou PNG até 15 MB.{" "}
                  {side === "Página"
                    ? "Adicione as páginas por ordem."
                    : "Um novo ficheiro substitui esta face."}{" "}
                  Ao anexar, os dados actuais são guardados.
                </p>
                <Capture
                  key={type + side}
                  accept={(file, name) =>
                    store(draft, false, { file, name, portrait: false })
                  }
                />
              </>
            )}
            {f.files.map((a, j) => (
              <div
                key={a.path}
                className="flex flex-wrap justify-between gap-2"
              >
                {a.type} · {a.side} · {a.name}
                <button
                  onClick={() =>
                    setValue(
                      "files",
                      f.files.filter((_, k) => j !== k),
                      { shouldDirty: true },
                    )
                  }
                >
                  Retirar
                </button>
              </div>
            ))}
          </section>
        )}
        {incomplete(f.files).map((w) => (
          <p role="alert" key={w}>
            {w}
          </p>
        ))}
        {error && <p role="alert">{error}</p>}
        <div className="flex flex-wrap justify-between gap-2">
          <button disabled={!pos} onClick={() => go(tabs[pos - 1]!.i)}>
            Anterior
          </button>
          <button className="primary" onClick={() => void store(false, true)}>
            {draft ? "Registar membro" : "Guardar e concluir"}
          </button>
          {pos < tabs.length - 1 && (
            <button onClick={() => go(tabs[pos + 1]!.i)}>Seguinte →</button>
          )}
        </div>
      </fieldset>
    </div>
  );
}
