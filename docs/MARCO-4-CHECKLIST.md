# Marco 4 — integração do motor de variação indexada

Atualizado em 29/12/2026. Este documento integra o índice do checklist único. O inventário visual anterior não mede a conclusão da integração do Marco 4.


## Histórico completo, exportação e calendário — 29/12/2026

[Resultados e evidências](evidence/marco-4-2026-12-29-history/results.json) · [CSV da tabela](evidence/marco-4-2026-12-29-history/history-table.csv) · [CSV do gráfico](evidence/marco-4-2026-12-29-history/history-chart.csv).

- [x] LG09: botão Exportar CSV integrado à visualização confirmada. Tabela exporta os mesmos8 grupos/58 indicadores e períodos; gráfico exporta os pontos OHLC da granularidade selecionada. Não foi criado endpoint nem campo/ação extra.
- [x] Índices com4 casas, chance efetiva fornecida em percentual, contagens inteiras, horário Brasília e valores ausentes explícitos. Chaves distinguem segmentos de ciclos no mesmo período.
- [x] CSV com BOM/escape; proteção contra fórmulas; vazio/carregando/erro não permitem baixar dados falsos ou antigos.
- [x] Navegador local contra homologação: seis períodos; tabela Dia/Semana/Mês; gráfico nas cinco granularidades; download real dos dois CSVs; gráfico Hora→Tabela Dia; retorno à ficha e estado vazio com exportação desabilitada. Reteste do período Ciclo encontrou início/fim iguais num ciclo com uma atualização; consulta corrigida para `cycleId`, tanto no LG09 quanto na tabela da ficha. Atualização100,0412 reapareceu nas duas tabelas e CSV ficou habilitado. Não ampliar o fim do período nem consultar Tudo como fallback.
- [x] API:30 combinações período×granularidade do gráfico responderam200. Isso não certifica todas as camadas e comparações LG05.
- [ ] EC17 OnHold integrado: ciclo temporário em motor pausado tinha início00:58UTC; às01:05UTC ainda estava Scheduled, índice inicial nulo. UI preservou o valor real. Backend precisa confirmar o processamento automático do calendário em homologação. A documentação informa worker desligado por padrão; **não foi confirmado se essa é a configuração real do ambiente**. Não foi inventado status nem apontado bug HTTP. Massa temporária removida; intervalo15 restaurado, motor pausado/não selecionável, nenhum contrato/carteira alterado.
- [ ] PDF geral, métricas históricas ausentes, Dias+Períodos/camadas/eventos/comparação LG05 e limites anteriores de criação/desconexão permanecem explícitos. Não classificar toda exportação pendente como problema de API.

Qualidade final:580 testes no worktree e561 na fonte isolada, lint/build/diff-check dos arquivos próprios e auditoria passaram. Auditoria preservada, zero altos/críticos e cinco moderados. Publicado `6d921a5`, release `m4-20261229-6d921a5`, hash público `220b77a355304a1a09c038d6f19c4273df5b82ade84819846acb356255327ddc`. Downloads da tabela/gráfico conferidos no domínio; após o hotfix, Ciclo aparece nas duas tabelas, CSV do ciclo foi baixado e vazio/retorno foram retestados. O400 de intervalo idêntico era consulta incorreta do front e foi corrigido; não deve ser enviado como pendência de API. Inventário visual307/305/2/0, implementação existente100%, prontos99,3%; nenhum estado foi marcado aprovado sem comprovação.

## Criação operacional e retomada — 29/12/2026

[Resultados e limites](evidence/marco-4-2026-12-29-creation/results.json). Esta rodada substitui a pendência genérica de criação operacional registrada em 28/12; os limites abaixo continuam reais.

- [x] Catálogo com código automático, nome/descrição reais, limites120/1000 e idempotência existente.
- [x] Configuração antes da ativação; primeiro ciclo opcional; criação Active/Paused; Em Análise salva Draft sem ativação indevida.
- [x] Retomada do Draft sem formulário vazio, com configuração da API. Ciclo futuro já salvo retorna alvo/datas/momentos e não é duplicado ao ativar.
- [x] Retentativa de etapa parcial mantém o mesmo identificador; trava de duplo envio e resposta após sair testadas.
- [x] Intervalo operacional integrado nas opções existentes; janelas completas/dia e resumo Em Análise com dados reais.
- [x] UI local + API de homologação: rascunho, reabertura, motor ativo sem ciclo, motor pausado com primeiro ciclo e ativação de Draft com ciclo existente. Nenhum contrato/carteira alterado; três motores fictícios pausados e não selecionáveis após o teste.
- [x] 575 testes do worktree, lint, build e diff-check dos arquivos próprios passaram. Fonte isolada:556 testes, lint, build e auditoria passaram; zero alertas altos/críticos, cinco moderados, política preservada.

