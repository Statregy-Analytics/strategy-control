# Redes dos criptoativos — integração da atualização de07/12/2026

[Evidências sanitizadas](evidence/qa-2026-12-07-crypto-api/results.json) · [Schema efetivamente consultado](evidence/qa-2026-12-07-crypto-api/schema.json) · [CT06.1 já recuperado](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2627-347).

## Integrado no front

- [x] Catálogo paginado com501 criptoativos e lista `networks`, ordenando pela alocação conhecida, conforme o Figma; `position` serve de desempate e quando não há percentual. `allocation` é fração:0,53055051 vira53,1%, nunca0,5%. Máximo3, principal automática, filtro5% nas secundárias informadas.
- [x] Percentual nulo não vira0 nem é inventado. Os26 ativos sem alocação principal informada mostram Principal sem percentual; a alocação é opcional no novo contrato HTTP, portanto isso não é tratado como bug.
- [x] Seleção usa o mesmo assetId e envia `{assetId,networkId}` em `assetNetworks` no POST e no PUT do rascunho. Não depende mais de existir outro registro de ativo para cada rede.
- [x] `selectedNetwork` prevalece sobre a rede principal na consulta, tabela e retomada do rascunho. Salvar outros dados não reverte a rede. Escolher novamente a mesma moeda no rascunho atualiza uma única linha, sem duplicar o ativo.
- [x] Lápis já existente dos criptoativos no modo de edição usa o mesmo modal/controles, com moeda/tipo bloqueados e rede editável. Salvar só habilita quando a rede muda. O PATCH envia só `networkId`, pelo interceptor de autenticação/idempotência existente. Não altera catálogo compartilhado.
- [x] Tickers conservam$,&,alfabetos não latinos e diacríticos; removida a normalização que apagava acentos do ticker. Nome e moeda continuam nos campos existentes.

## Testes

- [x] Navegador local + API de homologação: rascunho fictício preexistente CTR-B33C95A2 recebeu USDT/Ethereum pela UI. Confirmação Salvar Rascunho Mesmo Assim respeitada; recarga e segundo salvamento mantiveram Ethereum.
- [x] API: PATCH trocou para BNB Smart Chain; GET confirmou `selectedNetwork`; CSV trouxe BNB na coluna Bolsa/Rede. DELETE do vínculo e POST com `assetNetworks` selecionando Ethereum também passaram.
- [x] Final: vínculo de teste removido, universo vazio restaurado e campos originais do rascunho iguais aos anteriores. Nenhuma nova conta/contrato criado, nenhum catálogo alterado e nenhuma operação financeira executada.
- [x] Interface do lápis em cenário local controlado: rede atual, campos bloqueados, salvar inalterado desabilitado, troca/salvamento, tabela, reabertura e cancelamento. Não declarar que esse percurso foi executado num contrato finalizado real; o transporte PATCH foi comprovado separadamente por API no rascunho fictício.
- [x] Auditoria completa de leitura dos501 ativos: no máximo3 redes e nenhuma secundária com percentual conhecido menor que5%. Consultados132 registros de rede. A consulta de bolsa retorna43.045 ativos atuais, incluindo os registros preexistentes; não confundir com a quantidade importada declarada pelo backend.
- [x] Exemplos reais M&M/INR e PE&OLES/MXN conferidos em consulta. Caracteres$,alfabetos diversos e preservação do ticker cobertos por testes de modelo. Não houve criação de ativo na API para esse teste.
- [ ] Breakpoint móvel, comparação integral das planilhas e novo contrato finalizado não fazem parte desta rodada.

## O que ainda depende de dados/decisão do backend e do QA

**BTC, WBTC e BTCB:** a API devolve três ativos separados. O BTC tem somente a rede Bitcoin; não há relação de versão/grupo que permita mostrar WBTC e BTCB como alternativas dentro dele, conforme a nota do CT06.1. É preciso devolver a associação e identificar o assetId/tag correto de cada alternativa. O front não transforma todos os tokens de nome parecido em Bitcoin nem inventa alocação. WBTC e BTCB continuam disponíveis como ativos separados com suas redes reais.

**Ordem/principal divergente nos dados:** AIOZ, KII e M trazem `position:1` com alocação menor que a rede seguinte. AIOZ: AIOZ44,929918% antes de Ethereum46,577018%; KII: KiiChain9,551625% antes de BNB89,166143%; M: MemeCore49,958676% antes de BNB50,041324%. O front aplica a maior alocação primeiro e a envia explicitamente em `assetNetworks`, conforme o Figma. O backend precisa alinhar sua ordenação/rede principal para que a seleção automática de outros consumidores não divirja. Não foram alteradas essas porcentagens nem o catálogo. Teste real adicional: POST de AIOZ sem `assetNetworks` escolheu AIOZ Network44,9% no servidor, embora Ethereum46,6% seja maior; vínculo removido e universo vazio restaurado. O seletor local já mostrou Ethereum46,6% como Principal, seguido de AIOZ44,9% e BNB8,5%, conforme o Figma.

**Planilha consolidada:** o compartilhamento do OneDrive abriu sem login; a pasta Criptomoedas - Blockchain lista30 arquivos por rede, incluindo Outras redes.xlsx e coinmarketcap-top-500.xlsx. Não foi encontrada ali a pasta A verificar/Cripto_todas_as_redes.xlsx citada. A confirmação de que os percentuais/ordem publicados refletem a fonte aprovada depende desse arquivo e da avaliação Éric/Jaquiel. Isso não bloqueia consumir `position`/`allocation` da API vigente. Não foi feita auditoria financeira ou conferência de todas as linhas de bolsa.

As pendências genéricas anteriores de `networks`, `assetNetworks`, persistência da seleção e PATCH foram resolvidas e testadas; não reenviar essa lista antiga como falta de API. CSV foi validado diretamente na API, sem criar um botão de exportação que não consta do desenho.

## Publicação e panorama

Publicado no Admin: commit `06bf13e`, release `qa-20261207-crypto-06bf13e`, em https://admin.strategyanalytics.com.br/.508 testes, lint, build e auditoria passaram na fonte limpa, sem incorporar alterações locais externas. Diff dos arquivos desta entrega sem erros; CSV de evidência normalizado para LF.

SHA256 HTML local, remoto e público idêntico: `9da38d68f628d6b9d3f0613c62a501ca8f8517f260909e5daea4540c5ba9c4a0`. Revisão publicada de leitura passou: sessão existente, catálogo real e AIOZ com Ethereum46,6% marcado Principal, AIOZ44,9% e BNB8,5%; modal cancelado sem criar/salvar contrato. Não foi repetida gravação na interface publicada; a persistência foi comprovada na UI local contra a mesma API de homologação e por POST/PATCH/GET/CSV.

Conferência de restauração comparou o detalhe completo antes/depois: somente version1→3 e updatedAtUtc mudaram, como esperado pelos dois salvamentos do rascunho; todos os dados de negócio permaneceram iguais. Nenhum novo frame foi acrescentado: **293 estados,292 prontos no front,1 revalidação de designer,0 ajustes identificados;100% com implementação existente e99,7% prontos**. A pendência histórica do designer1:54617 e as13 superfícies sem frame vinculado permanecem separadas. Não representa homologação global do sistema.
