# Validação técnica — Fase 1

O workflow Validação técnica SG-OJM executa a instalação pelo lockfile, verificação TypeScript, testes Vitest e compilação em GitHub Actions. Corre em alterações de código na branch main e pode ser iniciado manualmente em Actions. Não publica a aplicação, não acede ao Supabase e não utiliza segredos do projecto. Os runners estão sujeitos às quotas e políticas da conta GitHub.

## Critérios de aceitação

- Instalação de dependências sem alterar bun.lock.
- Verificação TypeScript sem erros.
- Todos os testes aprovados.
- Compilação bem-sucedida.
- Revisão visual manual no Lovable, incluindo menu móvel e recolhível, pesquisa, notificações, teclado, zoom, modelos de documentos e exportação de indicadores fictícios.
- Não inserir dados pessoais reais. O protótipo não implementa autenticação, permissões ou auditoria de servidor.

O workflow não substitui a revisão de segurança ou a validação visual. A fase 1 do PRD não está concluída para produção. Consultar Actions para confirmar resultados efectivamente executados.