**Publicado e conferido:** `660ad0b`, release `m4-20261229-660ad0b`, index público `6fdc02d3338dda0a6bece100d3b0f0b11f3ba28f458325d5645f4153b86c2e51`. Teste publicado de validação obrigatória, formulário/intervalo, leitura do motor/ciclo de teste e legibilidade dos ícones sem cortes. Criação/ativação com gravações foi exercitada na UI local contra homologação; não foi criada outra massa pelo bundle publicado.

**API/designer, sem soluções inventadas:** catálogo não aceita moeda, tipo, ícone ou cor. Esses campos permanecem no desenho, indisponíveis na integração; não são serializados na descrição nem apresentados como gravados. Associação de contratos existentes a um motor novo não é suportada por engine-connection, que exige vínculo PendingConnection já definido. O índice inicial do Draft só grava na ativação; a notificação informa isso. Salvar Rascunho exige configuração válida, pois não há persistência dos parâmetros incompletos. Primeira Execução com horário livre, faixas de amortecimento e entradas de encerramento/desconexão seguem os limites de correspondência documentados. A criação operacional está testada; a totalidade dos metadados do desenho não foi declarada entregue.

**Pendências mantidas:** OnHold integrado no navegador, matriz completa de gráficos/LG09, entradas visuais de encerramento/desconexão e reparo da projeção legada após encerramento. Telas aprovadas do Cliente preservadas. Inventário visual permanece307 estados,305 prontos,2 em revalidação e0 ajustes classificados; isso não mede conclusão HTTP do Marco4.

## Atualização operacional — 28/12/2026

