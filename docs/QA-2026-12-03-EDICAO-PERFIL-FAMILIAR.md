# Validação campo a campo — Teste QA PEP familiar

**Atualização:** F1, F2, F3 e F5 corrigidos e retestados no publicado. Consulte a [entrega de correções](QA-2026-12-03-CORRECOES-PERFIL-FAMILIAR.md). As tabelas abaixo são o diagnóstico inicial, não a situação atual desses quatro itens.

Data: 03/12/2026. Admin publicado e Área do Cliente em homologação. Conta fictícia indicada pelo usuário. Este relatório registra o observado; não é aprovação integral do perfil nem uma entrega de correções.

## Resultado

**23 campos editáveis exercitados pelo Admin, com gravação confirmada por novas consultas.** As três rendas foram verificadas normalizando a formatação monetária. E-mail comparado na API, sem interpretar a redação de dados pelo navegador como falha. UF e país confirmados pela opção selecionada/Enter e por reabertura do editor.

**Sete campos bloqueados no Admin foram testados separadamente pela API:** todos aceitaram a alteração e retornaram o valor correto nas consultas Admin/Cliente. Isso identifica integração ausente no editor, não falta de endpoint. Não foram editados pelo formulário bloqueado.

Os valores de negócio originais foram restaurados e consultados novamente. Os dois telefones fictícios ficaram **Archived**, sem contatos ativos adicionais. Histórico de alterações e versões financeiras geradas pelos testes permanecem. Campos vazios foram restaurados com string vazia; timestamps gerados pelo servidor não são valores restauráveis.

## Checklist dos campos editáveis

Legenda: “Sim” na consulta significa persistência confirmada após salvar e consultar novamente. Ausência de campo equivalente no desenho não é perda de dados e não autoriza acrescentar um campo.

| Campo | Salvamento no Admin | Consulta Admin | Consulta Cliente | Exibição / ressalva |
| --- | --- | --- | --- | --- |
| Nome completo | Sim | Sim | Sim | Sim; nome legal do perfil |
| Data de nascimento | Sim | Sim | Sim | Sim |
| E-mail principal | Sim | Sim | Sim | Sim, mascarado |
| Celular | Sim | Sim | Sim | Sim durante teste; arquivado continua indevidamente no Admin |
| Telefone secundário | Sim | Sim | Sim | Sim durante teste; arquivado continua indevidamente nas duas telas |
| País do endereço residencial | Sim, Austrália confirmada por teclado | Sim (AU) | Sim (AU) | Sem campo equivalente no perfil; preferências continuam BR |
| Endereço / número | Sim | Sim | Sim | Sim |
| Complemento | Sim | Sim | Sim | Sim |
| Bairro | Sim | Sim | Sim | Sim |
| Município | Sim | Sim | Sim | Sim |
| UF | Sim, SP confirmado com Enter | Sim | Sim | Sim |
| CEP | Sim | Sim | Sim | Sim |
| Profissão / ocupação | Sim | Sim | Sim | Sim |
| Empresa / empregador | Sim | Sim | Sim | Sem campo equivalente no layout consultado |
| Renda familiar | Sim | Sim | Sim | Sim: 7.200 no teste |
| Renda individual | Sim | Sim | Sim | Sim: 6.100 no teste |
| Patrimônio declarado | Sim | Sim | Sim | Sim: 8.300 no teste |
| Usuário (nome de exibição) | Sim | Sim | Só após novo login em auth/me | Nome de usuário e nome legal são dados diferentes |
| Moeda principal | Sim | Sim | Sim | Sim: EUR no teste |
| Moeda secundária | Sim | Sim | Sim | Sim: BRL no teste |
| Idioma | Sim | Sim | Sim | Sim no seletor; não certifica tradução de todo o site |
| Fuso horário | Sim | Sim | Sim | Seletor UTC correto, relógio continua UTC-3 |
| Tema | Sim | Sim | Sim | Paleta do portal não acompanha Light/Dark da API |

## Campos pessoais bloqueados: API disponível

| Campo | Edição no Admin | Teste direto na API | Resultado |
| --- | --- | --- | --- |
| Gênero | Bloqueado | PATCH e consultas | Gravou e retornou corretamente |
| Estado civil | Bloqueado | PATCH e consultas | Gravou e retornou corretamente |
| Nacionalidades | Bloqueado | PATCH e consultas | Gravou e retornou corretamente |
| País de nascimento | Bloqueado | PATCH e consultas | Gravou e retornou corretamente |
| Cidade de nascimento | Bloqueado | PATCH e consultas | Gravou e retornou corretamente |
| Nome da mãe | Bloqueado | PATCH e consultas | Gravou e retornou corretamente |
| Nome do pai | Bloqueado | PATCH e consultas | Gravou e retornou corretamente |

Endpoint existente: `PATCH /admin/customers/{id}/personal-details`. O tooltip “Edição indisponível na API atual” precisa ser revisto. O editor deve preservar os dados PEP existentes ao montar o corpo. A API corretamente rejeitou uma sondagem inicial sem os detalhes obrigatórios de PEP; o teste foi corrigido usando o mapeamento já existente no portal. Não é bug do backend.

Países na consulta Admin vêm como `birthCountry` e `nationalityCountries` (objetos); no Cliente como `birthCountryId` e `nationalityCountryIds`. A comparação semântica confirmou Portugal nas duas projeções. Não confundir formatos diferentes com ausência de persistência.

## Pendências de frontend comprovadas

