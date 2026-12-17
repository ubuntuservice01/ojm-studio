# Revisão de segurança e aceitação do protótipo

## Evidência de validação
Commit cdc602c: GitHub Actions run 49908902969, instalação, TypeScript, compilação e 28 testes aprovados. A revisão visual e a nova execução de CI permanecem pendentes.

## Medidas nesta entrega
- Login real explicitamente desactivado, incluindo os campos de credenciais.
- Entrada na demonstração exige confirmação de que apenas exemplos fictícios serão utilizados.
- Mensagens de erro e navegação traduzidas para português de Moçambique.
- Meta robots noindex/nofollow (pedido a indexadores, não é controlo de acesso).
- Testes de regressão do acesso demonstrativo.

## Limites e critérios
O protótipo não é uma aplicação autenticada. Não recolher dados de pessoas, não carregar documentos privados, não ligar listas de contactos, não emitir cartões oficiais ou mensagens. Estado local temporário; nenhuma autorização efectiva nem auditoria de servidor. Não publicar como sistema operacional.

Antes de uma eventual implantação, é indispensável uma revisão independente de privacidade, segurança e finalidade, identificação do responsável pelos dados, regras de minimização/retenção e controlo de acesso, verificação de ambiente separado, avaliação de riscos, revisão de telemetria e ensaios de recuperação. Não foi configurada autenticação, RLS, persistência nem integração externa nesta entrega.

## Aceitação visual
Verificar ecrãs de 360, 768 e 1440 px, zoom 100% e 200%, teclado, foco, saída e reinício da demonstração, campos desactivados, menus, filtros, notificações fictícias e impressão. Validar que nenhum dado pessoal é solicitado e que o relatório exclui campos não seleccionados. Registar resultado real, sem marcar itens não executados.
