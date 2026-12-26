import { useEffect, useState } from "react";
import { UserRound } from "lucide-react";
import { getFile } from "./api";
export function Photo({ id, path }: { id: string; path?: string | undefined }) {
  const [url, set] = useState("");
  useEffect(() => {
    let active = true,
      src = "";
    set("");
    if (path)
      void getFile(id, path, true)
        .then((b) => {
          if (active) {
            src = URL.createObjectURL(b);
            set(src);
          }
        })
        .catch(() => {});
    return () => {
      active = false;
      if (src) URL.revokeObjectURL(src);
    };
  }, [id, path]);
  return url ? (
    <img className="w-16 rounded-md" alt="Foto de membro" src={url} />
  ) : (
    <UserRound size={44} className="text-slate-400" />
  );
}