- [ ] **F1 — Telefones arquivados no Admin.** Após remoção, a API retorna as linhas históricas com `status: Archived` e sem principal. A ficha ainda mostra os finais 0101 e 0102. Filtrar contatos ativos na exibição e na hidratação do formulário. Referências: `src/pages/DataManagement/ClientDetailPage.vue` (contactFields) e `src/services/clientSectionModel.js`. Não foi testada uma reativação posterior: o confirmado é exibição/seleção indevida de dados arquivados.
- [ ] **F2 — Telefone secundário arquivado na Área do Cliente.** `/client/profile/summary` não retorna telefone ativo, mas o front usa o primeiro SecondaryPhone da coleção histórica de `/client/profile`. Celular mostra “Não informado”; secundário mostra final 0102. Ajustar `Strategy-analytics-v2/src/composables/system/useClientProfile.js` para respeitar o status.
- [ ] **F3 — Fuso não aplicado ao relógio.** Preferência UTC persistida e seletor correto, mas cabeçalho marcou 13:12 enquanto o horário de referência era 16:13 UTC. `HoursBanner.vue` lê configuração local e usa fallback America/Sao_Paulo; não aplica a preferência remota. Nova consulta isolada não resolve o vínculo ausente.
- [ ] **F4 — Tema e paleta desconectados.** API grava Dark e depois restaura Light, mas o portal mantém “Cinza e preto”. `ThemeOptions.vue` lê tema/paleta local. É necessária definição de correspondência entre Light/Dark/System e as paletas existentes, seguida de integração; não inventar conversão visual.
- [ ] **F5 — Integrar os sete campos pessoais já existentes.** Hoje estão readonly no editor apesar do PATCH funcional. Reutilizar os campos/desenho existentes, normalizar objetos de país para IDs e preservar detalhes PEP. CPF permanece bloqueado conforme o desenho.

## Pontos para alinhar com backend / produto

Nenhuma das 23 gravações exercitadas demonstrou perda de persistência. Não atribuir os problemas de exibição acima à API.

- [ ] **Nome da sessão:** depois de alterar o nome de usuário, o Admin retorna o novo valor; GET `/auth/me` com o token anterior mantém o nome antigo. Um novo login retorna o nome atualizado. Confirmar se a API deve atualizar a projeção da sessão ou se o front deve renovar a sessão. Não confundir nome legal com nome da conta; consultas repetidas com o mesmo token não atualizaram esse dado.
- [ ] **País de residência:** endereço AU gravado e retornado nas duas APIs, mas `preferences.countryIsoCode` continuou BR. Definir a fonte canônica e se a mudança de endereço deve também atualizar as preferências/variação do cadastro. Não é perda do endereço. Todos os países foram restaurados ao original.
- [ ] **Limpeza de campos:** `timeZoneId: null` preservou UTC; `timeZoneId: ""` limpou para automático (consulta null). Nomes dos pais também exigiram string vazia para limpar. Documentar a semântica e adequar os corpos do front. Não falta endpoint de limpeza.
- [ ] **Tema:** alinhar a correspondência entre o enum da API e as paletas aprovadas; não criar novos temas ou controles.

## Limites de validação / itens que não podem ser chamados de aprovados

- [ ] **Compliance:** tentativa de salvar somente Observação, com classificação manual PEP vazia, foi barrada localmente com “Selecione a classificação PEP”. Nenhuma requisição de escrita foi enviada. A declaração de cadastro é Related; a análise manual está pendente. Observação descartada. Não alteramos classificação, risco, aprovação ou bloqueio da conta para forçar sucesso. Validar o fluxo de análise completo separadamente com os critérios de negócio.
- [ ] **Metadados documentais:** número, órgão/UF/data do RG e dados de CNH são readonly; não foram alterados nem testados como escrita. Isso não comprova ausência de API. CPF segue bloqueado por desenho.
- [ ] **Preferência de contato:** readonly, sem teste de gravação nesta rodada.
- [ ] **Segurança:** não alteramos senha, status de login, 2FA, sessões ou permissões; último login é informativo. “Usuário” testa somente nome de exibição.
- [ ] **Contas bancárias/patrimônio:** sem registros na massa consultada; não foram criados bens ou contas para este teste de edição cadastral.

## Evidências e encaminhamento

[Resultados sanitizados e conferência de restauração](evidence/qa-2026-12-03-admin-field-persistence/results.json). Sem tokens, senhas ou documentos integrais neste relatório.

Não houve alteração do código de produto, commit de implementação ou deploy nesta rodada diagnóstica. Os problemas encontrados permanecem abertos para correção e novo teste. Não enviar como “tudo aprovado” ao QA. Esta documentação separa persistência, projeção de sessão, composição de dados e vínculos visuais sem acrescentar campos ou ações ao Figma.

## Panorama do inventário após este diagnóstico

279 telas/estados: 273 prontos, quatro em revalidação e dois com ajuste comprovado (C32 e dados pessoais do Cliente). Implementação contabilizada: 277/279 (99,3%); prontos: 97,8%. O percentual caiu porque dois estados antes prontos foram reabertos pelos erros encontrados; não significa duas telas novas. Fuso/tema também estão registrados como pendências funcionais sem inventar IDs de frames.

## Verificação local da documentação e base existente

`npm run lint` e `npm run build` concluídos; build com aviso de tamanho de chunks. `git diff --check` dos documentos atualizados passou. A verificação global acusa whitespace preexistente em `docs/Api/milestone-3-swagger.json:61861`, fora deste relatório; mantido sem alteração. Esses checks não substituem os testes publicados descritos acima.
