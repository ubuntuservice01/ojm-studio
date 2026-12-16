# SG-OJM — Protótipo v0.1

A aplicação mantém a arquitectura TanStack Start, React, TypeScript, Tailwind e shadcn/ui já instalada pelo Lovable. Não foram adicionadas dependências nesta etapa.

## Executar
`bun install --frozen-lockfile` e `bun run dev`; validação de compilação: `bun run build`.

## Organização
- `src/routes/index.tsx`: entrada do protótipo.
- `src/modules/demo/DemoStudio.tsx`: interface responsiva e navegação local.
- `src/modules/demo/demo-data.ts`: registos inteiramente sintéticos.
- Os restantes ficheiros de infra-estrutura e a árvore gerada de rotas são preservados.

## Limites
A demonstração é de leitura, sem autenticação, gravação, upload, comunicação externa, QR funcional, PWA/offline ou relatórios exportáveis. Os filtros e detalhes funcionam sobre dados estáticos. Não há integração com Supabase nem utilização de dados reais.

## Antes de produção
Separar ambientes; confirmar o responsável pelos dados e autorização de acesso; validar minimização, retenção, eliminação, controlo de acessos, políticas RLS, Storage privado, auditoria e restauro. Não guardar dados pessoais, filiação ou documentos de identificação em repositório público ou em armazenamento local desprotegido. A configuração de backend deve respeitar as regras AGENTS.md e passar por testes de acesso e segurança. Confirmar os requisitos em aberto do PRD antes de implementar integrações.
