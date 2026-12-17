# Dossier técnico de entrega — SG-OJM
**17/12/2026 | Ubuntu Service, Limitada | Protótipo demonstrativo**

## Configuração e revisão
Repositório ubuntuservice01/ojm-studio, branch main. Referência técnica analisada: 2ff2dde8067f7590534f30667e6a185bf82201c0. Lovable: projecto 8a58fbba-c4b9-4579-b387-ef3544417581. GitHub é a fonte de código; alterações em main sincronizam com Lovable, conforme README e AGENTS.md. Não reescrever histórico, alterar migrações/ficheiros gerados nem guardar segredos. Não há integração Supabase identificada no código inspeccionado; configuração externa não verificada.

## Arquitectura
React 19, TanStack Start/Router, Vite, Tailwind, Shadcn/Radix, Recharts; TypeScript, Bun e Vitest. Estado temporário em React. Componentes em src/modules/demo e src/modules/login. src/server.ts aplica protecções HTTP através de src/lib/demo-response-protection.ts. Os modelos HTML e SpreadsheetML são construídos localmente em institutional-sample.ts com dados fixos de exemplo. O workflow .github/workflows/validate.yml valida tipos, testes, build, impressão e importação de folhas de cálculo. Não há base de dados operacional.
## Comandos
Após obter uma cópia autorizada do repositório: bun install --frozen-lockfile; bun run test; bun run --bun tsc --noEmit; bun run build; bun run dev. Para os testes adicionais, consultar scripts/check-print.ts (Chrome e Poppler), scripts/check-spreadsheet.ts (LibreOffice) e scripts/check-hosting.ts (URL HTTPS autorizado). Nenhum comando implica publicação.
## Evidências
Execução [49966551614](https://github.com/ubuntuservice01/ojm-studio/actions/runs/49966551614): 40 testes aprovados, 8 variantes de impressão PDF A4, 2 variantes de importação LibreOffice, TypeScript e compilação aprovados. A revisão f7d39bc foi validada na execução [49968038504](https://github.com/ubuntuservice01/ojm-studio/actions/runs/49968038504): 40/40 testes, 8/8 modelos A4, 2/2 importações, TypeScript e compilação aprovados. A leitura no Microsoft Excel instalado e a impressão física não foram testadas.
## Entrega e limites
O protótipo contém as três fases demonstrativas, não o sistema operacional completo do PRD. Não foi publicado; o acesso ao alojamento e a revisão visual integral continuam por confirmar. A consulta ao endereço de pré-visualização falhou por resolução DNS no ambiente de teste remoto; não constitui diagnóstico de indisponibilidade do Lovable. Repositório público na última verificação; rever visibilidade com proprietário, sem alteração automática. Não foram avaliados segredos históricos, configuração efectiva de CSP/HSTS, logs do alojamento, restauro de dados ou autorização institucional. Não utilizar dados reais.
## Documentos de referência
- [Manual de utilização](manual-utilizacao.md)
- [Ficha de aceitação](ficha-aceitacao.md)
- [Norma documental](norma-documental.md)
- [Validação de impressão](validacao-impressao.md)
- [Aceitação de segurança](aceitacao-seguranca.md)
