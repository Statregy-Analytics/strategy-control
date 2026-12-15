# Marco 4 — integração do motor de variação indexada

Atualizado em 15/12/2026. Este documento integra o índice do checklist único. O inventário visual anterior não mede a conclusão da integração do Marco 4.

## Escopo e decisão visual

Reutilizar as telas de Lógicas, contratos, carteiras e Área do Cliente já aprovadas. Não transformar o formato dos endpoints em novas telas. Decisão expressa do usuário: **manter somente as ações desenhadas**; “Executar agora” com motivo e monitor de fila/reprocessamento ficam para o designer. A execução pela API usada na preparação da massa não criou uma ação no produto.

## Checklist da integração

| Área | Situação | Próximo passo / limite |
|---|---|---|
| Leitura do estado operacional e configuração na ficha do motor | Implementada; testada localmente com API de homologação | Motor de catálogo sem operação recebe tratamento específico para `engine.operation_not_found`; não equivale a falha geral nem saldo zero. |
| Gravação de configuração e pausar/retomar | Implementadas; testadas na UI local | PUT versiona configuração; retomada envia POST sem corpo. Criação da configuração de motor já cadastrado usa POST da operação. Essa primeira configuração foi testada pela API; sua entrada pela UI não foi repetida. Rodada inicial publicada no commit17589ac e validada no navegador do domínio administrativo. |
| Indicadores da seleção de motores | Integração implementada | Cards, lista, expansão do motor ativo e entrada na ficha testados localmente. Catálogo e leituras operacionais independentes; consultas em lotes de quatro. |
| Performance, OHLC, tabela de atualizações e LG09 | Integração inicial implementada; dados reais conferidos localmente | Testados gráfico, tabela, Hoje/Hora e retorno. Ainda faltam teste da matriz completa de períodos/granularidades, camadas, eventos e modo Dias + Períodos. Tabela completa de atualizações pagina até obter todos os resultados do intervalo. Agregação horária não é substituída silenciosamente por diária. |
| Criação/ativação inicial, novo ciclo e encerramento | **Pendente de frontend** | Integrar ações já desenhadas com POST da operação, primeiro ciclo e estados Draft/Active/Paused/Closed. A ativação foi usada somente pela API para preparar massa isolada. Não declarar a criação completa entregue. |
| Papéis vinculados, contratos Admin e saldos indexados | Integração de posição do participante e status do motor implementada; validação positiva integrada pendente de massa | Ficha do cliente e participantes usam currentValue/calculationStatus. Status combina vínculo e estado operacional. Saldo global do contrato não substitui saldo individual. Tabela de papéis na ficha do motor ainda pendente de integração. |
| Carteiras e resumo de transações | Variação da Strategy integrada; restante parcial | Consolidado/capital vêm da API; rendimento usa variation.percentage/amount apenas quando Available. Resposta real e estado indisponível testados. Resumo de Transações com requestedFrom e sua apresentação ainda pendentes; não acrescentar informações aos cards fora do desenho. |
| Contrato do cliente / engine-paper e Home | Leitura e projeções implementadas; teste autenticado pendente | Série monetária Day liga ao gráfico aprovado, com loading/erro/retry independente e proteção de rota/sessão. Lista/detalhe usam myParticipation.currentValue. Home aceita envelopes novos sem somar cards. Não há série percentual fabricada nem índice tratado como dinheiro. |
| Exportações, simulação e comparação | **Não concluídas** | CSV/PDF ainda não ligados; avaliar geração no frontend usando as ações existentes. Não classificar automaticamente como falha da API. Simulação/comparação permanecem indisponíveis. |

## Contrato HTTP e dados

- Confirmadas as rotas novas no Swagger atualizado dos dois hosts. Mantida a configuração de API já usada pelo projeto.
- Reutilizados `financeGet`, `financeWrite`, autenticação e idempotência existentes. Nada de tokens ou senhas nas evidências.
- Envio de configuração contém somente os seis campos aceitos. Piso negativo do desenho é convertido em magnitude positiva no payload. Probabilidades devem somar 100%; zero real permanece zero.
- `calculationStatus: NotAvailable` nunca vira saldo ou índice zero. Índices não são formatados como moeda. Datas do histórico usam Brasília, com precisão de quatro casas nos gráficos do motor.
- Uma configuração Warning aparece como **Com avisos**, sem ser tratada como Invalid.
- Faixas de amortecimento já existentes são preservadas sem campos extras. Não há correspondência documentada entre a lista de bandas numéricas da API e os cinco nomes fixos do desenho; não foram inventados limites nem probabilidades. Ativar amortecimento sem bandas definidas é bloqueado antes da escrita.
- A edição de alvo de ciclo não é enviada indevidamente para PUT configuration: esse corpo não aceita os dados do ciclo. A interface explica o limite e preserva o formulário.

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

## Panorama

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
- Cadastro do usuário preenchido no domínio de homologação, sem enviar, sem definir senha e sem aceitar os termos por ele. Falta a ação manual do usuário para criar a conta e confirmar e-mail/celular; depois retomar o teste autenticado. Não houve novos contratos nem movimentações financeiras nesta rodada.
