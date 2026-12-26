import { useState, useRef } from "react";
import Webcam from "react-webcam";
import {
  ReactCrop,
  centerCrop,
  makeAspectCrop,
  type PercentCrop,
} from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { Camera, Upload, RotateCw } from "lucide-react";

// Estimate the paper bounds against the median background sampled at the edges.
export function margins(
  data: Uint8ClampedArray,
  w: number,
  h: number,
): PercentCrop {
  const l = (x: number, y: number) => {
    const i = 4 * (y * w + x);
    return (data[i]! + data[i + 1]! + data[i + 2]!) / 3;
  };
  const edge = Array.from({ length: w }, (_, x) => l(x, 0))
    .concat(Array.from({ length: w }, (_, x) => l(x, h - 1)))
    .sort((a, b) => a - b);
  const base = edge[w]!;
  const xs = Array(w).fill(0),
    ys = Array(h).fill(0);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (Math.abs(l(x, y) - base) > 42) {
        xs[x]++;
        ys[y]++;
      }
  const bounds = (a: number[], n: number) =>
    a.flatMap((v, i) => (v > n * 0.22 ? [i] : []));
  const xx = bounds(xs, h),
    yy = bounds(ys, w);
  const x = Math.max(0, (100 * xx[0]!) / w - 1),
    y = Math.max(0, (100 * yy[0]!) / h - 1);
  const width = Math.min(100 - x, (100 * (xx.at(-1)! + 1)) / w - x + 1),
    height = Math.min(100 - y, (100 * (yy.at(-1)! + 1)) / h - y + 1);
  return width > 26 && height > 26
    ? { unit: "%", x, y, width, height }
    : { unit: "%", x: 0, y: 0, width: 100, height: 100 };
}
export function Capture({
  photo = false,
  accept,
}: {
  photo?: boolean;
  accept: (b: Blob, name: string) => Promise<void>;
}) {
  const cam = useRef<Webcam>(null);
  const [live, setLive] = useState(false),
    [url, setUrl] = useState(""),
    [name, setName] = useState("digitalizacao"),
    [crop, setCrop] = useState<PercentCrop>(),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const [front, setFront] = useState(photo);
  async function run(task: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await task();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Falha de captura.");
    } finally {
      setBusy(false);
    }
  }
  async function prepare(src: string, rotate = false) {
    const im = new Image();
    im.src = src;
    await im.decode();
    const c = document.createElement("canvas"),
      scale = Math.min(1, 2400 / Math.max(im.width, im.height));
    const w = Math.round(im.width * scale),
      h = Math.round(im.height * scale);
    c.width = rotate ? h : w;
    c.height = rotate ? w : h;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    if (rotate) {
      ctx.translate(h, 0);
      ctx.rotate(Math.PI / 2);
    }
    ctx.drawImage(im, 0, 0, w, h);
    if (photo)
      setCrop(
        centerCrop(
          makeAspectCrop({ unit: "%", width: 88 }, 35 / 45, c.width, c.height),
          c.width,
          c.height,
        ),
      );
    else {
      const small = document.createElement("canvas");
      small.width = 240;
      small.height = Math.max(1, Math.round((c.height * 240) / c.width));
      const g = small.getContext("2d")!;
      g.drawImage(c, 0, 0, 240, small.height);
      setCrop(
        margins(
          g.getImageData(0, 0, 240, small.height).data,
          240,
          small.height,
        ),
      );
    }
    setUrl(c.toDataURL("image/jpeg", 0.96));
    setLive(false);
  }
  async function confirm() {
    if (!crop || crop.width < 1 || crop.height < 1)
      throw Error("Seleccione uma área.");
    const im = new Image();
    im.src = url;
    await im.decode();
    const c = document.createElement("canvas"),
      w = (crop.width * im.width) / 100,
      h = (crop.height * im.height) / 100;
    c.width = photo ? 525 : w;
    c.height = photo ? 675 : h;
    c.getContext("2d")!.drawImage(
      im,
      (crop.x * im.width) / 100,
      (crop.y * im.height) / 100,
      w,
      h,
      0,
      0,
      c.width,
      c.height,
    );
    const b = await new Promise<Blob | null>((resolve) =>
      c.toBlob(resolve, "image/jpeg", 0.93),
    );
    if (!b) throw Error("Imagem inválida.");
    await accept(b, name.replace(/\.[^.]+$/, "") + ".jpg");
    setUrl("");
  }
  return (
    <fieldset disabled={busy} className="space-y-2">
      {live && (
        <Webcam
          ref={cam}
          audio={false}
          screenshotFormat="image/jpeg"
          forceScreenshotSourceSize
          videoConstraints={{
            facingMode: front ? "user" : "environment",
            width: { ideal: 1920 },
          }}
          onUserMediaError={() => {
            setError(
              "Câmara indisponível. Verifique a permissão ou carregue um ficheiro.",
            );
            setLive(false);
          }}
          className="max-h-80"
        />
      )}
      {url && (
        <>
          <p>
            {photo
              ? "Ajuste a fotografia ao formato passe (35 × 45 mm)."
              : "Confirme as margens detectadas. Arraste os cantos para ajustar."}
          </p>
          <ReactCrop
            crop={crop!}
            {...(photo ? { aspect: 35 / 45 } : {})}
            onChange={(_, p) => setCrop(p)}
          >
            <img
              src={url}
              style={{ maxHeight: "48vh" }}
              alt="Pré-visualização"
            />
          </ReactCrop>
        </>
      )}
      <div className="flex flex-wrap gap-2">
        {!live && !url && (
          <label className="pim-file">
            <Upload size={16} />
            Carregar
            <input
              className="sr-only"
              type="file"
              accept={
                "image/jpeg,image/png" + (photo ? "" : ",application/pdf")
              }
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                void run(async () => {
                  if (file.size > 15728640) throw Error("Máximo de 15 MB.");
                  if (!photo && file.type === "application/pdf") {
                    if (!(await file.slice(0, 5).text()).startsWith("%PDF-"))
                      throw Error("PDF inválido.");
                    return accept(file, file.name);
                  }
                  if (!["image/png", "image/jpeg"].includes(file.type))
                    throw Error("Formato inválido.");
                  setName(file.name);
                  const src = URL.createObjectURL(file);
                  try {
                    await prepare(src);
                  } finally {
                    URL.revokeObjectURL(src);
                  }
                });
              }}
            />
          </label>
        )}
        {!live && (
          <button
            type="button"
            onClick={() => {
              setUrl("");
              setName("digitalizacao");
              setLive(true);
            }}
          >
            <Camera size={16} />
            {url ? "Repetir" : photo ? "Tirar foto" : "Digitalizar"}
          </button>
        )}
        {live && (
          <>
            <button type="button" onClick={() => setFront(!front)}>
              Mudar câmara
            </button>
            <button
              type="button"
              onClick={() => {
                const s = cam.current?.getScreenshot();
                if (s) void run(() => prepare(s));
              }}
            >
              Capturar
            </button>
          </>
        )}
        {url && (
          <>
            <button
              type="button"
              onClick={() => void run(() => prepare(url, true))}
            >
              <RotateCw size={16} /> Rodar
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => void run(confirm)}
            >
              Usar imagem
            </button>
          </>
        )}
        {(url || live) && (
          <button
            type="button"
            onClick={() => {
              setLive(false);
              setUrl("");
            }}
          >
            Cancelar
          </button>
        )}
      </div>
      {busy && <p>A processar…</p>}
      {error && <p role="alert">{error}</p>}
    </fieldset>
  );
}
