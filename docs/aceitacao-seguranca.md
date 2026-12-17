# Aceitação de segurança e privacidade — protótipo SG-OJM

## Evidência
- Commit a55c594, execução 49965961753: 36 testes, 8 modelos PDF A4 e 2 importações de folhas de cálculo aprovados.
- Revisão do commit 0d444400b427a633a3287114dd42c48e775c043b: Execução 49966551614: success.
- Visibilidade do repositório confirmada como pública. Na árvore actual não foram encontrados caminhos .env, .dev.vars, .pem, .p12 ou .key. Esta verificação de nomes não é uma análise de conteúdo nem do histórico; não comprova ausência de segredos.
- Não foram encontrados caminhos de integração Supabase ou migrações na árvore actual. A identidade, configuração e permissões de qualquer backend externo não foram verificadas.

## Verificação no alojamento
Com o endereço HTTPS autorizado da demonstração, executar:
`bun scripts/check-hosting.ts https://<alojamento-autorizado>/`
O script faz uma única consulta GET, sem credenciais, sem seguir redireccionamentos e sem imprimir conteúdo de resposta. Verifica os cabeçalhos definidos pela aplicação. HSTS e CSP são apenas reportados, não certificados. Não foi executado contra alojamento real nesta entrega.

## Critérios de aceitação da demonstração
- Validar visualmente o Lovable, incluindo zoom, telemóvel, teclado e impressão.
- Confirmar que a demonstração não recebe credenciais reais nem dados pessoais.
- Confirmar os cabeçalhos efectivos, a política de enquadramento e os destinos e retenção dos logs.
- Rever a visibilidade do GitHub com o proprietário e verificar se alterações afectariam a sincronização Lovable. Não alterar visibilidade sem aprovação específica.
- Manter separados os dados fictícios de quaisquer dados reais; não reutilizar o protótipo como registo operacional.
- Testar recuperação do código a partir de uma revisão Git conhecida. Não confundir isto com cópia de segurança de dados.
- Registar responsável pela avaliação, data, evidências e decisão.

## Decisão
Protótipo técnico; não autorizado para produção. Uma revisão independente de privacidade e segurança continua necessária. Não foram implementados autenticação real, autorização de servidor, auditoria permanente ou base de dados operacional; não houve alterações ao Supabase nem à visibilidade do GitHub.
