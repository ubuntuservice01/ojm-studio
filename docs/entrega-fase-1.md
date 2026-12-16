# Fase 1 — entrega de protótipo

Implementado na demonstração: ecrã de login, configuração fictícia do âmbito distrital, navegação, pesquisa e filtros, modelos fixos de formulário em cinco etapas e cartão ilustrativo, ficha institucional fictícia, centro de exportação de indicadores agregados com selecção de colunas e orientação, autor fictício e data/hora CAT, histórico local de operações de demonstração. Os modelos não recolhem nem exportam dados pessoais reais. Os modelos de cartão não são credenciais e não incluem QR de identificação.

Padrão documental: APA 7 adaptada, cabeçalho e cores institucionais, impressão/PDF via navegador e Excel XML (sem imagem incorporada). CSV do painel e certificado de mérito existente não foram convertidos para este padrão.

Não concluído: autenticação e autorização real, persistência, armazenamento de ficheiros, importação Excel de dados pessoais, emissão de cartão com QR, auditoria de servidor, testes de compilação e validação no Lovable. O histórico local não é imutável nem auditável, não abrange todas as acções e desaparece ao sair. Não utilizar em produção. A Fase 1 original do PRD não está encerrada para produção.

Verificação: executar bun install --frozen-lockfile, bun run test, bun run build e validar os fluxos no navegador. Testes adicionados para projecção de colunas, data/hora e modelos. Não declarar aprovação sem execução efectiva.
