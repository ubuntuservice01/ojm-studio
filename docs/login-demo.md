# Página inicial — SG-OJM

Interface baseada na referência visual fornecida pelo utilizador: painel de boas-vindas, paleta nacional, emblema OJM original carregado no GitHub, formulário de login e rodapé Ubuntu Service, Limitada. A área de boas-vindas é recortada da imagem original carregada em public/branding/Login SG-OJM Moçambique Juvenil.png; a área de formulário permanece em HTML e React, com elementos funcionais e acessíveis. Os restantes ficheiros originais foram preservados. Não existe um ficheiro separado contendo apenas o fundo.

O formulário principal verifica e-mail e palavra-passe de uma conta existente no Supabase Auth do projecto OJM. A verificação é temporária: os tokens não são persistidos e a sessão de verificação é revogada. O painel continua a usar exclusivamente dados fictícios. Após 50 segundos de inactividade, o desbloqueio de uma conta verificada exige nova verificação da mesma conta no Supabase; no modo de desenvolvimento exige apenas a palavra-passe fictícia. A caixa Lembrar-me permanece desactivada. Não há registo público, persistência de sessões, acesso a dados protegidos ou autorização de produção nesta etapa. Antes de produção, implementar sessões no servidor, autorização e regras RLS com testes. Nenhuma alteração ao esquema Supabase.

Validação: bun run build; bun run test; verificar desktop e telemóvel.
