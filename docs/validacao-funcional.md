# Validação funcional do protótipo

## Evidência
Execução 49960146819 (commit 78669a4): 30 testes aprovados, compilação bem-sucedida; TypeScript falhou por uma opção inválida de getByRole no teste do login. Corrigida nesta entrega, sem mudar a lógica de autenticação.

## Regressões automatizadas
Acrescentados testes de navegação de módulos, Escape no menu móvel, expansão dos grupos, pesquisa com Ctrl+K e Enter, e leitura das notificações fictícias. Testes em jsdom, não substituem um navegador real.

## Verificação manual no Lovable
- Entrada apenas com confirmação de demonstração; credenciais desactivadas.
- Menu: ecrãs de 360, 768 e 1440 px; recolher, expandir, navegar, fechar em telemóvel.
- Pesquisa: Ctrl+K, filtro, setas, Enter, Esc; ausência de resultados.
- Notificações: contador, marcar uma e todas como lidas, filtro por ler.
- Documentos: impressão, logótipo, margens, rodapé e exclusão de colunas.
- Zoom 100% e 200%, teclado, contraste e erros de consola.
- Confirmar que os exemplos não persistem após sair e que não são pedidos dados pessoais reais.

Não foi efectuada uma revisão visual do Lovable nem alterado o backend. Não utilizar o protótipo para produção. A nova execução automática é necessária para confirmar a correcção e os testes acrescentados.
