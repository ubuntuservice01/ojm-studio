# SG-OJM — roteiro de execução e validação (Fase 1)

Referência: PRD v0.1, Dezembro de 2026, secções 3, 4, 5, 6, 8 e 9. Alterações acordadas posteriormente: Ubuntu Service, Limitada; hierarquia Província → Distrito → Zona → Localidade → Círculo → Célula; português de Moçambique; estilo Shadcn; módulo demonstrativo Bom Jovem.

## Estado do protótipo

- Interface de login, selecção fictícia de província/distrito, navegação hierárquica e tabela de registos sintéticos: presentes no código.
- Pesquisa, filtros, paginação, gráficos e demonstração independente de mérito: presentes no código, ainda sujeitos a validação.
- Não existe autenticação real, persistência, autorização no servidor, armazenamento de documentos nem ambiente de produção validado.
- Nenhum registo real deve ser introduzido nesta demonstração.

## Ordem de trabalho

1. Validar a compilação, os testes e a navegação existente.
2. Consolidar a interface, as mensagens de erro, a acessibilidade e a terminologia pt-MZ.
3. Rever o desenho de autenticação, responsabilidades e protecção de dados antes de qualquer ligação a informação real. Eliminar o acesso de demonstração numa eventual produção; a autorização não pode depender apenas da interface.
4. Validar os protótipos de formulários e cartões com exemplos fictícios, minimização de dados e sem recolha de documentos reais.
5. Validar relatórios agregados, privacidade e desempenho.
6. Prosseguir para as fases 2 e 3 do PRD após validação formal da fase 1.

## Verificação técnica

- `bun install --frozen-lockfile`
- `bun run test`
- `bun run build`
- `bun run dev`
- Verificar no navegador: teclado, zoom 100% e 200%, ecrãs de telemóvel e computador; ausência de erros de consola; saída e reposição do estado da demonstração.
- Verificar que nenhuma credencial ou documento real é enviado, que os exemplos não persistem e que os relatórios não contêm dados pessoais.
- Não marcar uma funcionalidade como validada sem resultado efectivo de testes.

## Terminologia

Registo, situação, habilitações literárias, competências, utilizador, palavra-passe, guardar, eliminar, equipa, formação, ficheiro, acções, actividades. Preservar os identificadores internos do código quando necessário.

## Critérios de passagem

Compilação e testes aprovados, revisão visual, responsável pelos dados identificado, avaliação de privacidade, permissões verificadas e separação efectiva entre demonstração e produção. Não utilizar o protótipo como sistema real de identificação ou acompanhamento de pessoas.
