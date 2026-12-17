# Validação de impressão — protótipo

Aprovado em revisão pelo utilizador, sem autorização para emitir documentos oficiais. Evidência anterior: commit 5d31e87, execução 49965271761, 36/36 testes, TypeScript e compilação aprovados.

O teste scripts/check-print.ts usa os seis modelos existentes, os emblemas já no repositório e Chrome headless. Verifica oito variantes (incluindo orientação horizontal e uma coluna seleccionada), tamanho A4, uma página por modelo fixo, presença de dois emblemas, aviso de demonstração, nome do autor fictício, título da assinatura e rodapé. Confirma também que um valor de coluna ocultada não reaparece no PDF. Os ficheiros de teste são temporários e eliminados; não há exportações reais, publicação ou acesso ao backend.

A nova execução do CI deve confirmar os resultados. A inspecção visual de alinhamento, bordas, espaço para assinatura, cores, qualidade dos emblemas, impressão física e compatibilidade Excel continua manual. Os testes não validam documentos arbitrariamente longos, numeração geral de páginas nem segurança de produção.

## Revisão de 17/12/2026
Execução 49965647277: TypeScript, compilação e 36 testes aprovados; 7 de 8 variantes de impressão aprovadas. O relatório horizontal ocupou duas páginas. Nesta revisão, os espaçamentos horizontais de impressão foram reduzidos, conservando A4, margens de 25,4 mm, emblemas, grelha e espaço de 25 mm para assinatura. A correcção precisa de confirmação na nova execução.

Acrescentado scripts/check-spreadsheet.ts: abertura de duas variantes SpreadsheetML no LibreOffice Calc, conversão para XLSX em pasta temporária e verificação de conteúdo reaberto, autor, assinatura, valores e exclusão de colunas. Isto não valida o Microsoft Excel instalado nem disponibiliza XLSX ao utilizador; o formato da aplicação continua XML, sem emblemas. Não verifica fidelidade visual de estilos. Impressão física deve ser verificada numa impressora A4 e o Excel real no computador de destino. Nenhum desses ensaios físicos foi realizado remotamente.