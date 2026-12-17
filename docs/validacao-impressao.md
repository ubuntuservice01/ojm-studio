# Validação de impressão — protótipo

Aprovado em revisão pelo utilizador, sem autorização para emitir documentos oficiais. Evidência anterior: commit 5d31e87, execução 49965271761, 36/36 testes, TypeScript e compilação aprovados.

O teste scripts/check-print.ts usa os seis modelos existentes, os emblemas já no repositório e Chrome headless. Verifica oito variantes (incluindo orientação horizontal e uma coluna seleccionada), tamanho A4, uma página por modelo fixo, presença de dois emblemas, aviso de demonstração, nome do autor fictício, título da assinatura e rodapé. Confirma também que um valor de coluna ocultada não reaparece no PDF. Os ficheiros de teste são temporários e eliminados; não há exportações reais, publicação ou acesso ao backend.

A nova execução do CI deve confirmar os resultados. A inspecção visual de alinhamento, bordas, espaço para assinatura, cores, qualidade dos emblemas, impressão física e compatibilidade Excel continua manual. Os testes não validam documentos arbitrariamente longos, numeração geral de páginas nem segurança de produção.