# País do celular e redes de criptoativos — 06/12/2026

Referências recuperadas: [celular fechado/lista aberta](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=479-26581) e [CT06.1](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2627-347). A consulta do frame geral 4:25513 falhou no Figma; o campo foi comparado com a referência detalhada obtida, preservando o restante da etapa aprovada.

## Front e testes locais

- [x] Etapa1: botão de país com bandeira/código/seta, Brasil inicial, busca por nome/código, opção selecionada e estado sem resultados.
- [x] Número nacional separado; payload HTTP existente recebe um único código internacional. País escolhido preservado ao voltar, inclusive Canadá/Estados Unidos que compartilham +1. phoneCountry é estado interno e não entra no HTTP.
- [x] Seletor neutro reutilizado pelo Perfil sem mudar o fluxo de SMS. Nenhuma conta criada, código solicitado ou aceite registrado neste lote.
- [x] CT06.1: Criptoativo habilitado, seleção dependente de moeda/rede, primeira rede automática, tag e moeda somente leitura. Seleção vinculada pelo ID exato do registro na rede; não cria nem altera catálogo compartilhado.
- [x] Modelos controlados: ordenar alocação, principal sempre, mínimo5% para demais, máximo3; WBTC/BTCB preservam tags/IDs próprios. Trocar moeda reinicia a rede. Rede aparece na coluna existente de bolsa.
- [x] Navegador local: país Brasil/Argentina, busca nome/+55, marca selecionada, sem resultados; CT06.1 USDT/Bitcoin, principal e três opções, WBTC Ethereum, vínculo local e rede na tabela; catálogo vazio, erro/repetição/cancelamento.
- [x] Testes automatizados: payload internacional sem campo extra, retomada/limpeza/país compartilhado, ordenação/limiar/limite/IDs, carregamento/erro/retry, falha mantém seleção, trava duplicidade e descarta resposta após desmontar.
- [ ] Cadastro real, SMS/e-mail e persistência HTTP de novo vínculo cripto: não executados neste lote, conforme orientação de não criar conta e testar localmente. Não houve escrita de contrato.
- [ ] Breakpoint móvel no navegador: a configuração de viewport não alterou a largura efetiva no IAB; somente a largura local efetivamente observada foi validada. CSS flexível permanece no componente, sem afirmar teste móvel concluído.

## Pendência real do backend — item156

Swagger e consultas autenticadas somente leitura ainda mostram um network por TradableAssetResponse e catálogo global de redes sem alocação. Massa atual: Bitcoin/BTC e Ether/ETH, cada um com sua rede; sem USDT, grupos de versões WBTC/BTCB, percentuais ou prioridade por moeda.

Para concluir a integração das três redes do CT06.1: importar as listas; devolver grupos de criptoativo com suas versões por rede, ID de ativo correspondente, tag/moeda, alocação e ordem/principal. A rota atual já aceita vincular um assetId que carrega sua network; confirmar como a API nova agrupará os registros sem perder essa identidade. O front não deduz nomes equivalentes nem inventa percentuais. Na API legada, oferece apenas a rede conhecida, sem selo Principal/% inventado.

Nenhuma nova pendência de designer para estes dois campos. A antiga divergência do frame1:54617 permanece separada. O modal CT06.1 é estado independente novo no inventário; o seletor do celular é componente da etapa1 já contada, não duas telas novas. Nenhuma superfície sem referência foi acrescentada.

## Publicação e qualidade

Testes locais iniciais:520 Admin/618 Cliente aprovados; lint/build de ambos aprovados. Auditoria do Admin identificou dependências intlify antigas; vue-i18n atualizado dentro da versão11 e auditoria mantida ativa/passou. Build final do Admin será produzido a partir de snapshot limpo para excluir alterações locais externas. Evidências e hashes de publicação abaixo serão preenchidos após ativação.
