import { createFileRoute } from "@tanstack/react-router";
import { DemoStudio } from "@/modules/demo/DemoStudio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SG-OJM | Sistema de Gestão — Lichinga" },
      { name: "description", content: "Protótipo administrativo SG-OJM com dados fictícios." },
    ],
  }),
  component: DemoStudio,
});
