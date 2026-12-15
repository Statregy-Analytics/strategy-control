# Marco 4 — integração do motor de variação indexada

Atualizado em 15/12/2026. Este documento integra o índice do checklist único. O inventário visual anterior não mede a conclusão da integração do Marco 4.

## Escopo e decisão visual

Reutilizar as telas de Lógicas, contratos, carteiras e Área do Cliente já aprovadas. Não transformar o formato dos endpoints em novas telas. Decisão expressa do usuário: **manter somente as ações desenhadas**; “Executar agora” com motivo e monitor de fila/reprocessamento ficam para o designer. A execução pela API usada na preparação da massa não criou uma ação no produto.

## Checklist da integração

| Área | Situação | Próximo passo / limite |
|---|---|---|
| Leitura do estado operacional e configuração na ficha do motor | Implementada; testada localmente com API de homologação | Motor de catálogo sem operação recebe tratamento específico para `engine.operation_not_found`; não equivale a falha geral nem saldo zero. |
| Gravação de configuração e pausar/retomar | Implementadas; testadas na UI local | PUT versiona configuração; retomada envia POST sem corpo. Criação da configuração de motor já cadastrado usa POST da operação. Essa primeira configuração foi testada pela API; sua entrada pela UI não foi repetida. |
| Indicadores da seleção de motores | Integração implementada | Cards, lista, expansão do motor ativo e entrada na ficha testados localmente. Catálogo e leituras operacionais independentes; consultas em lotes de quatro. |
| Performance, OHLC, tabela de atualizações e LG09 | Integração inicial implementada; dados reais conferidos localmente | Testados gráfico, tabela, Hoje/Hora e retorno. Ainda faltam teste da matriz completa de períodos/granularidades, camadas, eventos e modo Dias + Períodos. Tabela completa de atualizações pagina até obter todos os resultados do intervalo. Agregação horária não é substituída silenciosamente por diária. |
| Criação/ativação inicial, novo ciclo e encerramento | **Pendente de frontend** | Integrar ações já desenhadas com POST da operação, primeiro ciclo e estados Draft/Active/Paused/Closed. A ativação foi usada somente pela API para preparar massa isolada. Não declarar a criação completa entregue. |
| Papéis vinculados, contratos Admin e saldos indexados | **Pendente de frontend** | Consumir vínculos, posição/resultado e estados de conexão sem recalcular o saldo financeiro no navegador. |
| Carteiras e resumo de transações | **Pendente de frontend** | Consumir capital, rendimento, valor consolidado, variação e `requestedFrom` a partir do período selecionado. |
| Contrato do cliente / engine-paper e Home | **Pendente de frontend** | Integrar série/parcelas e envelopes aos componentes aprovados; não inferir valores indisponíveis. Nenhuma alteração no portal nesta rodada. |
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
- O teste usa frontend **local** e backend de homologação. Não é teste do novo bundle no domínio publicado. Esta rodada ainda não foi publicada.
- Testes automatizados: 543 passaram no worktree, incluindo 12 novos testes do modelo/serviço do motor. Cobertura de valores indisponíveis, sinais dos limites, probabilidades, faixas preservadas, OHLC, datas, códigos de erro, POST/PUT corretos, retomada sem corpo e paginação abandonada.
- Lint e build executados. Verificação final após os últimos ajustes passou. `git diff --check` geral acusa whitespace preexistente em `docs/Api/milestone-3-swagger.json`; não alterar esse arquivo externo para encobrir o resultado. Conferir separadamente os arquivos desta entrega.

## Panorama

Inventário visual anterior: **293 telas/estados, 292 prontos no frontend, 1 em revalidação de designer e 0 ajustes visuais identificados; 100% com implementação existente, 99,7% prontos.** Esses números não significam integração do Marco 4 ou homologação geral concluídas. O Marco 4 tem integrações de frontend explicitamente pendentes na tabela acima; ainda não há percentual de conclusão global validado para ele.
