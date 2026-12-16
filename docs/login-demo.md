# Página inicial — SG-OJM

Interface baseada na referência visual fornecida pelo utilizador: painel de boas-vindas, paleta nacional, emblema OJM original carregado no GitHub, formulário de login e rodapé Ubuntu Service, Limitada. A área de boas-vindas é recortada da imagem original carregada em public/branding/Login SG-OJM Moçambique Juvenil.png; a área de formulário permanece em HTML e React, com elementos funcionais e acessíveis. Os restantes ficheiros originais foram preservados. Não existe um ficheiro separado contendo apenas o fundo.

Esta página é uma demonstração visual. O formulário principal não autentica, não envia nem persiste credenciais; o botão de desenvolvimento abre apenas o painel de dados sintéticos já existente. A caixa Lembrar-me é visual nesta etapa. Antes de produção, retirar o acesso de demonstração e implementar autenticação real e autorização no servidor, com regras RLS e testes. Nenhuma alteração de Supabase nesta etapa.

Validação: bun run build; bun run test; verificar desktop e telemóvel.
