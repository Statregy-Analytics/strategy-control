# Bitcoin e versões — encerramento dos dois pontos da API —07/12/2026

[Evidências](evidence/qa-2026-12-07-btc-alternatives/results.json) · [Reteste HTTP](evidence/qa-2026-12-07-btc-alternatives/http-results.json) · [CT06.1](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2627-347).

## Front integrado e testes

- [x] Usa somente `alternatives`/`alternativeOf` explícitos. BTC mostra rede nativa marcada Principal, BTCB/BNB Smart Chain e WBTC/Ethereum. Não associa ativos por nome ou ticker parecido nem inventa alocação ausente.
- [x] As versões são agrupadas no seletor do Bitcoin, mantendo cada ID próprio. Selecionar Ethereum muda Tag/Moeda para os valores reais de WBTC; BNB aponta para BTCB. Payload usa o assetId da versão e seu networkId, nunca BTC com uma rede que pertence a WBTC.
- [x] Edição de rede pelo lápis continua restrita às redes do próprio ativo: o PATCH não troca a identidade de BTC para WBTC/BTCB. Para trocar a versão, usam-se as ações existentes de remover/adicionar; nenhuma ação ou campo foi criado.
- [x] Navegador local contra API real: Bitcoin/Ethereum mostrou WBTC, incluiu no rascunho fictício preexistente, salvou após confirmação e manteve WBTC/Ethereum ao recarregar. Remoção/salvamento pela UI restaurou o universo vazio.
- [x] API: BTCB e WBTC incluídos com IDs próprios, `selectedNetwork` correta e `alternativeOf` apontando BTC; CSV conferiu ticker e rede. BTC nativo no contrato também retornou as duas `alternatives`.
- [x] Catálogo corrigido: AIOZ retorna Ethereum primeiro, KII/M retornam BNB primeiro, por maior alocação. Primeira inclusão sem `assetNetworks` comprovou as três escolhas.
- [x] Escolha anterior continua preservada: no rascunho antigo, reincluir AIOZ sem rede manteve a seleção histórica. Isso confirma o aviso do Jaquiel e não reproduz a antiga falha de ordenação. A primeira inclusão foi testada separadamente em um novo rascunho fictício isolado `QA BTC alternatives 07-12 - FICTICIO`, sem clientes/capital/finalização. Depois dos testes, os dois rascunhos ficaram com universo vazio. Nenhuma conta foi criada ou carteira alterada.
- [x] Testes de modelo/componente cobrem IDs próprios, vínculos explícitos, seleção/tag/moeda, não inferir versões ausentes, manter versão isolada quando não há pai disponível e impedir troca de identidade pelo PATCH de rede.

**As duas pendências de API da mensagem anterior estão resolvidas neste reteste.** Não reenviar a solicitação de associação BTC/WBTC/BTCB nem a correção de principal de AIOZ/KII/M como bloqueios atuais. A regra `asset.network_allocation_order_invalid` não foi exercitada gravando o catálogo compartilhado: esta UI consulta/vincula criptoativos existentes, não cadastra/edita suas alocações.

## Limites e publicação

Não houve contrato finalizado/operação financeira. A origem das planilhas e os breakpoints móveis não foram reauditados. O desenho CT06.1 e seus controles existentes foram mantidos; sem novo frame independente ou superfície sem referência.

Publicação em preparação; a revisão final registra commit/hash no fechamento. Inventário permanece **293 estados,292 prontos no front,1 revalidação de designer,0 ajustes identificados;100% implementação existente e99,7% prontos**. A revalidação do designer1:54617 continua separada. Não é homologação global do sistema.
