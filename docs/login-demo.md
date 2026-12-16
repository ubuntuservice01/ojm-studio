# Página inicial — SG-OJM

Interface baseada na referência visual fornecida pelo utilizador: painel de boas-vindas, paleta nacional, emblema OJM vectorizado a partir da imagem fornecida, formulário de login e rodapé Ubuntu Service, Limitada. A ilustração foi recriada em SVG, sem incorporar o screenshot como interface.

Esta página é uma demonstração visual. O formulário principal não autentica, não envia nem persiste credenciais; o botão de desenvolvimento abre apenas o painel de dados sintéticos já existente. A caixa Lembrar-me é visual nesta etapa. Antes de produção, retirar o acesso de demonstração e implementar autenticação real e autorização no servidor, com regras RLS e testes. Nenhuma alteração de Supabase nesta etapa.

Validação: bun run build; bun run test; verificar desktop e telemóvel.