[Evidências e limites desta rodada](evidence/marco-4-2026-12-28/results.json). Documentação conferida no [repositório atual do backend](https://github.com/jaquiel/strategy-analytics/blob/docs/architecture/indexed-variation-engine.md), branch `docs`, além do OpenAPI publicado. O projeto PHP antigo não foi usado como contrato.

| Fluxo | Resultado desta rodada | Limite real |
|---|---|---|
| Ciclos: adicionar, editar e excluir futuro | Integrado aos endpoints existentes; adicionar/editar e confirmação/cancelamento testados no navegador local contra homologação; exclusão efetiva testada pela API | OnHold está implementado, mas ainda aguarda massa integrada e conferência no navegador |
| Início/pausa programados e imediatos | Testados na UI, inclusive cancelar programação e retomar sem reenviar índice inicial | Horários são Primeira/Última atualização do dia em Brasília; pausa na última vale na meia-noite seguinte |
| Motor sem ciclo e primeiro ciclo opcional | Cabeçalho/card e alternância visual implementados; ativação sem ciclo testada pela API | Criação completa pela UI continua pendente: catálogo exige código/nome, enquanto moeda/tipo e outros campos desenhados não têm correspondência definida. Não foi criado formulário alternativo |
| Edição de configuração e alvo/fechamento | PUTs separados, erros independentes e recuperação após gravação parcial; releitura real confirmou alvo 1→2, fechamento 10→12/01 e probabilidade 50→55 | Estimativas mostram somente valores deriváveis; nenhuma simulação probabilística ou saldo foi fabricado |
| Histórico/exportação de ciclo encerrado | CSV baixado pela UI, horário Brasília e índice com quatro casas; encerramento manual mostra 100,0412, sem apresentar o alvo 102 como aplicado | PDF de ciclo permanece desabilitado. Exportações gerais LG09 não foram concluídas nesta rodada |
| Vínculos e desconexão | Seleção do vínculo Connected prioritária; valor congelado usa snapshot autoritativo | Move/Disconnect com contratos e ação de desconectar contrato têm API, mas precisam de entrada/desenho confirmado antes de acrescentar ações |
| Projeção legada após encerramento | Reteste confirmou snapshot 999,24, mas posição do contrato/participante segue NotAvailable | Correção/recálculo do dado legado pelo backend. Motor novo sem vínculos encerrou corretamente com currentCycle=null; não generalizar o problema antigo |

**Qualidade:** 566 testes passaram no worktree, lint e build passaram. Testes de serviço/modelo cobrem erro, resposta tardia, formulário preservado, fuso, intervalos sem divisão exata do dia, precisão de oito casas no envio e quatro na apresentação. Fonte isolada: 547 testes, lint, build e auditoria passaram. Dependências atualizadas sem desativar a auditoria (zero alertas altos/críticos; cinco moderados). Mudanças externas do worktree foram preservadas e excluídas do artefato publicado.

**Publicação:** commit `8bda824`, release `m4-20261228-8bda824`, hash do index público `b89ca51d5db01b5c2213eb529e1ccb5d028c842bbee85361176d507786fe8c95`. Leitura autenticada, download de CSV e ajustes finais de precisão/amortecimento/card conferidos no domínio Admin. Sem novos campos ou ações fora das referências recuperadas.

**Sem validação global:** execução manual isolada preparou a massa; não comprova worker automático. Não foram repetidos todos os períodos/granularidades, OnHold, movimentos de contratos/carteiras ou o portal nesta rodada. Telas aprovadas da Área do Cliente foram preservadas.

**Inventário visual:** 14 estados independentes novos recuperados do Figma foram adicionados à base, sem contar molduras ou regras como telas. O percentual visual não mede conclusão da integração M4. Os registros históricos abaixo descrevem rodadas anteriores; esta seção substitui os seus limites onde há resultado novo.

## Escopo e decisão visual

Reutilizar as telas de Lógicas, contratos, carteiras e Área do Cliente já aprovadas. Não transformar o formato dos endpoints em novas telas. Decisão expressa do usuário: **manter somente as ações desenhadas**; “Executar agora” com motivo e monitor de fila/reprocessamento ficam para o designer. A execução pela API usada na preparação da massa não criou uma ação no produto.

## Checklist da integração

| Área | Situação | Próximo passo / limite |
|---|---|---|
| Leitura do estado operacional e configuração na ficha do motor | Implementada; testada localmente com API de homologação | Motor de catálogo sem operação recebe tratamento específico para `engine.operation_not_found`; não equivale a falha geral nem saldo zero. |
| Gravação de configuração e pausar/retomar | Implementadas; testadas na UI local | PUT versiona configuração; retomada envia POST sem corpo. Criação da configuração de motor já cadastrado usa POST da operação. Essa primeira configuração foi testada pela API; sua entrada pela UI não foi repetida. Rodada inicial publicada no commit17589ac e validada no navegador do domínio administrativo. |
| Indicadores da seleção de motores | Integração implementada | Cards, lista, expansão do motor ativo e entrada na ficha testados localmente. Catálogo e leituras operacionais independentes; consultas em lotes de quatro. |
| Performance, OHLC, tabela de atualizações e LG09 | Integração inicial implementada; dados reais conferidos localmente | Testados gráfico, tabela, Hoje/Hora e retorno. Ainda faltam teste da matriz completa de períodos/granularidades, camadas, eventos e modo Dias + Períodos. Tabela completa de atualizações pagina até obter todos os resultados do intervalo. Agregação horária não é substituída silenciosamente por diária. |
| Criação/ativação inicial, novo ciclo e encerramento | Criação operacional, primeiro ciclo e agenda integrados; encerramento com contratos permanece parcial | Criação testada pela UI em29/12. Metadados da identidade/associação de contratos aguardam API; entrada visual de encerramento/desconexão precisa confirmação. Ver limites atuais no início deste documento. |
| Papéis vinculados, contratos Admin e saldos indexados | Integração testada com participante real da conta de homologação e contrato fictício; divergência após desconexão registrada | Ficha do cliente e participantes usam currentValue/calculationStatus. Status combina vínculo e estado operacional. Saldo global do contrato não substitui saldo individual. Tabela de papéis integrada nesta continuação: consulta paginada, vínculos históricos, moeda e status reais; teste de vínculo encerrado e estado vazio no navegador. |
| Carteiras e resumo de transações | Variação da Strategy integrada; restante parcial | Consolidado/capital vêm da API; rendimento usa variation.percentage/amount apenas quando Available. Resposta real e estado indisponível testados. Resumo de Transações com requestedFrom e sua apresentação ainda pendentes; não acrescentar informações aos cards fora do desenho. |
| Contrato do cliente / engine-paper e Home | Leitura e projeções testadas com conta confirmada; hotfix do resumo da Home retestado | Série monetária Day liga ao gráfico aprovado, com loading/erro/retry independente e proteção de rota/sessão. Lista/detalhe usam myParticipation.currentValue. Home aceita envelopes novos sem somar cards. Não há série percentual fabricada nem índice tratado como dinheiro. |
| Exportações, simulação e comparação | CSV LG09 e planilha de ciclo encerrado integrados | CSV LG09 gerado no front com os dados confirmados da tabela/gráfico. PDF, simulação e comparação ainda não concluídos; não classificar automaticamente como falha de API. |

## Contrato HTTP e dados

- Confirmadas as rotas novas no Swagger atualizado dos dois hosts. Mantida a configuração de API já usada pelo projeto.
- Reutilizados `financeGet`, `financeWrite`, autenticação e idempotência existentes. Nada de tokens ou senhas nas evidências.
- Envio de configuração contém somente os seis campos aceitos. Piso negativo do desenho é convertido em magnitude positiva no payload. Probabilidades devem somar 100%; zero real permanece zero.
- `calculationStatus: NotAvailable` nunca vira saldo ou índice zero. Índices não são formatados como moeda. Datas do histórico usam Brasília, com precisão de quatro casas nos gráficos do motor.
- Uma configuração Warning aparece como **Com avisos**, sem ser tratada como Invalid.
- Faixas de amortecimento já existentes são preservadas sem campos extras. Não há correspondência documentada entre a lista de bandas numéricas da API e os cinco nomes fixos do desenho; não foram inventados limites nem probabilidades. Ativar amortecimento sem bandas definidas é bloqueado antes da escrita.
- A edição de alvo/fechamento usa PUT do ciclo; configuração usa PUT separado. Retentativa preserva o formulário e informa gravação parcial quando necessário.

## Dependências a confirmar (não são bugs HTTP comprovados)

1. **Designer:** ação de execução com motivo e monitor de fila, explicitamente adiados pelo usuário; correspondência das faixas de amortecimento; conferir o destino das atualizações detalhadas do LG09 antes de acrescentar navegação.
2. **Contrato de dados:** GET aggregates fornece abertura/fechamento/máxima/mínima, probabilidades efetivas médias, direções, travas e recálculos. Não fornece todas as linhas estruturais/históricas do LG09. Os campos ausentes permanecem indisponíveis; não reaplicar a configuração atual em períodos históricos. Antes de solicitar complemento ao backend, avaliar quais dados podem ser apresentados a partir de history/timeline, sem criar métricas de negócio.
3. **Retorno já informa indisponibilidade:** gráfico da Home e `participants.blockedValue`. Não fabricar séries ou bloqueios.
4. **Massa:** o Quant Core consultado não tinha estado operacional. Foi preparado o motor fictício “QA Marco 4 - 15/12”, não selecionável, sem contratos ou carteiras vinculados. Essa ausência inicial não foi registrada como defeito do backend.

## Testes e evidências

[Resultados sanitizados](evidence/marco-4-2026-12-15/results.json).

- API de homologação: criação da identidade fictícia, POST da configuração, ativação inicial e uma execução isolada passaram; operation/chart/history/aggregates retornaram 200. Nenhum contrato ou saldo de cliente foi alterado. O motor fictício foi deixado pausado ao final.
- Navegador em `localhost:8080`, com sessão administrativa existente: ficha, índices reais, datas, pausa/retomada, edição da intensidade 20 → 21 e nova consulta, tabela de atualizações, LG09, período Hoje, gráfico por Hora e retorno à ficha passaram.
- O teste usa frontend **local** e backend de homologação. Não é teste do novo bundle no domínio publicado. A rodada inicial de Lógicas foi publicada no commit17589ac, release m4-20261215-17589ac; hash público46bec49d33cac98021023fb9041e99ec8b934aecded3284b8d345733b7ba8d55. A continuação tem registro próprio abaixo.
- Testes automatizados: 543 passaram no worktree, incluindo 12 novos testes do modelo/serviço do motor. Cobertura de valores indisponíveis, sinais dos limites, probabilidades, faixas preservadas, OHLC, datas, códigos de erro, POST/PUT corretos, retomada sem corpo e paginação abandonada.
- Lint e build executados. Verificação final após os últimos ajustes passou. `git diff --check` geral acusa whitespace preexistente em `docs/Api/milestone-3-swagger.json`; não alterar esse arquivo externo para encobrir o resultado. Conferir separadamente os arquivos desta entrega.

## Panorama histórico da primeira rodada

Inventário visual anterior: **293 telas/estados, 292 prontos no frontend, 1 em revalidação de designer e 0 ajustes visuais identificados; 100% com implementação existente, 99,7% prontos.** Esses números não significam integração do Marco 4 ou homologação geral concluídas. O Marco 4 tem integrações de frontend explicitamente pendentes na tabela acima; ainda não há percentual de conclusão global validado para ele.


## Continuação — contratos, carteiras e cliente

- **Testes:**547 Admin no worktree e623 Cliente. Testes novos cobrem participante correto, zero real/NotAvailable, variação negativa sem recomputar consolidado, estados Connected/Paused/Disconnected, série de valor em vez de índice, Home convertida e descarte de respostas atrasadas ao trocar contrato/sessão. Lint/build passaram nos dois projetos.
- **Navegador:**Lógicas publicadas (cards, ficha e LG09); Admin local com lista/rascunho de contrato e carteira Strategy real, mostrando saldos zero e rendimento indisponível. Estados positivos de contrato indexado não foram simulados como teste integrado.
- **Massa/autenticação:**GET admin/contracts mostrou quatro rascunhos, todos sem participantes. Carteira Strategy consultada sem contratos e com variation NotAvailable. Éric/Cláudio retornaram401 auth.invalid_credentials. Isso é impedimento de acesso/massa, não defeito comprovado das rotas financeiras.
- **Conta Cliente:**usuário autorizou criar conta com seu e-mail/celular de homologação; cadastro será deixado aberto para ele definir a senha e confirmar os códigos. Não aceitar termos nem registrar senha por ele nessa preparação.
- **Preservação do trabalho existente:**alterações externas de patrimônio, documentos, dívidas, perfil e estados vazios não fazem parte do commit/publicação desta rodada. No adaptador de carteiras, publicar somente o vínculo com a projeção indexada, preservando as demais alterações no worktree.
- **Ainda falta:**criação/ativação/novo ciclo/encerramento pela UI do motor, tabela de papéis do motor, complementação LG09/camadas/exportação, variação global pelo período e teste positivo com contrato indexado vinculado ao cliente. Execução manual e fila continuam para o designer, por decisão explícita.


### Publicação desta continuação

- Admin:commit`442c003`, release`m4-20261215-442c003`.528 testes da cópia isolada, lint, build e auditoria passaram. O trabalho externo no worktree permaneceu fora da publicação. Carteira Strategy retestada no domínio publicado: consolidado/capital zero reais, rendimento “—” conforme NotAvailable.
- Cliente:commit`81b365f`, [CI49653974209](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/49653974209) concluído com sucesso.623 testes locais e todas as etapas da CI aprovadas. Release e hash público conferidos.
- [Evidências da continuação](evidence/marco-4-2026-12-15/continuation.json). Layout do contrato revisado no cenário visual local existente, identificado como fictício/sem backend; isso não valida o engine-paper integrado.
- Cadastro do usuário preenchido no domínio de homologação, sem enviar, sem definir senha e sem aceitar os termos por ele. Falta a ação manual do usuário para criar a conta e confirmar e-mail/celular; depois retomar o teste autenticado. Na rodada inicial não houve novos contratos nem movimentações financeiras. O reteste abaixo criou somente a massa de contrato fictício, sem débito das carteiras.


## Reteste com conta confirmada — 15/12/2026

[Evidência sanitizada e dados de reprodução](evidence/marco-4-2026-12-15/confirmed-account.json).

A conta criada e confirmada pelo usuário ficou acessível no frontend local9010, conectado à API de homologação. Perfil Nível1, preferências e acesso financeiro disponíveis. O bloqueio anterior por credenciais deixou de impedir esse reteste. Não foi obtida/copied senha nem sessão para outro domínio.

### Passou

- Home com quatro carteiras zeradas, lista de contratos vazia e navegação de Perfil/Contratos.
- Preparada pela API uma massa isolada claramente fictícia: contrato de R$1.000,00, uma participação, origem CONTRACT_VALUE, motor próprio. Isso **não** valida a criação do contrato pela UI.
- Finalização200 sem pendências; ledger/carteiras existentes permaneceram iguais antes/depois. Nenhum depósito real, transferência ou saque foi feito.
- Índice100 e posição inicial1.000; uma execução Applied levou o índice a99,9235183502 e a posição a999,24. Card/lista/detalhe do Admin, participante e detalhe do Cliente conferiram. Gráfico do Cliente usa valor monetário real, não índice.
- Home mostrou Total e Strategy999,24, mantendo Depósito e Patrimônio zero. Ocultar/mostrar valores passou.
- Pausa manteve999,24, com badge Pausado. Retomada preservou o mesmo ciclo; execução repetida respondeu AlreadyApplied e não aplicou outra variação.
- Encerramento do motor fictício respondeu200, vínculo Disconnected e badge Encerrado; série gráfica histórica continuou visível. Motor de teste ficou definitivamente Closed, sem reaproveitar motor de outro contrato.

### Corrigido no frontend

- O saldo atual do resumo de contrato na Home dependia de uma apresentação opcional nunca fornecida. Agora usa a posição individual disponível da API, preservando NotAvailable e sem adicionar campos.
- Contador corrigido para “1 ativo”.
- Rótulos/tooltip de data do gráfico respeitam o fuso escolhido, com fallback para o aparelho; não exibirUTC quando a conta estiver em automático no Brasil.

### Pendência real de backend/produto — M4-PROJECTION-DISCONNECTED

Após fechar o motor da massa, o vínculo guarda `valueAtDisconnection=999.24`, mas:

- GET admin/contracts/{id}: `currentBalance=null`, participante `currentValue.calculationStatus=NotAvailable`;
- GET admin/wallets/clients: contrato `currentBalance=1000`, `valueSource=Capital`, consolidado1000 e variação NotAvailable;
- no cliente, valor atual/aquisição ficam “—”, enquanto Strategy/Total voltam a1000 e o gráfico conserva a trajetória anterior.

Confirmar a regra de posição após desconexão e alinhar as projeções. Não assumir no front que é preciso restaurar o capital inicial nem usar o snapshot para sobrescrever um NotAvailable. Os IDs do contrato/motor fictícios estão na evidência. Não é falta de depósito da conta: a divergência aparece depois de uma posição indexada Available e do encerramento bem-sucedido.

### Limites e próximos testes

- Os testes autenticados ocorreram nos frontends locais8080/9010 com API de homologação; não declarar login autenticado no domínio publicado como refeito.
- Ainda faltam várias moedas/participantes, movimentos durante ciclo, próximo ciclo e fechamento soberano. Permanecem os pendentes de implementação da tabela principal.
- Gráfico geral da Home continua indisponível conforme retorno do backend. A evolução dos contratos no card/expansão da Home e na listagem passou a consumir engine-paper nesta continuação; não confundir esses gráficos por contrato com a evolução geral da carteira ainda indisponível.
- Não foram alterados dados pessoais, preferência de moeda, documentos ou perfil real preenchidos pelo usuário.


### Qualidade e publicação do hotfix do reteste

- Cliente:624 testes passaram, lint e build aprovados. Hotfix`c611c70` publicado em homologação; todas as etapas da CI concluíram com sucesso: [execução49661873483](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/49661873483). Não inclui trabalho externo em PRODUCT.md ou no checklist legado do portal.
- Admin:sem alteração de código publicada neste reteste; testes do worktree547 passaram. Runtime permanece442c003.
- Testados localmente após os ajustes: saldo do contrato na Home999,24 antes do encerramento, contador1 ativo, ocultação/restauração e fuso automático do gráfico. Não há novos campos/ações nem alteração visual das telas aprovadas.

Release final do Cliente: `/data/strategy-v2/releases/c611c70f9c0ef0c2b7d40be5ca8f5caeffeaf701`; hash do index público `3b930a4b22e2bc53b2ed12e67b947134d0399238758e24988c4929dfa43ff988`, igual ao arquivo ativado no servidor. Teste autenticado da conta continuou no frontend local com API de homologação; nenhuma sessão foi copiada para outro domínio.


## Continuação — gráficos por contrato e papéis do motor

- **Cliente:** miniaturas da Home, gráfico expandido e miniatura da lista ligados ao `engine-paper` Day, usando apenas valores monetários dos pontos. Recursos independentes por contrato, até quatro consultas simultâneas, erro/retry e descarte após troca de lista, sessão ou saída da tela. Fixtures de apresentação dos cenários visuais continuam isoladas da API. Datas/tooltip respeitam o fuso da conta/aparelho.
- **Admin:** tabela existente de papéis consulta todas as páginas de contratos e seus vínculos, incluindo históricos. Valor de entrada na moeda do contrato; índices com quatro casas; status do vínculo combinado com o estado operacional. Posição atual só é lida no contrato quando o vínculo é Connected e o motor é o primário; vínculos antigos nunca recebem a posição do motor substituto. Não há soma financeira nem cálculo de posição pelo índice. Contador do header mostra somente vínculos Connected confirmados; zero é diferente de consulta indisponível.
- **Navegador local + API de homologação:** Home com curva e expansão, lista com curva histórica, ficha do motor Closed com contrato fictício e status Encerrado, motor Paused sem vínculos com tabela vazia e contador zero. Não houve escritas financeiras nem mudança de dados pessoais.
- **Automatizados:** Cliente629 e Admin550 no worktree passaram. Sete cenários novos cobrem isolamento/concorrência de recursos, paginação, posição nula/zero, falha HTTP, vínculo histórico e descarte; mais um cobre o fuso dos gráficos. Lint/build dos dois worktrees passaram; cópia isolada do Admin aprovada com531 testes, lint, build e auditoria. O worktree contém19 testes externos à rodada.
- **Limites:** posição monetária de papel Connected coberta por teste automatizado; a massa integrada disponível está Disconnected. Erro/retry e trocas de sessão cobertos em testes controlados, sem afirmar falhas injetadas no navegador. Publicação e conferência do bundle serão registradas abaixo.
- **Pendentes de frontend:** criação/ativação inicial/novo ciclo/encerramento pelas ações desenhadas, integração da variação no período do resumo de Transações, complementação LG09/camadas/exportações/simulação/comparação. Esta rodada não encerra Marco4.
- **Backend:** permanece M4-PROJECTION-DISCONNECTED; ausência de saldo após desconexão não foi mascarada. Gráfico geral da Home e blockedValue seguem indisponíveis.
- **Designer:** permanecem execução com motivo/fila e correspondência das faixas; nenhuma nova ação foi criada.


### Publicação e verificação desta rodada

- **Admin907721a:**release`/var/www/strategy-control/releases/m4-20261215-907721a`; hash público e servidor`508aa52b0ac8b26e04d47b4321e1d1ffa1c0530bbf9aa3e8814c0f6879308878`. Confirmados no navegador do domínio publicado: tabela com vínculo Encerrado e entradaR$1.000,00/índice100,0000, sem posição atual fabricada; motor sem vínculos, mensagem vazia e contador0. Sessão administrativa já existente, sem mudar cadastro nem executar operações.
- **Clientea2ed606:**[CI49691980212](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/49691980212) aprovada. Release`/data/strategy-v2/releases/a2ed606a4133c5519ab4b1c403a94c653d6b39b9`; hash público e servidor`2c4e1715f2fccfdb2ee7e003ff38399d070b9fbd5150e7568c62f4f51ef5fb2b`. Navegação publicada abriu o login; gráficos autenticados testados no9010 com backend de homologação, sem copiar sessão para outro domínio. Na lista local, rótulos do gráfico passaram deUTC22h para19h no fuso automático do aparelho; abrir o detalhe pelo link passou.
- Os ajustes externos dos dois worktrees foram preservados e ficaram fora da publicação. `git diff --check` dos arquivos da entrega passou; whitespace preexistente no Swagger/PRODUCT legado não foi alterado.
- Panorama visual permanece293 estados,292 prontos,1 em revalidação do designer,0 ajustes visuais identificados:100% com implementação,99,7% prontos. As integrações de Marco4 listadas como pendentes continuam pendentes; não apresentar esse inventário como homologação ou integração total.
