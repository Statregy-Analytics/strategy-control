## Marco 4 — LG09: histórico e CSV — 29/12/2026

[Checklist atual](MARCO-4-CHECKLIST.md) · [Testes e limites](evidence/marco-4-2026-12-29-history/results.json).

CSV da tabela/gráfico integrado às ações do Figma, com períodos/granularidades, vazio, retorno e downloads testados localmente com API de homologação. Matriz HTTP do gráfico:30/30 respostas200. OnHold permanece em revalidação: ciclo de teste não foi processado após o horário; confirmar processamento automático com backend, sem alterar status no front. Publicado `6d921a5`,561 testes da fonte isolada/lint/build/auditoria aprovados. Downloads e navegação conferidos no domínio; hotfix do filtro Ciclo usa cycleId e preserva a atualização final nas duas tabelas. Vazio/CSV bloqueado retestados. Sem novos campos/ações.

## Marco 4 — criação e retomada do motor — 29/12/2026

[Checklist e limites atuais](MARCO-4-CHECKLIST.md) · [Evidências](evidence/marco-4-2026-12-29-creation/results.json).

Criação operacional agora integra catálogo, configuração e ativação/pausa, com primeiro ciclo opcional e retomada Draft sem duplicação. Rascunho/reabertura, intervalo, motor sem ciclo e primeiro ciclo testados na UI local com API de homologação. Metadados sem contrato HTTP e vínculo arbitrário de contratos seguem indisponíveis; nenhum campo/ação novo. Publicado `660ad0b`;556 testes da fonte isolada/lint/build/auditoria passaram. Domínio conferido: formulário, validação obrigatória, intervalo, leitura do motor e ciclo persistidos e ícones sem texto cortado. Gravações foram testadas localmente contra homologação; nenhuma carteira alterada.

## Marco 4 — ciclos e programação — 28/12/2026

[Checklist atual de integração](MARCO-4-CHECKLIST.md) · [Resultados e limites](evidence/marco-4-2026-12-28/results.json).

Ciclos, datas locais, pausa/início programados, cancelamento, edição de alvo/fechamento e CSV de ciclo integrados. Testados localmente com API de homologação e motor fictício sem contratos. Acrescentados 14 estados independentes recuperados do Figma; OnHold ainda aguarda validação integrada. Criação completa do motor, ações de encerramento com contratos e desconexão continuam limites explícitos; não confundir o inventário visual com integração M4 concluída. Publicado `8bda824`, fonte isolada com547 testes/lint/build/auditoria aprovados. Domínio público e CSV conferidos; índice final real, quatro casas nos limites, estado do amortecimento e card encerrado retestados. Hash e limites no relatório.

## BTC/versões e ordem das redes — dois pontos encerrados —07/12/2026

## Marco 4 — integração iniciada — 15/12/2026

[Checklist de integração, testes e pendências](MARCO-4-CHECKLIST.md) · [Evidências](evidence/marco-4-2026-12-15/results.json).

Primeira integração operacional de Lógicas testada localmente com a API de homologação: parâmetros reais, gravação versionada, pausa/retomada, gráfico e histórico. Sem novas telas/ações; execução manual e monitor de fila aguardam designer por decisão do usuário. Contratos, carteiras, transações e portal do Marco 4 ainda precisam integração. Lógicas publicadas e conferidas. Continuação de contratos/carteiras em442c003 (Admin) e81b365f (Cliente), publicados e com checks aprovados. Posição individual, status do motor, variação da Strategy e leitura engine-paper integrados sem alteração de desenho. Validação positiva depende da criação/confirmacão da conta pelo usuário e de massa com contrato indexado; não declarar homologação integrada concluída. O inventário visual 293/292/1/0 (implementação existente100%, prontos99,7%) não representa conclusão do Marco 4.

[Integração e reteste posterior](QA-2026-12-07-BTC-ALTERNATIVAS.md). Alternatives/alternativeOf integrados no CT06.1; versão escolhida mantém ID/tag/rede próprios. UI WBTC salvou e retomou; API comprovou BTCB/WBTC/CSV e as três redes padrão corrigidas numa primeira inclusão isolada. Seleções históricas continuam preservadas, sem classificá-las como erro. Vínculos temporários removidos; rascunho de teste ficou vazio, sem clientes/finalização. **As pendências anteriores destes dois pontos não permanecem como bloqueios de API.** Publicadoe4c1b5b;512 testes da fonte limpa/lint/build/auditoria passaram. Seletor BTCB conferido no publicado sem nova gravação. Publicação e limites no relatório. Panorama293/292/1/0, implementação100%, prontos99,7%; sem homologação global.

Reteste com conta confirmada: contrato fictício1.000 →999,24, gráfico real, Home/Strategy e pausa/retomada passaram. Resumo de contrato da Home, singular e horário do gráfico corrigidos. Encerramento revelou divergência nas projeções (snapshot999,24 versus carteira1000 e posição NotAvailable): M4-PROJECTION-DISCONNECTED. Evidências e limites no checklist do Marco4.

## Redes dos criptoativos — atualização de07/12/2026

[Integração, testes e limites](QA-2026-12-07-CRIPTO-REDES-API.md). Novos networks/assetNetworks/selectedNetwork/PATCH integrados nos controles existentes. USDT/Ethereum salvo e retomado na UI local, PATCH BNB e CSV comprovados na API; vínculo temporário removido e rascunho restaurado. Lápis de edição conferido em cenário controlado. Permanecem associação BTC/WBTC/BTCB, ordem/principal divergente em AIOZ/KII/M e confirmação da planilha consolidada, que não foi localizada entre os30 arquivos da pasta compartilhada. Nenhuma nova conta/contrato nem campos/ações extras. Publicado06bf13e;508 testes da fonte limpa/lint/build/auditoria passaram. Leitura do catálogo e prioridade Ethereum/AIOZ no navegador publicado aprovadas, sem nova gravação. Publicação registrada no relatório. Panorama293/292/1/0, implementação100%, prontos99,7%; sem homologação global.

## Celular e CT06.1 — 06/12/2026

[Correções, testes locais e limites](QA-2026-12-06-CELULAR-CRIPTO.md). Nenhuma nova conta criada. Seletor internacional do celular e modal de redes cripto implementados conforme referências recuperadas. Grupo de redes/alocação/versões aguarda catálogo do backend; sem valores presumidos. Publicados Admin87ae1e5/Cliente b862d3d, hashes conferidos e revisão de leitura no navegador publicado aprovada. Snapshot limpo501 testes Admin/618 Cliente; lint/build/auditoria aprovados. Cadastro real e gravação HTTP cripto não retestados; breakpoint móvel não validado no IAB. Panorama293/292/1/0, implementação100%, prontos99,7%.

## RG aprovado e perfil liberado — qa-celular-05 — 05/12/2026

[Resultado e evidências](QA-2026-12-05-APROVACAO-RG.md). Admin aprovou o RG fictício:1 aprovado/0 pendentes. API:Approved/profileEditingLocked=false. Mesma sessão do Cliente recarregada liberou edição cadastral; Complemento alterado, persistido após reload e restaurado, número105 preservado. Documento aprovado mantém somente Download. Nenhuma correção de front ou novo deploy necessários. Panorama292/291/1/0, implementação100%, prontos99,7%; sem homologação global.

## Cadastro qa-celular-05 — enviado e bloqueio confirmado — 05/12/2026

[Resultado por etapa e evidências](QA-2026-12-05-CADASTRO-COMPLETO.md). Etapas3–6 e revisão passaram no publicado com dados/RG/PDF fictícios. Corrigidas perda de residência após recuperação e exceção na recarga documental; país BR e BRL/USD foram gravados pelo front, sem preparação externa. Número105 e arquivo retomados, logout/login voltou à etapa7. Aceites1.0 autorizados e confirmados Accepted; cadastro enviado com UnderReview/profileEditingLocked=true. Home com quatro zeros; perfil com cinco edições desabilitadas. PATCH sem mudança recusado409 onboarding.profile_locked_under_review. RG pendente de análise; nenhuma aprovação administrativa neste lote. Nenhum bloqueio HTTP remanescente no percurso. Cliente74dd5b1,615 testes/lint/build/auditoria/CI aprovados. Panorama292/291/1/0, implementação100%, prontos99,7%.

## Cadastro — celular e retorno — publicado em 05/12/2026

[Diagnóstico, correções e testes](QA-2026-12-05-CADASTRO-CELULAR.md). Criação pública do alias qa-celular-05 com número autorizado passou; e-mail/SMS recebidos e confirmados, login abriu etapa 3. Corrigidos erro antigo de telefone após correção e perda dos campos ao voltar na mesma aba; senhas não persistidas. Reteste no publicado aprovado. O toast genérico histórico do Éric não se repetiu e não permite atribuir causa sem resposta HTTP; diagnóstico sanitizado incluído na etapa 1. Release Cliente b594192,611 testes/lint/build/auditoria e CI aprovados. Perfil posterior permanece incompleto, sem envio final neste lote. Panorama292/291/1/0, implementação100%, prontos99,7%.

## Depósito do Éric e documentos — reteste publicado — 04/12/2026

[Entrega, testes e evidências](QA-2026-12-04-DEPOSITO-ERIC.md). Depósito fictício R$ 0,01 criado/validado e aprovado/executado por segundo Admin; Completed, uma execução e crédito exato no saldo. Vínculo avulso corrigido e testado no modal publicado: Receipt leva AwaitingReceipt a PendingValidation. Três roles e erros documentais conferidos por API; USD em conta BRL recusado409. Edição bancária corrigida, salva/reaberta e restaurada preservando currencyId. Sem bloqueios remanescentes nesses fluxos. Release5539450;494 testes da fonte limpa/lint/build/auditoria aprovados. Não equivale à homologação global. Panorama292/291/1/0; implementação100%, prontos99,7%.

## Aprovação do alias e edição liberada — 04/12/2026

[Teste publicado e evidências](QA-2026-12-04-APROVACAO-CADASTRO.md). RG fictício do qa-duplo-04 aprovado pelo Admin: 1 aprovado/0 pendentes; onboarding Approved, profileEditingLocked=false. Novo login no Cliente liberou edição cadastral. Alteração do complemento salva, confirmada após reload e restaurada; GET confirmou valor original. Documento aprovado mantém somente Download na API. Nível 1 permanece correto; nenhum bloqueio novo ou correção de produto necessária. Não afirma atualização automática em sessão anterior já aberta. Panorama 292/291/1/0; implementação existente 100%, prontos 99,7%.

## Cadastro completo do novo alias — teste publicado — 04/12/2026

[Resultados por etapa, limites e evidências](QA-2026-12-04-CADASTRO-COMPLETO.md). Etapas 3–7, RG/PDF fictício, retomada de endereço/documento, logout/login, consentimentos e envio final passaram no publicado. API: UnderReview, edição bloqueada, nível 1; Home com quatro saldos zerados. Massa criada anteriormente pela API precisou corrigir nome inválido e definir residência ausente; criação integral pela UI pública não foi repetida. Nenhum bloqueio HTTP remanescente no percurso após preparação. Documento pendente de análise; aprovação/reprovação não repetidas. Panorama 292/291/1/0, implementação existente 100%, prontos 99,7%; sem homologação global.

## Integração atual — devolutiva do backend — 04/12/2026

[Resultados por fluxo, publicação e limites](QA-2026-12-04-INTEGRACAO-BACKEND.md) · [Evidências](evidence/qa-2026-12-04-backend-update/results.json).

Cadastro com confirmação conjunta e reenvio real testados; API confirmou e-mail/celular. Contratos com estágio de arquivo, vínculo no mesmo rascunho, pendências e conjuntos reais integrados. Temas persistidos e restaurados; contatos principais e nome atual da sessão retestados.510 testes Admin/607 Cliente. Comprovante bancário upload201; depósito completo aguarda moeda definida nos registros antigos do Éric. Designer1:54617 mantido; fluxos não retestados discriminados no relatório. Panorama292/291/1/0; implementação100%, prontos99,7%, sem declarar homologação global.

## Entrega atual — Éric — 04/12/2026

[Correções, testes, publicação e responsáveis](QA-2026-12-04-ERIC-FRONT.md) · [Evidências sanitizadas](evidence/qa-2026-12-04-eric/results.json).

Itens6/7/63/113/115/149/151/156 corrigidos no front e publicados nos dois apps.507 testes Admin e605 Cliente; lint/build/auditoria aprovados. Contrato fictício finalizado com composição100/0/0 sem ativos/documentos e sem débito nas carteiras. SMS simultâneo anônimo, paletas na API, comprovante bancário/role e conjuntos de mercados permanecem dependências HTTP explícitas. PDF e composição retestados no navegador publicado após commit34d5542: PDF renderizado/fechado/reaberto, confirmação fecha na falha, orientação por card/campo e limpeza após correção; salvamento do rascunho passou. EC01 é agrupamento, não tela;14 estados novos independentes incluídos. **292 estados;291 prontos,1 revalidação de designer,0 ajustes identificados;100% com implementação existente e99,7% prontos. Não equivale a homologação integrada.** Telas aprovadas preservadas;13 superfícies sem referência vinculada seguem no registro para Éric.

## Atualização atual — 27/11/2026

## Revalidação dos três estados finais — 03/12/2026

[Relatório atual e responsáveis](QA-2026-12-03-TRES-ESTADOS.md): login encerrado com teste no publicado e 33 regressões aprovadas. Restam dois estados sem decisão visual: EC01 continua vazio no Figma; frame de documentos de imóvel usa carro/seis grupos, divergindo da tela já aprovada (casa/oito). Não foram inventados elementos nem alteradas telas aprovadas. **Novo bloqueio HTTP pós-SMS:** PATCH do perfil rejeita os próprios Email e MobilePhone principais devolvidos pela API com 400 `customers.single_primary_contact`. Endereço e arquivo retomados; erro de avanço separado de sessão/layout. Runtime público já existente testado, sem alteração de produto ou redeploy neste lote. Panorama: 277/279 prontos (99,3%), dois em revalidação por designer, zero ajustes identificados, 100% com implementação existente.


## SMS — reteste com destinatário autorizado — 03/12/2026

Envio aceito, recebimento confirmado pelo usuário e código confirmado na API. `phoneVerified=true`, `documentLevel=1`; próximo bloqueio documental. Encerrada a pendência de entrega de SMS deste anexo: o destinatário fictício anterior não era permitido na homologação. [Evidências sanitizadas](evidence/qa-2026-12-03-eric-annex/results.json). Nenhum telefone integral ou código neste checklist.


## Anexo do Éric — itens 5, 6, 7, 8 e 29 — publicado em 03/12/2026

[Checklist específico e limites](QA-2026-12-03-ERIC-ITENS-5-6-7-8-29.md). A entrega de persistência anterior não encerrava este anexo. Home por nível, PEP, telefones e retomada do endereço corrigidos. Brasil: login/retomada e avanço5->6 com API real, PDF fictício e reuso do arquivo, incluindo reteste no publicado. Home0 publicada e demais combinações controladas.603 testes/lint/build/auditoria aprovados. **SMS resolvido:** reteste com destinatário autorizado200/accepted, recebimento confirmado e200/succeeded; phoneVerified=true e nível1. O503 anterior era restrição da massa. Migração servidor/banco depende de infraestrutura; não executada. Confirmação SMS positiva em mock não é homologação do provedor.


## Correções publicadas — perfil PEP familiar — 03/12/2026

[Entrega e reteste](QA-2026-12-03-CORRECOES-PERFIL-FAMILIAR.md): F1/F2 contatos arquivados, F3 relógio/fuso e F5 sete campos pessoais corrigidos e testados com a conta no publicado. Dados restaurados; PEP preservado. 500 testes Admin e 596 Cliente; lint/build/auditoria aprovados. Permanecem decisões de tema, residência e nome da sessão; sem falha de persistência demonstrada. Nenhum campo ou ação extra criado. Fonte atual: [resultados](evidence/qa-2026-12-03-profile-corrections/results.json).


## Validação campo a campo — perfil PEP familiar — 03/12/2026

[Checklist detalhado](QA-2026-12-03-EDICAO-PERFIL-FAMILIAR.md): 23 campos salvos pelo Admin e confirmados na API; sete campos readonly com PATCH disponível testado separadamente. Pendências reais de front: contatos arquivados, relógio/fuso, tema e edição pessoal bloqueada. Dúvidas de contrato: projeção do nome em sessão existente, país do endereço versus preferências e limpeza por string vazia. Valores originais restaurados; telefones fictícios arquivados e histórico preservado. Compliance/documentos/credenciais não aprovados por este teste. Diagnóstico, sem correção/deploy de produto.


## Carregamento nas transições do cadastro — publicado em 03/12/2026

[Resultados e limites](evidence/qa-2026-12-03-registration-loading/results.json) · [deploy concluído](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/47140694483).

Acréscimo de UX solicitado expressamente pelo usuário: reutilizado Quasar Loading, sem novos campos, botões ou composição do cadastro. Feedback para consultas, salvamento, confirmação de e-mail, criação de conta e verificação da sessão nas trocas de etapa. Operações sobrepostas mantêm o overlay até a última terminar; finally e desmontagem removem o feedback em sucesso, falha ou saída da página. Sem porcentagem fictícia de upload.

594 testes, lint/build e auditoria da CI aprovados. Versão pública confirmada por SHA256 do HTML. Navegador publicado: etapa6 Voltar mostrou Carregando cadastro…; na etapa5 o formulário e Voltar ficaram disponíveis e o overlay saiu. Nenhum dado do cadastro foi alterado nesse reteste e a aba original do usuário foi preservada. Erros/desmontagem e concorrência cobertos por testes automatizados; criação/novo código de e-mail e upload não repetidos nesta rodada. Nenhum frame promovido a aprovado integralmente por esse feedback; panorama preservado.


## Deploy do cadastro concluído — 03/12/2026

**Substitui o bloqueio de publicação das seções anteriores.** [Resultados e limites](evidence/qa-2026-12-03-portal-deploy/results.json) · [deploy aprovado](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/47136619093).

- Permissão reparada somente em `/data/strategy-v2/releases`, sem mudanças recursivas. Auditoria mantida. Base anterior comprovada: 792 arquivos idênticos por caminho/hash à release manual de 27/11. Código reconciliado no commit 2a15264; correção 01139a4 publicada pela CI.
- Instalação limpa: 588 testes, lint/build e auditoria aprovados. Symlink ativo e SHA256 do HTML público iguais ao build validado.
- Navegador publicado: Não PEP, PEP titular e Familiar PEP abrem o formulário de etapa5 e voltam à etapa4 preservando escolhas/dados. Não PEP também avança de volta à etapa5 e retoma etapa5 após sair e entrar sem `next` na URL. Não foram enviados documentos nem concluídos cadastros.
- Não equivale a reproduzir a sessão antiga da conta original do QA, testar passagem real de tempo, todos os países ou toda a entrega. Login e frame Brasil mantidos em revalidação pelos limites registrados; sem promover aprovação completa por um reteste parcial.


## Reprodução do bloqueio da etapa 5 nas três respostas PEP — 03/12/2026

[Evidências e limites](evidence/qa-2026-12-03-pep-registration/results.json). Criadas três contas fictícias com aliases autorizados e e-mails confirmados. Todas preservaram corretamente a resposta PEP. Sem endereço, `documents/overview` respondeu 403 ProfileIncomplete nas três; depois de endereço fictício, respondeu 200 nas três. Resetado somente esse endereço de teste para manter o cenário reproduzível.

Tela vazia do print reproduzida no navegador HML com a conta Não PEP. Correção local abriu o formulário nas três contas e manteve Voltar para etapa 4 com os dados correspondentes. Na conta Não PEP, Continuar da etapa 4 voltou à etapa 5 e o envio sem arquivos foi impedido. Sem upload, envio final ou aceite de termos nesta rodada. A conta original do QA não foi acessada.

Corrigida ordem da consulta: deferir somente o 403 estruturado ProfileIncomplete para permitir preencher endereço; salvá-lo antes de conferir o overview e impedir uploads se a nova leitura falhar. Falhas gerais mantêm a ação Voltar existente e não culpam automaticamente o país. 588 testes, lint/build aprovados. Correção no worktree e patch próprio nas evidências, sem publicar alterações locais anteriores. **Ainda sem publicação**, pelo bloqueio de permissão do deploy e necessidade de reconciliar a fonte da release manual de 27/11. Outros países, sessão envelhecida real e demais itens do QA não foram aprovados por este teste.


## Retorno do Éric — sessão e retomada do cadastro — 03/12/2026

**Publicação bloqueada:** checks da CI aprovados após atualização de `cross-spawn`; upload recusado por permissão na pasta de releases. Nenhuma ativação. Preservada a release manual de 27/11; reconciliar sua fonte antes de substituir. [Registro completo](QA-2026-12-03-RETORNO-ERIC-CADASTRO.md).

[Evidências e limites](evidence/qa-2026-12-03-registration-session/results.json).

- Item 7/sessão: corrigido 401 após tentativa única de refresh que não encerrava a sessão inválida; retorno ao login preserva a etapa segura em `next`. Leituras de identidade/acesso têm timeout de 15 segundos. Layout não alterado.
- 572 testes da cópia isolada aprovados, 19 direcionados de sessão/retomada, lint/build e diff aprovados. Não inclui alterações locais anteriores de Home, telefone, PEP ou documentos.
- Revalidação integral com a conta que originou o relato ainda necessária; falha específica do QA não foi reproduzida. Não chamar os testes automatizados de homologação completa do wizard.
- Anexo: itens 5/6 (bloqueios da Home), 8 (telefone) e 29 (PEP) têm implementações locais em andamento; não aprovados nem publicados por esta correção. Etapa 5/403 deve ser investigada separadamente de sessão expirada; falta de país e acesso negado não são equivalentes.
- Região servidor/banco e indisponibilidade de SMS: validar com backend; sem migração ou teste de provedor nesta entrega. Consulta em tempo real a dívidas de Creditas/Itaú é estudo separado de integração com credores, não uma correção de layout, e não foi prometida como viável ou implementada.


## Reteste das correções de histórico — 27/11/2026

**Itens 1 e 3 encerrados no cenário reportado:** perfil 23b8042b mostra Local Admin nos eventos antigos de Compliance (14:58:29/14:58:57); SOL-2026-00004 mostra Cliente / criação / Nova e Admin · Local Admin / Nova → Em contato. Consultas no ambiente publicado, sem mutações, alteração de fontes ou deploy. [Evidências](evidence/qa-2026-11-27-histories-fixed/results.json).

**Dívidas aguarda decisão de produto**, não cobrança de bug: duas taxas e conversão; cardinalidade de boletos; catálogo de tipos; tratamento de Canceled. Figma CT19 confirma Automático/Manual e exige não sobrescrever Quitada/Em renegociação/Suspensa no cálculo automático. Exemplo de tipo é Crédito com garantia de imóvel, sem catálogo expandido. Não foram aprovadas propostas em nome do usuário.

**Empréstimos:** simulação confirmada pelo backend como Marco 4, sem rotas/payloads definidos; consulta permanece disponível. Servidores locais não foram iniciados.


## Reteste da ordem inversa — 27/11/2026

**Aprovado nas duas ordens.** Em Teste.Teste (8558fa32-31b1-413c-9740-6a3125bb1efe), Compliance OK foi salvo às 17:11:02 sem identificação aprovada: permaneceu Prospect. Envio de PDF fictício como RG às 17:11:42 deixou documento Pendente e cliente Prospect. Aprovação às 17:11:51 disparou Ativo automaticamente às 17:11:53. Recarga confirmou Ativo / OK / RG Aprovado (America/Sao_Paulo).

Complementa o reteste anterior de documento já aprovado → Compliance OK. Nenhum status editado manualmente. Fixture genérica explicitamente fictícia, sem análise de autenticidade de documento real. Sem mudança de código/publicação. Autoria humana no histórico segue pendente.

[Evidências da ordem inversa](evidence/qa-2026-11-27-prospect-active-inverse/results.json).


## Reteste de ativação automática — 27/11/2026

**Aprovado:** cliente de teste Teste Vintequadrodoonze (b012b890-102e-4bb0-b373-d8ee3e05e2f5), inicialmente Prospect com RG frente/verso aprovado e Compliance Pendente, passou automaticamente a Ativo ao salvar Compliance OK. Histórico: mudança automática em 15:26:48 (America/Sao_Paulo). Recarga confirmou persistência. Em seguida, Compliance Pendente manteve Ativo, inclusive após recarga. Final: Ativo / OK / RG aprovado.

Encerra a pendência da rodada anterior para a ordem **documento já aprovado → Compliance OK**. Não certifica a ordem inversa nem todos os ramos de bloqueio. Sem edição manual do status, alteração de código ou nova publicação. Autoria humana dos eventos de Compliance segue pendente; evento automático pode ter autoria de sistema.

[Evidências](evidence/qa-2026-11-27-prospect-active/results.json).


## Entrega de 27/11 — Compliance/PEP e parcelas de Dívidas

Publicado em homologação: Admin **qa-20261127-compliance-debts-c8645df8fb20**. HTML público conferido por SHA-256. Portal sem alteração nesta rodada.

- **Compliance/PEP:** card canônico e PUT integrados; não exige alerta legado. Situação, classificação PEP, cargo, órgão, período e observação. Validação condicional antes do envio e atualização das seções após salvar. Reteste com cliente fictício: Titular/OK e Relacionado/Alerta gravados; persistência após recarregar; cadastro final OK/Não é PEP. Bloqueado sem observação rejeitado no frontend. Não certifica a transição Prospect → Ativo com aprovação documental.
- **Dívidas:** criação e atualização das parcelas, leitura na tabela e no detalhe, próximo vencimento no resumo, histórico. Teste fictício: parcela 1/10 → 2/10, vencimento 01/12/2026 → 01/01/2027, saldo zero. Recarregamento confirmou persistência. Registro QA mantido para reteste, sem operação de carteira/cobrança. Dívida cancelada não pode ser editada; principal/parcela zero bloqueados localmente.
- **Figma preservado:** taxas mensal e anual, modo e dados do boleto permanecem presentes, mas indisponíveis onde não há contrato HTTP compatível. Não foi inventada conversão de taxa nem correspondência Suspensa/Cancelada.
- **Backend:** nome do autor ausente no histórico de Compliance; completar contrato de taxas/modo/boleto e esclarecer status/data manual/catálogo de tipos. [Nota pronta](NOTA-BACKEND-COMPLIANCE-DIVIDAS-2026-11-27.md).
- **Qualidade:** 25 testes direcionados, lint, build e diff dos fontes aprovados; revisão visual no publicado. [Evidências](evidence/qa-2026-11-27-compliance-debts/results.json).
- Inventário histórico: **279 estados, 277 prontos, 2 em revalidação, 0 em implementação/ajuste; 100% com implementação existente**. Não significa homologação integral; a integração de Compliance adicional não aumenta artificialmente o inventário.


Admin e portal publicados com integração canônica de Arquivo único, histórico específico de solicitações, apresentação de empréstimos e dados reais nos cards existentes da Home. Reteste Nível 3: quatro operações, seis PDFs válidos, históricos, leitura/filtro de comunicados e carteiras zeradas. [Resultados e limites atuais](QA-2026-11-25-REVALIDACAO-18.md). Usuário decidiu manter exatamente o Figma: nenhuma linha extra de documento e nenhum fluxo removido.

Marco 4 permanece separado de pendências de frontend (editor Compliance/PEP e parcelas de Dívidas). Histórico antigo da SOL-2026-00004 ainda não permite confirmar status inicial/anterior; autoria foi comprovada. Panorama da base histórica: 279 estados, 277 prontos no frontend, 2 em revalidação, 0 sem implementação; 100% de implementação existente **não significa homologação integral ou encerramento das novas integrações**. Registros abaixo são históricos.

## Atualização de 25/11 — rodada dos 18 estados

## Publicação atual — revisão visual de 25/11

Admin e portal publicados; conferência de Home zerada, mostrar/ocultar saldos, Contratos sem registros e LG07 empilhado aprovada. Limites de nível e integrações permanecem separados. [Releases, capturas e verificações](evidence/qa-2026-11-25-visual14/publication/results.json). Os registros abaixo são históricos.


Quatro estados encerrados: oferta (2), documentos Brasil e atividade trabalhista/PEP. Restam 14 em revalidação. [Evidências e dependências atuais](QA-2026-11-25-REVALIDACAO-18.md). O contrato publicado de PEP/compliance supera cobranças antigas; editor Admin ainda precisa integração e confirmação dos valores aceitos.

Atualização 25/11, 15h43: aprovação conjunta e Arquivo único retestados no publicado. Corrigida apresentação/restauração de SingleFile no portal; retomada sem reupload validada. [Resultado e dependências atuais](QA-2026-11-25-RETESTE-ERIC.md). Panorama: 279 estados, 261 prontos, 18 em revalidação, 0 sem implementação; 100% de implementação existente, sem equivaler a homologação integral.

Atualização 25/11, 15h33: Home zerada da nova conta aprovada; frente/verso persistidos após recarga e downloads idênticos aos originais. Evidência: [Reteste atual](QA-2026-11-25-RETESTE-ERIC.md). Panorama: 279 estados, 260 prontos, 19 em revalidação, 0 ajustes sem implementação; 100% de implementação existente, sem equivaler a homologação integral.

# Checklist único — telas do Figma e integração

## Publicação e reteste do retorno Éric — 25/11/2026

Admin e portal publicados por release direta dos builds validados. [Resultado atual e mensagem separada para o backend](QA-2026-11-25-RETESTE-ERIC.md). Confirmados zeros sem bens/capital, expansão independente, auditoria real de solicitações, Contratos sem registros e navegação de cinco passos sem envio. Documentos completos, compliance, SMS secundário e Home com quatro zeros continuam em revalidação. 490 testes Admin e 572 Portal aprovados; lint/build aprovados. Nenhum commit/push nesta entrega.


## Retorno do Éric — correções de 25/11/2026

[Correções por item, validações e dependências](QA-2026-11-25-RETESTE-ERIC.md). Alterações locais em cadastro, PEP, celulares, documentos, Contratos, solicitação de investimento e estados vazios das carteiras. Esta rodada ainda não está publicada nem homologada integralmente. O retorno reabre oito estados existentes: inventário histórico com **279 estados, 258 prontos, 21 em revalidação e 0 sem implementação existente**. Os novos nós de compliance citados pelo Éric não fazem parte dessa base histórica e continuam pendentes; 100% de implementação existente da base não significa que todas as novas exigências estão entregues.

## Publicação do complemento de empréstimos — 24/11/2026

Publicado em homologação: `8951dd1`; [pipeline concluído](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/45468559340). Testes, lint e build remotos aprovados. Arquivo novo de LoanPage confirmado no domínio publicado. Navegador: controle de Nível 3 preservado; retorno à Home e saldos conferidos. Reteste do detalhe com documentos reais ainda depende de conta elegível. [Evidências](evidence/qa-2026-11-24-revalidation13/results.json). Nenhum dos 13 frames completos promovido por este smoke.

## Complemento frontend dos 13 estados — 24/11/2026

[Implementação e mensagens separadas para backend/Éric](COMPLEMENTO-FRONTEND-13-MENSAGENS.md). Detalhe de empréstimo ligado aos GETs de documentos, URL temporária e histórico; status em português; isolamento entre rota/sessão e erros por seção. 14 testes de ciclo de vida adicionados. Prévia visual fictícia desktop/mobile removida ao terminar. Reteste integrado permanece dependente de conta Nível 3 com documentos; não foi aprovada uma solicitação nem simulado upload.

Mantidos 279 estados: 266 prontos, 13 em revalidação, 0 em ajustes visuais, 100% de implementação existente. O complemento não encerra os frames completos. Nenhuma mudança na mensagem já enviada sobre item 68.

## Revalidação dos 13 estados — 24/11/2026, rodada complementar

[Lista exata por estado e responsável](REVALIDACAO-13-DEPENDENCIAS.md) · [Evidências](evidence/qa-2026-11-24-revalidation13/results.json).

Nenhum estado completo liberado nesta rodada: permanecem 3 definições do Éric, 5 fluxos de empréstimo, 3 variantes de contrato e 2 Homes completas. Figma e OpenAPI atual reconsultados. Conta publicada continua bloqueada no Nível 3; Home tem gráficos indisponíveis e Comunicação exige Nível 2. Detalhe real de contrato carrega dados básicos, mas não projeções/aplicativo.

Correção do diagnóstico anterior: conta Nível 3 e publicação do backend não bastam; há adaptadores de integração frontend ainda não conectados em contratos/ofertas. Dependências HTTP, massa e trabalho frontend discriminados no registro. Item 68 continua encerrado apenas para saldos. Panorama preservado: 279 / 266 prontos / 13 em revalidação / 0 em ajustes visuais; 100% com implementação existente, sem aprovação integrada geral. Sem código alterado nem novo deploy.

## Item 68 — complemento publicado com saldos zero, 24/11/2026

**Encerrado no escopo dos saldos solicitado por Éric.** Na conta autenticada pelo usuário, Depósito e Strategy exibiram R$ 0,00, Patrimônio e Total R$ 850.000,00. Carregamento comum, mostrar/ocultar conjunto e recarga aprovados no domínio de homologação. Combinado ao teste anterior com Strategy positiva, confirma os três critérios do item 68.

[Capturas e resultado](evidence/qa-2026-11-24-item68-zero/results.json). A conta tem patrimônio declarado: não é uma validação do estado completo de conta nova com quatro zeros. Gráficos e Comunicação mantêm dependências próprias. Nenhum código ou saldo alterado; mensagem enviada ao Éric preservada. Panorama: 279 estados, 266 prontos, 13 em revalidação, 0 em ajustes; 100% com implementação existente, sem aprovação integrada geral.

## Cadastro e item 68 — reteste publicado em 24/11/2026

Portal `d2b3fbb` publicado; pipeline 45460807451 concluído com sucesso. [Resposta curta para Éric](RESPOSTA-ERIC-CADASTRO-ITEM68.md) · [Evidências e capturas](evidence/qa-2026-11-24-cadastro-item68/results.json).

- Cadastro: fechamento não reproduzido ao preencher nome em homologação (Codex/Edge) e local. Repetido após publicação no Codex. Sem alteração especulativa no cadastro e sem afirmar causa/correção; criação completa e SMS não fazem parte deste reteste.
- Item 68: erros da consulta operacional de carteiras isolados dos cards alimentados por Home. Conferidos carregamento comum, ocultar/revelar juntos e Total incluindo Strategy no ambiente publicado. Zeros cobertos por testes automatizados; conta zerada ainda não retestada nesta rodada publicada. Gráficos e Home completa mantêm suas dependências anteriores.
- 555 testes Portal, lint, build e diff dos arquivos alterados aprovados. Whitespace preexistente em PRODUCT.md preservado fora do commit. Item 133 já publicado e retestado na rodada anterior.
- Panorama mantido: 279 estados, 266 prontos, 13 em revalidação, 0 em implementação/ajustes; 100% com implementação existente, sem homologação integrada geral.

## Revisão dos 30 estados — 24/11/2026

Correções publicadas: Admin `7e4e948` ([pipeline](https://github.com/Statregy-Analytics/strategy-control/actions/runs/45420022873)) e Portal `2ba1c5e` ([pipeline](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/45420040169)). Ambos concluídos com sucesso. Smoke publicado: colunas da Strategy, quatro áreas de documentos e controle do histórico de aportes. [Três definições para Éric e mensagem pronta](REVISAO-ERIC-DEFINICOES-FIGMA.md).

Revisados os 30 estados: 17 liberados no frontend e 13 permanecem em revalidação. Panorama atual: **279 estados, 266 prontos, 13 em revalidação, 0 em implementação/ajustes; 100% com implementação existente**, sem homologação integrada geral. Esta seção substitui os totais históricos abaixo.

[Resultados por frame e capturas](evidence/qa-2026-11-24-review30/results.json). Correções em contratos, carteiras e aportes do portal. 489 testes Admin e 553 Portal aprovados. Pendências: três definições do designer, cinco fluxos de empréstimo bloqueados por Nível 3, três variantes de contrato com aplicativo/projeções pendentes e duas Homes sem dados completos para comparação. Prévia fictícia não equivale a integração.


## Implementação das telas restantes — 24/11/2026

Publicado em homologação: `60997c5` e `8e289dd`, [pipeline concluído](https://github.com/Statregy-Analytics/strategy-control/actions/runs/45412663258). Abertura das três telas e índice do comunicado conferidos no ambiente publicado. 488 testes locais, lint/build e diff dos fontes aprovados.

Prioridade atual do usuário: completar as telas existentes no Figma e revisar depois. CT12 e editores CO04/CO05 implementados; [evidências e limites](evidence/qa-2026-11-24-figma-screens/results.json). Agora todas as 279 telas/estados têm implementação existente: 249 prontos e 30 aguardando revisão, 0 sem implementação. **100% de existência de frontend não significa 100% de fidelidade aprovada nem integração liberada.**

- CT12 disponível em Contrato → Motores e Operações → Adicionar operação; formulário e seleção LONG/SHORT. Registro indisponível até integração HTTP.
- Insight/Comunicado: blocos de texto, títulos, imagem, vídeo, documento e link; mover/remover, prévia e índice automático H2/H3. Arquivos ficam na prévia local; a gravação editorial não foi inventada.
- Controles complementares de blocos e posição da abertura CT12 entram na revisão posterior. Nenhum comunicado publicado e nenhuma operação financeira enviada.


## Integrações de contratos publicadas — 24/11/2026

[Entrega, mensagem e bloqueios atuais](QA-2026-11-24-CONTRACT-INTEGRATIONS.md) · [Reteste publicado](evidence/qa-2026-11-24-contract-integrations/results.json) · [Somente acréscimos visuais para Éric](../output/pdf/Eric-Acrescimos-para-o-Figma.pdf).

- Publicado `ede7498`, pipeline 45405391459 concluído. Upload multipart por tipo, lista e visualização do arquivo fictício persistido conferidos em homologação.
- Inclusão de participante integrada ao POST existente, com contribuições, índice, senha e solicitação vinculada. Preparação de Éric/Strategy/BRL/R$ 1,00 conferida; não enviada porque capital/índice atuais estão indisponíveis. Data somente leitura. Sem nova movimentação financeira.
- Download direto falhou; visualização funciona. Causa ainda não comprovada, portanto não cadastrar como bug exclusivamente do backend.
- 484 testes, lint/build e diff dos fontes aprovados. Revisão desktop concluída; tentativa de viewport móvel não teve efeito e não conta como aprovação móvel.
- Mantidos 279 estados: 249 prontos, 27 em revalidação e 3 em ajuste; 98,9% com implementação existente, sem aprovação integrada geral.



## Complemento visual da Home — 24/11/2026

Detalhes Disponível/Reservado e Em contratos/Parado removidos da área abaixo dos valores dos cards. Agora usam o q-tooltip existente sobre o valor, com acesso por teclado e sem conteúdo/tabstop quando os saldos estão ocultos ou o bloco indisponível. Não altera saldos da API, layout, campos nem ações. 553 testes, lint/build e diff do commit aprovados. Publicado e retestado em homologação: cards sem lista, tooltip por foco e ocultação sem vazamento de detalhes; [evidências e limites](evidence/qa-2026-11-24-home68-tooltip/results.json). Não promove aprovação integral dos frames da Home.

## Reteste dos itens 68 e 133 — 24/11/2026

[Entrega e limites dos testes](QA-2026-11-24-ITENS-68-133.md) · [Evidências](evidence/qa-2026-11-24-home68-cancel133/results.json).

- Item 68 integrado e publicado: Depósito, Strategy, Patrimônio e Total leem `GET /client/home.wallets`, na moeda principal, sem soma ou conversão no front. Zeros reais preservados. Formulários de movimentação mantêm os saldos operacionais na moeda original.
- Éric: quatro valores e ocultar/exibir conferidos no navegador publicado. Cláudio: valores conferidos na API nesta rodada, sem login no navegador. Total em 390px corrigido e retestado publicado, sem overflow horizontal. Zero, indisponibilidade e falhas independentes testados automaticamente.
- Item 133: cancelada apenas a solicitação fictícia própria SOL-2026-00003. Motivo obrigatório, status persistido, contadores, filtro Canceladas e ações desabilitadas conferidos. Nenhum contrato criado nem movimentação financeira executada; não exigiu alteração no Admin.
- Histórico da solicitação continua indisponível no detalhe (DTO sem `history`); motivo aparece na lista. Gráficos/posição/rendimento da Home não foram liberados nem aprovados por esta correção de saldos. Sem novo bloqueio de API demonstrado nos quatro cards ou no cancelamento.
- Portal publicado nos commits `793a55c` e `83ca74d`; 553 testes, lint, build e auditoria aprovados. [Deploy final](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/45400104889) concluído. Evidência por hash dos assets em `publication.json`.

## Reteste após confirmação de publicação — 19/11/2026

PRs #244 e #245: **merge e publicação confirmados pelo usuário a partir do retorno do backend**. Esta atualização substitui a pendência de merge das seções históricas abaixo; não comprova SHA remoto nem deploy do frontend.

- [Documento para Éric com capturas e revisão de design](../output/pdf/Revisao-Eric-PR244-PR245.pdf).
- [Resultados, testes e limites da rodada](evidence/qa-2026-11-19-backend-alignment/post-publication/results.json).
- Persistência bancária pelo Admin comprovada: criar em USD, reabrir, alterar tipo mantendo USD, limpar moeda e reabrir sem moeda. Registro fictício arquivado e ausência na listagem confirmada após correção de frontend.
- Corrigida listagem de contas arquivadas. 77 testes direcionados aprovados; verificação bancária após correção 11/11, lint/build Admin e diff dos arquivos alterados aprovados.
- Totais, histórico, Strategy e Nível 1 2/3 recapturados. Não homologados: efeitos financeiros, transição 3/3, persistência pelo portal e erros 400/409/503. Troca de abas bancárias do portal exigiu reload; cenário permanece em revalidação, sem classificá-lo como erro de backend.
- Nenhuma movimentação financeira, commit ou deploy do frontend nesta rodada. O documento está finalizado para revisão de design, sem afirmar homologação integral.

## Adequação ao retorno do backend — 19/11/2026

Reteste antes do documento para Éric: [resultados observados, correção visual e bloqueios restantes](evidence/qa-2026-11-19-backend-alignment/retest-before-eric.json). A sessão Client voltou a carregar após reload; a edição bancária e o progresso 2/3 foram observados, sem homologar gravações.

Índice da entrega: [cenários e dependências dos PRs #244/#245](MILESTONE-3-MANUAL-TEST-CHECKLIST.md#adequação-aos-prs-244-e-245--19112026) · [evidências e limites](evidence/qa-2026-11-19-backend-alignment/results.json).

Novas rotas de carteiras integradas sem alterar a composição por tipo do Figma; totais e lista carregam independentemente. Moeda bancária preservada na edição; contas antigas sem moeda continuam elegíveis. Transferências respeitam as ações disponíveis; histórico incorpora os novos detalhes e patrimônio. Portal exige cadastro completo no progresso do Nível 1 e senha de seis dígitos na transferência. Não houve deploy nem confirmação remota do merge nesta entrega.

O retorno informa **#244 e #245 aguardando merge**. Leituras novas funcionaram no backend do ambiente local, o que não confirma a publicação nos demais ambientes. Persistência e efeitos financeiros continuam pendentes de versão publicada, sessão Client vinculada e dados controlados. PRs #240–243 foram informados como mergeados; os retestes de contratos permanecem no checklist, sem aprovação por inferência.

Panorama preservado: **279 estados; 258 prontos no frontend, 8 em revalidação e 13 em implementação/ajuste. Implementação existente: 266/279 (95,3%)**, sem homologação integrada concluída. Overrides recebem evidência complementar somente para a composição Strategy observada; nenhum frame foi promovido apenas pelo comunicado.


Atualização: 18/11/2026. Este é o índice desta revisão ampla. Evidências anteriores continuam nos documentos vinculados; uma tela existente não é automaticamente considerada revalidada nesta rodada.

<!-- frontend-progress:start -->
## Panorama atual do frontend

Atualizado em 2026-12-29. Contagem por **telas e estados independentes do Figma**, com peso igual; não é estimativa de horas. Agrupamentos/conexões e molduras sem estado próprio foram excluídos. EC01 é uma moldura, conforme esclarecimento do Éric; MD06 continua contado. Novos frames/estados das devolutivas de dezembro estão registrados separadamente da base histórica; consultar a data e a evidência de cada lote.

| Situação | Quantidade |
| --- | ---: |
| Total inventariado | **307** |
| Prontas no frontend | **305** |
| Implementadas, aguardando revalidação/comparação completa | **2** |
| Ainda exigem implementação, complemento ou correção | **0** |
| Com implementação existente (prontas + revalidação) | **307 / 307 (100,0%)** |

**Para encerrar o front faltam 0 itens de implementação/ajuste e 2 de revalidação.** “Pronto no frontend” não significa fluxo integrado liberado: dependências de backend/designer podem afetar também telas prontas. Os números não classificam toda pendência como tela nova nem como problema de API. Os estados pendentes e os responsáveis pelo desbloqueio estão identificados individualmente no progresso atual; não devem ser interpretados automaticamente como ajustes de código.

Fonte por frame: [progresso atual](FRONTEND-PROGRESS.json). A base anterior permanece histórica; [atualizações com evidências](FRONTEND-PROGRESS-OVERRIDES.json) registram cada mudança. Ao finalizar **cada entrega**, atualizar os IDs comprovados, executar `node scripts/frontend-progress.mjs` e informar este panorama na resposta final.
<!-- frontend-progress:end -->








## Entrega 19/11 — solicitação integrada e três estados encerrados

**Publicado: portal `af63719`, [CI/deploy 44617029053](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44617029053), sucesso.** Os dois chunks da integração conferidos por SHA256 contra o build isolado. Não houve mudança de template/CSS nem criação de campo ou ação. As composições aprovadas foram preservadas.

- [x] `1:37994`: removido o bloqueio local de envio. O formulário existente consulta BRL no catálogo e envia objetivo, período, modalidade, valores inicial/mensal, moeda, ativos e regiões. Aplicação Única → `SinglePayment`, Recorrente → `Recurring`, Híbrida → `Hybrid`; os rótulos do Figma continuam na tela. Valor recorrente não é enviado como aporte inicial.
- [x] Sessão, idempotência e autenticação pelos serviços existentes. Fechar/desmontar o formulário ou trocar sessão durante a consulta do catálogo impede o envio seguinte. Catálogo sem ID de BRL, falha ou resposta sem ID não mostram sucesso. Dados do envio são copiados antes da consulta; respostas editadas depois não alteram o payload em andamento.
- [x] Navegador: validações progressivas, zero bloqueando avanço, nova solicitação em branco, cinco etapas, estado de envio, falha sem falso sucesso, confirmação e retorno à lista. Híbrida exercitada localmente contra API HML; Recorrente e Única no portal publicado. **A leitura posterior confirmou exatamente uma solicitação de cada modalidade**, com moeda, valores, ativos e região corretos. São pedidos fictícios, sem aplicação de capital/contratação financeira.
- [x] A primeira tentativa com modalidade em português recebeu `400 contract_request.modality_invalid`; o mapeamento foi corrigido no frontend e o cenário foi reexecutado com sucesso. Não continua como pendência do backend. O Swagger ainda pode documentar os valores aceitos, sem bloquear este fluxo.
- [x] `1:73288` e `1:73602`: resumo do perfil Cinza/Aurora revalidado no portal publicado. Alternância Dados Pessoais/Contas Bancárias, paginação das sessões e retorno, abertura/fechamento do compartilhamento e menu de idioma conferidos. Tema original restaurado; nenhuma sessão encerrada ou preferência de idioma/moeda alterada. Não foi aprovado o download de compartilhamento quando faltam indicadores, nem os outros frames da Home por inferência.
- [x] **536 testes** aprovados, incluindo 12 direcionados ao envio/navegação; lint, build e auditoria aprovados em snapshot isolado. O CI também concluiu os checks e a ativação. Trabalho não relacionado nos worktrees permaneceu fora do commit.

### O que continua aberto — sem confundir dependências

| Responsável / natureza | Estados | Pendência real |
| --- | --- | --- |
| Designer | LG07 `1484:82147`, EC01 `1484:86740`, CO06 `1484:97530` | Resolver “Ao Lado” versus prancha empilhada; confirmar a prancha vazia EC01; definir origem do índice H2/H3 de relatório. Sem novo erro HTTP comprovado nesses pontos. |
| Designer + complemento de front | CT12 `1484:73658`, CO04 `1484:96882`, CO05 `1484:97193` | Posição/gatilho de Adicionar operação e estados dos controles internos do editor ainda faltam. Continuam sendo os três ajustes, sem botão/menu inventado. |
| Massa de teste / integração | `1:50960`, `1:51347`, `1:51728`, `1:52034`, `1:54617` | Conta disponível está no Nível 0; a área exige Nível 3. Falta percorrer o fluxo com conta elegível. Não classificar isso como bug de backend ou mudar a liberação no front. Telas por etapas aprovadas permanecem como estão. |
| Front: comparação e adapters por concluir | `1:45691`, `1:46764`, `1:48631`, `1:50141`, `1:68461`, `1:68794` | Continua a comparação integral das composições de detalhes/Home, incluindo estados positivos e integração das projeções. Não foram encerrados por testes de outro componente ou pela aprovação do resumo do perfil. |
| API/projeções a confirmar no fluxo integrado | Detalhes/Home acima | Métricas/séries indisponíveis, callbacks de destino/exportação e origem do App precisam de confirmação e ligação por cenário. Não declarar rotas ausentes nem pedir campos novos só por falta de adapter no frontend. |

**Panorama: 279 estados; 262 prontos (93,9%), 14 em revalidação e 3 ajustes. Implementação existente: 276/279 (98,9%).** Os três encerramentos reduzem a revalidação de 17 para 14; o percentual de implementação existente permanece porque esses estados já tinham composição. As 13 superfícies sem referência continuam separadas para avaliação de Éric. Isso não encerra a homologação integrada dos demais cenários.

[Resultados](evidence/qa-2026-11-19-contract-request/results.json) · [Leitura das três solicitações](evidence/qa-2026-11-19-contract-request/api-readback.json) · [Contrato HTTP e modalidades](evidence/qa-2026-11-19-contract-request/api-contract.json) · [Publicação](evidence/qa-2026-11-19-contract-request/publication.json) · [Sucesso publicado](evidence/qa-2026-11-19-contract-request/request-success-hml-recurring.png).

## Entrega 19/11 — revalidação dos 17 estados e responsividade

**Publicado no portal: `c73ec93` (inclui `5864d03`), [CI/deploy 44613402397](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44613402397), sucesso.** Três arquivos CSS da publicação conferidos por SHA256 contra o build isolado. Nenhum campo, ação ou composição desktop aprovado foi acrescentado ou substituído.

- [x] Corrigido popover do participante: regra de largura não sobrepõe mais o limite calculado pelo Quasar. Em viewport 390 px, borda direita passou de 399 para 378 px (largura útil 378), preservando rolagem interna, dados e Escape.
- [x] Corrigido estouro horizontal da Home em tablet: cabeçalho permite quebra entre 600–1023 px, valores dos cards quebram dentro da área disponível e a grade da Home respeita o contêiner nessa faixa. Medida real local 763 px: conteúdo e clientWidth de 751 px. Regras desktop acima de 1023 px preservadas.
- [x] Componentes reais do contrato testados em prévia temporária: variantes separada, agrupada e App; séries positivas, comparação e período; seis donuts; estados vazio e indisponível; participante com nome extenso; abertura/Escape; ativos vazios e PDF desabilitado sem integração. Prévia arquivada como texto e removida do projeto, sem mocks na aplicação publicada.
- [x] Consulta real de Home e resumo do perfil; alternância dos temas Cinza/Aurora e restauração do tema original. Home publicada conferida a 390 px, `clientWidth = scrollWidth = 378`. Não houve operação financeira nem envio de solicitação de empréstimo.
- [x] **529 testes**, lint, build e auditoria aprovados em snapshot isolado contendo somente os commits desta entrega. O CI também concluiu verificações, upload e ativação; auditoria preservada. Alterações locais de outras frentes não foram publicadas nestes commits.

### Resultado por grupo dos 17 estados

| Estados | Resultado e o que ainda falta |
| --- | --- |
| LG07 `1484:82147` | Permanece a dúvida de “Ao Lado” versus tabelas empilhadas do frame. Não foi alterada a composição por suposição; falta decisão do designer e comparação integral. |
| EC01 `1484:86740` | Referência anterior é uma prancha vazia; designer precisa confirmar enquadramento do estado. Não foi criada tela vazia no produto. |
| CO06 `1484:97530` | Composição e anexos têm evidência anterior. Origem do índice H2/H3 continua indefinida; sem novo teste de navegador nesta rodada. |
| Oferta `1:37994` | Continua pendente definir estado selecionado do valor e completar adapter de solicitação a partir do endpoint existente. Não é ausência comprovada de rota na API. |
| Contratos `1:45691`, `1:46764`, `1:48631`, `1:50141` | Avançaram os testes locais dos componentes e foi corrigido o popover. Comparação integral, callbacks reais de exportação/destino, origem aprovada do App e projeções integradas continuam em aberto. Não foram promovidos por teste parcial. |
| Empréstimos `1:50960`, `1:51347`, `1:51728`, `1:52034`, `1:54617` | Mantido o fluxo por etapas aprovado. Sessão real do Éric consta no Nível 0 e exibe bloqueio de Nível 3; sem massa elegível, os estados integrados desses cinco frames não foram percorridos. Isso é limite de teste, sem novo defeito de API comprovado. |
| Home/resumo `1:68461`, `1:68794`, `1:73288`, `1:73602` | Temas e consultas reais conferidos; responsividade corrigida. Comparação integral dos clones, gráficos positivos e conteúdo restrito por nível ainda não encerrada. A aprovação anterior da composição foi preservada. |

**Panorama mantido: 279 estados; 259 prontos, 17 em revalidação e 3 em implementação/ajuste. Implementação existente: 276/279 (98,9%); prontos: 92,8%.** Correções parciais e testes de código não promovem um frame inteiro. As 13 superfícies sem referência permanecem para avaliação do Éric. Não é homologação integrada concluída.

[Matriz dos 17 e limites por frame](evidence/qa-2026-11-19-review17/matrix.json) · [Testes e resultados](evidence/qa-2026-11-19-review17/results.json) · [Publicação e hashes](evidence/qa-2026-11-19-review17/publication.json) · [Home publicada em 390 px](evidence/qa-2026-11-19-review17/home-published.png) · [Popover corrigido](evidence/qa-2026-11-19-review17/participant-mobile-fixed.png).

## Esclarecimentos de escopo — 19/11/2026

Esta seção atualiza a classificação da revisão dos nove ajustes abaixo; a revisão anterior permanece como histórico.

- **Área do Cliente:** usuário confirmou que as telas estão validadas e devem permanecer como estão, com empréstimos por etapas. Os cinco frames `1:50960`, `1:51347`, `1:51728`, `1:52034` e `1:54617` passam de ajuste para revalidação da implementação existente. Não serão criadas novas páginas de detalhe, formulários ou exigências de documentos por interpretação dos storyboards. Não se afirma novo teste de navegador nem aprovação integrada da API.
- **Criar Novo Conteúdo:** entrada `1484:96184` → CO03 → editor `1484:96882` já conectada no código. Conferidos diálogo de seleção, habilitação de Continuar e navegação com o tipo escolhido. Essa ação é diferente do “+” interno entre blocos citado pelo editor para inserir mídia. Os estados abertos de inserção e H2/H3 continuam sem definição; nenhum menu novo foi inventado.
- **CT12:** botão `1484:69938`, “Adicionar operação”, registrado como candidato. Usuário confirmará com Éric a posição e o vínculo. A ação não foi encaixada arbitrariamente.
- **Limite desta rodada:** apenas revisão de código e atualização documental; aplicação preservada, sem novo teste de navegador ou deploy. Treze superfícies sem referência permanecem para avaliação do Éric.

[Decisões e evidências](evidence/qa-2026-11-19-scope-clarification/results.json).

## Entrega 19/11 — revisão dos nove ajustes e CEP japonês

**Publicado: portal `b903657`, [CI/deploy 44606506188](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44606506188), concluído e conferido.** A revisão não confirmou nove ajustes independentes de designer/backend. O CEP japonês foi implementado. Os outros oito continuam abertos com definições específicas, listadas na matriz; não foi criado menu, gatilho ou fluxo de edição para preencher uma lacuna do desenho.

- [x] `37:27382`: código postal japonês preenche **apenas Província e Cidade ou distrito**, usando os campos existentes. Normaliza sete dígitos, hífen e teclado japonês; preserva zeros iniciais, rua e complemento. Erros permitem preenchimento manual. Respostas antigas, saída/troca de variação e edições feitas durante a consulta são protegidas.
- [x] Base nacional oficial Japan Post de **30/10/2026**: 124.527 registros de origem, 120.721 códigos postais, 1.892 municípios e 47 províncias. Os 134 códigos com mais de um município não escolhem o primeiro resultado. Não foram incluídos códigos especiais de estabelecimentos; nesses casos o usuário mantém o preenchimento manual.
- [x] Dados estáticos versionados servidos pelo próprio frontend, carregando catálogo e uma parte por prefixo. Nenhuma consulta com código completo é enviada a fornecedor externo; sem credenciais nem alteração do payload do endereço. Gerador reproduzível e SHA256 de origem documentados, sem nova dependência de biblioteca ou endpoint de backend.
- [x] Navegador local com os componentes reais e os JSON reais: Tóquio, Hokkaido/zero inicial, teclado japonês, código não encontrado, código ambíguo e dados manuais preservados. Não foi criado servidor/store de API fake. Prévia arquivada somente como texto e removida antes do build.
- [x] Mobile 390 px: documento e clientWidth de 378 px, nenhuma rolagem horizontal externa nem imagem ausente. A composição do Figma foi preservada; nenhum campo ou ação novo.
- [x] **529 testes** passaram na cópia isolada do commit, incluindo nove novos cenários e a regressão brasileira. Falha de transporte, concorrência e resposta inválida foram testadas por código; não se afirma teste de erro HTTP no navegador. Lint, build, auditoria e diff do commit aprovados. O CI repetiu auditoria/lint/testes/build e concluiu upload/ativação. Código da consulta publicado conferido e os 102 arquivos de dados comparados por SHA256.
- [ ] **Persistência integrada:** não foi alterado o país de residência de uma conta para testar. A consulta visual positiva foi local; gravação integrada de uma conta de residência Japão continua fora do teste executado.

### O que impede concluir os outros oito

| Estado | Pendência concreta |
| --- | --- |
| CT12 `1484:73658` | CT11 reconsultado continua sem ação para abrir o modal. Designer precisa indicar o gatilho e estado de abertura; API operacional deve ser confirmada. Não publicar rota solta ou criar botão. |
| CO04 `1484:96882` e CO05 `1484:97193` | O texto do Figma manda escolher mídia no botão “+”, mas os estados abertos desse menu e dos controles H2/H3 não estão nos frames recuperados. Falta desenho dos controles e contrato editorial; textarea não foi aprovado como editor completo. |
| Detalhes de empréstimos `1:50960`, `1:51347`, `1:51728`, `1:52034` | Status “Ativo” aparece junto de formulários/etapas de solicitação. Confirmar se são consulta ou edição e como funcionam as ações. A composição ainda precisa de front após essa definição. GET de empréstimos/detalhe já existe e o DTO contém `collateral`; não se pede nova listagem nem se declara todo o campo ausente. Falta confirmar mapeamento comercial, estágios e ofertas. |
| Automóvel `1:54617` | Continua com título de imóvel e upload de IPTU/metragem. A mesma mistura aparece na documentação do detalhe de automóvel. Confirmar documentos/título antes de exigir arquivos de imóvel ou criar outros campos. |

Os oito continuam em **implementação/ajuste**, sem exclusão do denominador para aumentar o percentual. Definições solicitadas ao usuário: consulta versus edição e links dos estados abertos de editor/gatilho CT12; nenhuma resposta foi presumida.

Panorama após esta correção: **279 telas/estados; 259 prontos (92,8%), 12 em revalidação e 8 em implementação/ajuste. Implementação existente: 271/279 (97,1%).** As 13 superfícies sem referência permanecem para avaliação do Éric, nenhuma nova. Isso não equivale a homologação integrada concluída.

[Matriz dos nove](evidence/qa-2026-11-19-nine-adjustments/review-matrix.json) · [Resultados e limites](evidence/qa-2026-11-19-nine-adjustments/results.json) · [Referências recuperadas](evidence/qa-2026-11-19-nine-adjustments/references.json) · [Campos atuais de empréstimos](evidence/qa-2026-11-19-nine-adjustments/loan-api-fields.json) · [Publicação e hashes](evidence/qa-2026-11-19-nine-adjustments/publication.json) · [Base postal e origem](evidence/qa-2026-11-19-nine-adjustments/postal-manifest.json) · [Desktop local](evidence/qa-2026-11-19-nine-adjustments/japanese-postal-desktop.jpg) · [Mobile local](evidence/qa-2026-11-19-nine-adjustments/japanese-postal-mobile.jpg).

## Entrega 19/11 — composição dos detalhes de contratos do cliente

Portal **f95bc72** (composição `a4b00eb`, encaixe App `2c040f7`). [Publicação 44540551348](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44540551348) concluída. Os quatro estados `1:45691`, `1:46764`, `1:48631` e `1:50141` receberam implementação de apresentação e passam de **ajuste** para **revalidação**. **Nenhum novo frame foi marcado pronto**, porque falta conferência no navegador.

- [x] Composição ligada à rota existente: nome do contrato, Visão Geral, Análise Gráfica, Operações, Dividend Yield, Aportes, aplicativo, resumo e acesso à Área Perfil › Contratos e Termos. Reutilizados TitlePage, Quasar, ApexCharts e o componente de Operações; sem campos ou ações fora do desenho. Consultas independentes de documentos/histórico e suas proteções de sessão continuam preservadas.
- [x] Variante agrupada com barras e variante separada com seis donuts preparadas por propriedades, sem criar seletor de layout no produto. Unidade absoluta/percentual, períodos, comparação e segmentos usam séries fornecidas; ausência de séries desabilita o que não pode funcionar.
- [x] Aportes com histórico, origem/cotação fornecida e popover de participante. Não consulta clientes alheios, não cria retratos, IDs, níveis, percentuais ou aportes de exemplo. Variante App e modal de ativos preparados; exportação exige callback real, com falha/retry e proteção contra concorrência/troca de contrato.
- [x] Dividendos: opção de destino exige integração fornecida e resposta confirmada; sem mudança otimista nem sucesso fictício. Tooltip permite motivo mensal fornecido, com texto escapado. Falha mantém o destino anterior; resposta antiga não altera outro contrato.
- [x] Aplicativo: apenas origem HTTPS explicitamente aprovada, credenciais de URL rejeitadas e iframe restrito. Sem origem confirmada mostra indisponibilidade. A captura financeira usada pelo Figma como exemplo não foi incorporada ao produto; imagens de participantes permanecem dinâmicas.
- [x] Dezenove assets nativos baixados, incluindo variantes dos ícones selecionados. Arquivos publicados conferidos por SHA256; dimensões raiz dos SVGs preservadas. **Posições e geometria renderizada ainda não foram aprovadas.**
- [x] **520 testes** passaram na cópia isolada do commit, incluindo 13 novos de dados/estado/concorrência/segurança e as regressões do detalhe. Lint, build e auditoria passaram; auditoria permaneceu ativa. A revisão exata publicada também passou nos checks do CI, upload e ativação. Alterações locais das outras frentes não foram incluídas no commit do portal.
- [x] Leitura real da API com conta fictícia de homologação: lista/detalhe consultados, moeda e base individual mapeadas. Entrada e posição atual indisponíveis continuam “—”; capital global e resultado não preenchem métricas individuais nem rendimento dos últimos 12 meses.
- [ ] **Navegador — pendente real:** Computer Use foi interrompido por não confirmar a URL atual com segurança no Windows. Nenhuma nova interação foi enviada após a interrupção. Não foi validado o render desktop/mobile, a geometria dos assets, abertura dos diálogos, abas/teclado e navegação publicada desta composição. Testes de componentes por VM/reatividade não substituem esse reteste.
- [ ] **Integração ainda não ligada nesta rota:** séries, distribuição, próxima distribuição, rendimento de 12 meses, lucro acumulado, aportes/participantes, universo de ativos/PDF, destino dos dividendos e origem/provedor do aplicativo precisam de projeções/adapters confirmados. Não foi afirmada ausência de endpoints nem criada chamada HTTP presumida. Estado positivo, variantes e callbacks foram exercitados por testes de código; não houve operação financeira real.
- [ ] As quatro variantes de Home/perfil ainda aguardam comparação completa. LG07 “ao lado”, EC01 prancha vazia, índice H2/H3 e oferta com valores selecionados continuam individualizados nas pendências do designer. Os nove ajustes restantes não foram declarados concluídos por esta entrega.

**Panorama: 279 telas/estados; 258 prontos (92,5%), 12 em revalidação, 9 em implementação/ajuste. Implementação existente: 270/279 (96,8%).** O aumento corresponde aos quatro detalhes implementados; não significa homologação integrada nem aprovação visual. Permanecem **13 superfícies sem referência**, nenhuma criada nesta rodada.

[Testes e limites](evidence/qa-2026-11-19-contract-detail/results.json) · [Contextos completos](evidence/qa-2026-11-19-contract-detail/high-fidelity.json) · [Assets e verificação pendente de geometria](evidence/qa-2026-11-19-contract-detail/assets.json) · [Leitura real da API](evidence/qa-2026-11-19-contract-detail/api-read.json) · [Publicação e hashes](evidence/qa-2026-11-19-contract-detail/publication.json).

## Entrega 18/11 — revalidação dos 15: Comunicação e Operações de contrato

Portal **cd44246**. [Publicação 44395222107](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44395222107) concluída. **Três estados prontos:** Comunicação temas 2 e 3 (`1:72906`, `1:73097`) e Operações sem registro (`211:28821`). Esta rodada não conclui os 15 estados originais.

- [x] Comunicação: substituída composição divergente por layout comparado com os contextos completos dos dois temas: lista, miniatura opcional, categorias, datas, painel glass de filtros, controles de visualização e paginação. Cabeçalho com logo, máscara e ícones nativos; reutilizados componentes e HTTP existentes. Nenhum campo ou ação novo.
- [x] Filtros permanecem acessíveis durante loading/erro; aplicar/limpar protegidos durante consulta. Lista desconhecida difere de lista vazia confirmada. Publicador permanece indisponível, porque a API não fornece autor nem filtro por autor; imagens e autores não são inventados. Insights e Relatórios não são preenchidos com dados de Comunicados.
- [x] Local controlado: filtros, período, novos via teclado, aplicar/limpar, paginação, lista/card, abertura por Enter, loading, erro/retry, vazio, indisponível e falha/troca de miniatura. Componentes Vue/Quasar reais com props/callbacks; nenhum servidor/store de API fake. Imagens de exemplo e prévias removidas do produto antes do build.
- [x] Operações: removido JSON fictício; nove colunas e mensagem de vazio do Figma, sem ordenação/paginação extras. Zero e indisponível distintos. Consulta ausente não informa “Nenhuma operação”: mostra indisponibilidade. Cabeçalho de 40 px e seção de 301,94 px comparados; mobile usa rolagem somente na tabela.
- [x] Mobile de 390 px: corrigida sobreposição das abas e da navegação; sem rolagem horizontal externa. Ícones mantêm dimensões nativas, sem deformação pelo flex. Duas variantes de tema comparadas no navegador com screenshots do Figma.
- [x] **507 testes aprovados**, incluindo cinco novos cenários; lint, build, auditoria preservada e diff do commit passaram. CI passou auditoria, lint, testes, build, upload e ativação. Doze assets nativos publicados conferidos por SHA256 (onze desta pasta e a máscara de logo já existente).
- [x] **Publicação conferida:** menu atualizado e filtros de Comunicação funcionais, com bloqueio real de nível 0/exigência 2 preservado. Os estados positivos completos da lista foram testados localmente; não representam leitura integrada autorizada desta conta. Detalhe/retorno de contrato e mensagem de Operações indisponíveis conferidos sem operação financeira.
- [ ] **Front — quatro detalhes de contrato reclassificados para ajuste:** `1:45691`, `1:46764`, `1:48631` e `1:50141`. A rota atual é genérica e não implementa integralmente visão geral/performance, distribuição, dividendos/aportes, App/ativos e popover dos desenhos. Referências recuperadas e lacunas individualizadas na matriz; não atribuir todo esse trabalho à API nem aprovar os quatro pela navegação.
- [ ] **Revalidação restante:** quatro temas de Home/perfil (`1:68461`, `1:68794`, `1:73288`, `1:73602`) ainda sem comparação integral. Quatro pontos de designer permanecem explícitos: LG07 “ao lado” vs referência empilhada; EC01 prancha vazia; CO06 origem do índice H2/H3; oferta passo 3 sem estado selecionado dos valores. Não foram inventados desenhos para encerrá-los.
- [ ] **HTTP atual:** Comunicados não retorna capa/autor; não foi localizada consulta de operações de contrato no OpenAPI atual. Projeções financeiras completas continuam separadas dos ajustes visuais. Falhas/ausências da API não são convertidas em dados de exemplo.
- [ ] **Correção da pendência antiga de solicitação:** `POST /client/contracts/requests` **já existe**, assim como GET no cliente. O adapter do front ainda está indisponível e precisa mapear os campos e resolver `currencyId` pelo catálogo (`currencies[].id`). As referências antigas abaixo sobre ausência de POST foram superadas por esta conferência de 18/11; não pedir ao backend uma rota já existente. Ausência de enums e confirmação de mapeamento não equivalem a falha reproduzida de API.

Panorama: **279 estados: 258 prontos, 8 em revalidação, 13 em implementação/ajuste. Implementação existente 266/279 (95,3%); prontos 92,5%.** A redução de 96,8% para 95,3% corrige a classificação de quatro detalhes incompletos; não houve retirada de telas prontas. Permanecem **13 superfícies sem referência**, nenhuma nova.

[Evidências e limites dos testes](evidence/qa-2026-11-18-review15/results.json) · [Matriz dos 15](evidence/qa-2026-11-18-review15/review-matrix.json) · [Referências](evidence/qa-2026-11-18-review15/references.json) · [Contextos](evidence/qa-2026-11-18-review15/high-fidelity.json) · [Cobertura HTTP](evidence/qa-2026-11-18-review15/api-coverage.json) · [Publicação e hashes](evidence/qa-2026-11-18-review15/publication.json) · [Tema 2 local](evidence/qa-2026-11-18-review15/communication-theme2-viewport-final.png) · [Tema 3 local](evidence/qa-2026-11-18-review15/communication-theme3-viewport-final.png) · [Operações local](evidence/qa-2026-11-18-review15/contract-operations-empty-controlled.png) · [Mobile local](evidence/qa-2026-11-18-review15/communication-mobile-controlled.png).

## Entrega 18/11 — alavancagens: revisão, Pix e comprovante de parcelas

Portal **bbf4e87**. [Publicação 44377168170](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44377168170) concluída e conferida. **Três dos 18 estados** foram concluídos nesta rodada: revisão **1:57431**, Pix/comprovante **1:58679** e confirmação em análise **1:59912**. Os outros 15 permanecem em revalidação; esta entrega não representa homologação financeira integrada.

- [x] Referências completas dos modais recuperadas nos nós 1:58632, 1:59880 e 1:61113, com screenshots dos três frames e contextos da visão geral/tabela. Reutilizados os componentes existentes; corrigidos glass, borda azul, tipografia, espaçamentos, badges e ícones nativos. Dimensões desktop medidas: revisão 572 × 536,64, Pix 572 × 693,77 e confirmação 572 × 622,94; diferenças subpixel de texto, sem dimensionamento fixo que corte conteúdo.
- [x] Tabela das alavancagens ativas ligada à composição de pagamento: selecionar parcelas, pagar uma parcela ou antecipar → revisão → Pix/comprovante → confirmação em análise → retorno e nova consulta. Ativas vem antes de Em Simulação e Quitadas, como no frame. Nenhum campo ou ação adicional. Cabeçalho da moeda acompanha o valor fornecido, sem supor BRL para outro contrato.
- [x] Estado indisponível diferente de vazio confirmado. Consultas e erros independentes por empréstimo; loading, retry, seleção e recolhimento preservam as demais seções. Ações ficam desabilitadas sem callbacks/dados confirmados; não existem parcelas, cotação, desconto ou Pix de exemplo no produto.
- [x] Resumo rejeita valores booleanos/vazios, data impossível, moeda divergente e total inconsistente. Seleção rejeita parcelas pagas, desconhecidas ou duplicadas. Preparações repetidas e respostas de outro empréstimo/versão são protegidas; a troca do empréstimo libera a nova preparação sem deixar a resposta antiga interferir nela.
- [x] Upload por seletor de arquivos usando comprovante fictício. Falha mantém o arquivo e permite nova tentativa; arquivo escolhido sozinho não confirma envio. Confirmação só após submitted=true; o retorno recarrega os dados sem marcar parcelas como pagas no frontend. Diálogo permanece protegido durante envio; respostas tardias e desmontagem não concluem o fluxo.
- [x] Navegador controlado com componentes reais e props/callbacks: múltiplas parcelas, parcela única, antecipação, volta/fechamento, Pix dinâmico, chave copiada conferida no clipboard, comprovante, falha/retry, confirmação, vazio, loading, erro e integração indisponível. Nenhum store ou servidor de API fake. Prévias removidas antes do build e arquivadas somente como texto.
- [x] Mobile de 390 px: documento de 390 px, modais de 342 px, nenhuma imagem ausente e nenhuma rolagem horizontal externa. Revisão, Pix e confirmação acessíveis, com quebra de texto dentro do card.
- [x] **502 testes** aprovados, incluindo dez novos cenários de validação/concorrência/estado. Lint, build, auditoria preservada e diff desta entrega passaram. Auditoria, lint, testes, build, upload e ativação também passaram no CI. Sete assets nativos publicados conferidos por SHA256 e chunk publicado conferido com as novas guardas e mensagens.
- [x] **Navegador publicado:** regra de nível 3 mantida para a conta da sessão; Voltar leva à Home. Não foi alterado o nível nem enviada operação financeira. Os estados positivos dos modais foram testados localmente com callbacks controlados, não com persistência integrada em homologação.
- [ ] **API — conferência atual do OpenAPI:** a Área do Cliente dispõe de listagem/detalhe de empréstimo, documentos, URL temporária e histórico; faltam consulta das parcelas, resumo/cotação de pagamento com Pix, envio/confirmação do comprovante e extrato de parcelas para substituir os callbacks indisponíveis. Não foi inventado endpoint nem simulado pagamento na conta real. Isso não impede considerar prontos os três estados visuais implementados.

Panorama: **279 estados, 255 prontos, 15 em revalidação e 9 em implementação/ajuste**. Implementação existente **270/279 (96,8%)**; prontos **91,4%**. Permanecem **13 superfícies sem referência** para avaliação do Éric, nenhuma nova. Os 15 restantes abrangem cinco detalhes de contrato, seis variantes de tema e quatro pontos que exigem definição/comparação com designer; estão individualizados na matriz, sem aprovação por inferência.

[Resultados](evidence/qa-2026-11-18-leverage-review/results.json) · [Matriz dos 18](evidence/qa-2026-11-18-leverage-review/review-matrix.json) · [Referências](evidence/qa-2026-11-18-leverage-review/references.json) · [Contextos recuperados](evidence/qa-2026-11-18-leverage-review/high-fidelity.json) · [Assets](evidence/qa-2026-11-18-leverage-review/assets.json) · [Cobertura HTTP atual](evidence/qa-2026-11-18-leverage-review/api-coverage.json) · [Revisão](evidence/qa-2026-11-18-leverage-review/leverage-payment-review.png) · [Pix](evidence/qa-2026-11-18-leverage-review/leverage-payment-pix.png) · [Envio em análise](evidence/qa-2026-11-18-leverage-review/leverage-payment-submitted.png) · [Mobile](evidence/qa-2026-11-18-leverage-review/leverage-payment-submitted-mobile.png) · [Publicação](evidence/qa-2026-11-18-leverage-review/publication.json).


## Entrega 18/11 — contratos do cliente: lista, temas e oferta

Portal `0d91651`. [Publicação 44366521708](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44366521708), concluída e conferida. **Oito dos 26 estados** desta rodada foram revalidados: lista `1:32479`, variantes `1:69127`/`1:70897` e oferta `1:34294`, `1:36148`, `1:39818`, `1:41796`, `1:43678`. Não significa conclusão dos outros 18 nem homologação financeira integrada.

- [x] Substituída a tabela genérica por Visão Geral, Performance Geral e Seus Contratos: quatro resumos, três gráficos, banner existente, cards, métricas, moeda firmada, evolução e Ver Contrato. Consultas reais de lista e Home independentes; todas as páginas consultadas antes da contagem, sem limite implícito da primeira página e sem uma chamada de detalhe por card.
- [x] Três temas comparados com as referências recuperadas: fundos dos painéis, valores secundários, cores dos valores e legibilidade. Ícones nativos de 24 px, banner e setas de retorno específicas de cada etapa conferidos por hash e no navegador. Gráficos são renderizados pela dependência existente a partir de séries fornecidas; as curvas de exemplo do Figma não viraram dados financeiros nem imagens fixas no produto.
- [x] Zero é distinto de indisponível; moedas não são somadas nem tratadas como conversão sem cotação. O capital global `initialContractualCapital` não foi reapresentado como entrada individual. Valor base recebido continua visível; entrada/posição/distribuição ausentes usam “—”. Contratos vigentes são contados pelo status recebido na lista completa.
- [x] Navegador controlado: quatro resumos positivos, 14 contratos/rolagem interna, gráficos e minigráficos, cinco períodos, Percentual/Absoluto, média fornecida, vazio, loading, erro e retry, métricas ausentes e três temas. Prévia montou os componentes reais por props/callback; nenhum store de API fake. Arquivos removidos antes do build e arquivados somente como texto.
- [x] Oferta: fundo correto com lista e banner, passos 1–5, seleções múltiplas, teclado na região, validação antes de avançar e retorno preservando escolhas/valor. Corrigidos glass, espaçamentos, legendas das regiões, área de rolagem, ícones por etapa e sucesso em **572 × 646**. Corrigido “Ir para Contratos”: nome de rota com capitalização errada impedia fechar o modal. Encerramento e reabertura limpa repetidos após a correção.
- [x] Sucesso e retorno final exercitados somente com callback local controlado. No produto, o adapter existente continua falhando explicitamente enquanto não houver integração confirmada para envio; não foi simulada persistência, criado endpoint ou enviado pedido financeiro real.
- [x] Consulta local real: três contratos do Éric, saldos por moeda separados, abertura de Legacy Prime e retorno à lista. Mobile de 390 px: documento de 378 px, nenhuma imagem ausente e modal com 330 px, sem rolagem horizontal externa.
- [x] **492 testes** passaram, incluindo oito novos testes de dados/paginação, ausência de métrica individual e regressão de encerramento/falha da oferta. Lint, build, auditoria e diff desta entrega aprovados; auditoria preservada. Mudanças alheias em PRODUCT.md e documentação de integração não incluídas.
- [x] **Verificação publicada:** lista com três contratos ativos, saldos BRL/USD separados, abertura de Legacy Prime e retorno, etapas 1–2 da oferta, Voltar/fechar e reabrir limpo. Mobile: 390 px, documento de 378 px, sem imagens ausentes. Auditoria, lint, 492 testes, build, upload e ativação passaram no CI; 16 assets nativos distintos publicados conferidos por SHA256. Nenhum pedido financeiro real enviado.
- [ ] **Designer — `1:37994`:** o frame recuperado mostra as opções de modalidade sem a seleção e seus campos de valor. Os inputs condicionais preexistentes foram reutilizados e testados, sem acrescentar campos; falta confirmar esse estado visual. Este frame continua em revalidação, separado dos cinco estados de oferta comprovados.
- [ ] **Integração posterior:** entrada individual, posição atual, próxima distribuição, prazo/categoria e séries/agregados de performance não estão completos na consulta atualmente integrada. A apresentação positiva está preparada por props e foi testada. Confirmar as projeções/consultas antes de implementar o adapter; não criar HTTP nem usar capital global, valores de exemplo ou soma de moedas para preencher lacunas.
- [ ] **Envio:** o frontend ainda não tem contrato HTTP confirmado de solicitação de contrato para substituir o adapter indisponível. Confirmar integração antes de liberar persistência; o sucesso controlado não comprova gravação no backend.

Panorama: **279 estados, 252 prontos, 18 em revalidação e 9 em implementação/ajuste**. Implementação existente **270/279 (96,8%)**; prontos **90,3%**. Permanecem **13 superfícies sem referência** para avaliação do Éric; nenhuma nova nesta entrega. Os 18 restantes estão enumerados na matriz, sem aprovação por inferência.

[Resultados](evidence/qa-2026-11-18-review26/results.json) · [Matriz dos 26](evidence/qa-2026-11-18-review26/review-matrix.json) · [Referências](evidence/qa-2026-11-18-review26/references.json) · [Contextos completos](evidence/qa-2026-11-18-review26/high-fidelity.json) · [Desktop controlado](evidence/qa-2026-11-18-review26/contracts-directory-controlled.png) · [Sucesso controlado](evidence/qa-2026-11-18-review26/contracts-offer-success-controlled.png) · [Publicação](evidence/qa-2026-11-18-review26/publication.json) · [Tela publicada](evidence/qa-2026-11-18-review26/contracts-directory-hml.png).


## Entrega 18/11 — Área do Cliente: saque em etapas

Portal: `2d20359`. Publicação concluída e conferida: [pipeline 44350098156](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44350098156). Cinco estados revalidados com contexto completo e imagens do Figma: formulário `1:28279`, contas abertas `251:28194`, revisão `1:28491`, senha `1:28349` e sucesso `1:28421`.

- [x] Home → rota existente de Solicitar Saque, título com retorno à Home, aviso, formulário, resumo de oito informações, senha e sucesso. Voltar preserva moeda, conta e valor; senha é apagada ao voltar, falhar, concluir ou desmontar. O sucesso só aparece após a resposta e permanece até a ação explícita Ir para a Home. Nenhum campo ou ação adicional.
- [x] Cards, espaçamentos, campos brancos, dropdown glass, badges de moeda, resumo, botões, ícones nativos por estado e ilustração do sucesso comparados às referências. Arquivos nativos conferidos por hash, sem alterar geometria dos SVGs.
- [x] Validação de saldo, valor positivo, conta ativa e moeda conhecida; saldo ausente/booleano/vazio não vira zero. Revisão congelada e invalidada se saldo, valor ou conta mudarem. Carregamento/erro bancário bloqueiam avanço também por submissão de teclado. Envio repetido e resposta após desmontagem protegidos.
- [x] Navegador local: seleção real de contas e ligação com a aba bancária/cadastro existentes; etapas posteriores, falha, nova tentativa, sucesso e ação Home testados com componente real e dados controlados. Nenhuma requisição financeira enviada. Prévia removida antes do build; arquivada somente como texto.
- [x] Mobile de 390 px: largura do documento 378 px, sem imagens ausentes. Corrigida e revalidada a divisão das colunas do resumo; nomes e valores quebram linha dentro do card.
- [x] 484 testes aprovados, incluindo sete novos cenários do saque. Lint, build, auditoria existente e diff desta entrega aprovados. Alterações locais alheias preservadas; whitespace preexistente em PRODUCT.md não incluído.
- [x] **Verificação publicada:** Home → Saque → retorno à Home; saldo disponível real de R$ 47.500,00; três contas mascaradas sem moeda desabilitadas; Adicionar conta abre a aba bancária e o formulário existentes. Mobile de 390 px, documento de 378 px e nenhuma imagem ausente. Os 19 assets nativos distintos foram comparados por hash com a publicação. Auditoria, lint, 484 testes, build, upload e ativação passaram no CI. Não foi enviado saque; senha/sucesso ficam cobertos pelo teste controlado, sem declarar escrita integrada concluída.
- [ ] **Integração posterior — contas:** a resposta atual não informa a moeda das contas; opções permanecem desabilitadas sem inferir BRL. A apresentação completa foi testada com dados controlados.
- [ ] **Integração posterior — confirmação:** o adapter existente continua recusando finalizar sem suporte HTTP confirmado para a senha exigida pelo desenho. Não foi criada rota, removida autenticação nem simulado sucesso na conta real. Esta dependência não bloqueia a implementação dos estados do frontend.

Panorama: **279 estados, 244 prontos, 26 em revalidação e 9 em implementação/ajuste**. Implementação existente **270/279 (96,8%)**; prontos **87,5%**. Permanecem **13 superfícies sem referência** para avaliação do Éric, nenhuma nova. Estes números medem frontend, não homologação financeira integrada.

[Resultados](evidence/qa-2026-11-18-withdrawal/results.json) · [Referências](evidence/qa-2026-11-18-withdrawal/references.json) · [Assets](evidence/qa-2026-11-18-withdrawal/assets.json) · [Sucesso controlado](evidence/qa-2026-11-18-withdrawal/withdrawal-success-controlled.png) · [Resumo móvel controlado](evidence/qa-2026-11-18-withdrawal/withdrawal-mobile-controlled.png) · [Publicação](evidence/qa-2026-11-18-withdrawal/publication.json) · [Tela publicada](evidence/qa-2026-11-18-withdrawal/withdrawal-hml.png).


## Entrega 18/11 — Transações P01, validação E03 e extrato corrigido P01.1

**Frontend publicado:** revisão `a4b520a`, [deploy 44339861937](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44339861937). P01 (`1484:85378`), E03 (`1484:86742`) e P01.1 (`2161:281`) concluídos como telas/estados do frontend. Conforme a orientação atual, ausência de suporte HTTP não impede a composição visual e seus testes locais; não foram simuladas persistência nem movimentações no produto.

- [x] P01: quatro carteiras no cabeçalho, indicação de capital base/percentual quando conhecidos, ícones e navegação existentes; solicitações pendentes em cards no lugar da tabela genérica, com cliente, fluxo, valor, status, vencimento, atenção e rodapé. Removidas as abas redundantes que não aparecem nesse frame; o retorno existente das carteiras ao extrato foi preservado.
- [x] Histórico: composição do Figma, busca por ID/cliente/contrato, cinco filtros, Mais Filtros reutilizando os mesmos campos e paginação de 15 itens. A filtragem usa a consulta completa antes da paginação, inclusive Responsável, sem enviar parâmetro HTTP não confirmado. As consultas de pendentes, histórico e carteiras continuam independentes e descartam respostas de contextos encerrados. Labels dos selects são preservados durante recargas; não substituir nome do cliente por UUID.
- [x] Valores/estados: Processada, Reprovada, Aguardando execução e Pendente de validação apresentados conforme os estados do desenho; desconhecidos mantêm seu valor real. Rendimento traduzido. Saques em vermelho `#ff8a8a`, entradas positivas em verde e movimentos neutros em branco; a família de correção conserva sua apresentação específica. Badges negativos usam `#ffc9c9`. Ícones nativos por tipo/status, sem desenhos substitutos ou alterações de viewBox.
- [x] P01.1: original riscado e identificável, nova correção com referência à original/data, diferença com suas origens, solicitação reduzida e operação zerada, notas de vínculo e abertura por olho. A relação usa IDs, nunca valor/data coincidentes. O componente aceita os dados complementares de apresentação; sua ausência no produto não gera informações fictícias nem uma chamada de detalhe para cada linha.
- [x] E03: Validar abre a observação opcional do desenho e segue para a confirmação por senha já existente. Cancelamento, observação vazia, retenção após falha, repetição e erro legível testados. Guardas de permissão, identidade e versão e bloqueio de envio duplicado preservados; não foi introduzida outra ação financeira.
- [x] Navegador local controlado: 21 registros/dois grupos de paginação, cinco filtros combinados, limpar por teclado, nenhum resultado, abrir solicitação, erro/loading independentes, repetir consulta, vazio confirmado, cabeçalho positivo/zero/indisponível, barra de capital base, cinco casos da correção e estado Iniciada. Componentes reais por props, sem store/API fictícios. Prévia removida antes do build e arquivada somente em texto.
- [x] Homologação: oito transações reais consultadas; busca de Cláudio, filtros de tipo/status/cliente/responsável, período sem resultados e limpeza, carteira → voltar preservando busca e nome selecionado, abertura dos detalhes da transação e histórico. Cores, moeda bancária e breakpoints conferidos na publicação final. Nenhuma validação/aprovação/execução/correção financeira foi enviada.
- [x] Responsividade: documento de 375 px em viewport de 390 px, tabelas com rolagem interna e sem imagens ausentes. Corrigida a rolagem externa causada por um rótulo acessível posicionado fora do contêiner. IDs longos podem quebrar linha. Ícones de 12/16/20 px mantêm dimensões nativas.
- [x] 470 testes locais, com oito testes preexistentes do usuário fora dos commits; 462 no CI. Lint, build e auditoria passaram, sem desativar proteção. Diff desta entrega aprovado; o diff integral ainda encontra whitespace preexistente no Swagger local, não incluído. Detector auxiliar: 64 avisos e um alerta sobre DM Mono, fonte explícita no Figma e ausente no DESIGN.md legado.
- [ ] **Referência/designer — EC01 (`1484:86740`):** a prancha recuperada contém apenas título e superfície vazia, sem estados de produto. Não foi criada uma página para reproduzir a anotação. Os cards reais foram implementados no P01; EC01 permanece em revalidação para esclarecer o conteúdo/enquadramento no inventário, sem contá-lo como concluído.
- [ ] **Integração posterior, sem bloquear o front:** exportação global, agregados de capital base e projeção da correção com vínculos/data/origens/reduções completas. O DTO resumido atual não contém todo esse conjunto. A apresentação está preparada e foi testada com dados controlados; não equivale a teste financeiro integrado nem a contrato HTTP novo. Não solicitar novamente endpoints que já existem.
- [ ] **Validação financeira integrada:** ações de escrita foram exercitadas por testes isolados atrás da confirmação existente; esta rodada não executou ações em registros de homologação. Isso continua explícito, separado da conclusão das telas.

Panorama: **279 estados, 239 prontos, 31 em revalidação e 9 em implementação/ajuste**. Implementação existente **270/279 (96,8%)**; prontos **85,7%**. Nenhuma nova superfície sem referência; permanecem **13** no registro para avaliação do Éric. Este percentual mede implementação de frontend, não homologação completa do sistema.

[Resultados](evidence/qa-2026-11-18-transaction-directory/results.json) · [Referências](evidence/qa-2026-11-18-transaction-directory/references.json) · [Filhos com contexto completo](evidence/qa-2026-11-18-transaction-directory/high-fidelity.json) · [Publicação](evidence/qa-2026-11-18-transaction-directory/publication.json) · [Telas controladas](evidence/qa-2026-11-18-transaction-directory/local-directory-known.png) · [Publicado](evidence/qa-2026-11-18-transaction-directory/hml-directory.png).


## Entrega 18/11 — parceiros CR07 e estados de Nova operação EC02

**Publicado em homologação:** `f8fcd41` + `5aa7059`, [deploy 44330702201 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44330702201). CR07 (`1484:94677`) e EC02 (`1484:94631`) passaram de revalidação a prontos no frontend. EC02 é uma prancha de componentes, não uma página nova. Nenhum campo ou ação de produto foi acrescentado.

- [x] CR07: cabeçalho, seis resumos operacionais, abas Operações/Parceiros, seis indicadores de parceiros, busca e Criar Parceiro, tabela com identidade/logo, tipo, serviços, comissão, status, atualização e abertura. Largura de 1800 px com margens de 24 px, tipografia, cards e abas ajustados após comparação em desktop; grades de seis, três ou duas colunas conforme largura. Ícones nativos recuperados e conferidos por hash, com três arquivos novos, sem alterar seus viewBox.
- [x] Serviços oferecidos e habilitados são projeções distintas. Ausência ou catálogo malformado não vira zero; vazio conhecido preserva zero. Só os habilitados identificados aparecem na linha de serviços. Comissão zero permanece 0,0%; booleanos, vazios e números inválidos não viram 0%. Lista e detalhes reutilizam o mesmo formatador.
- [x] Busca de parceiros por nome, código, tipo, produto e regra nomeada, sem diferença de acentos na filtragem local. Abertura de detalhes, Fechar, evento Editar e Criar reutilizam as composições existentes. Estados positivo, vazio confirmado e indisponível exercitados em componentes reais com dados controlados, sem store nem API fictícios. Indicadores positivos/ausentes e contagens zero cobertos.
- [x] EC02: etapas padrão/atual com 32 px; linhas de tipo e cliente, foco/seleção, Continuar desabilitado sem tipo, Criar desabilitado sem cliente, ação com ícone em estado ativo e desabilitado. A ação ativa foi testada como componente por teclado; no produto Editar Operação continua desabilitado até existir integração confirmada. Não foi criado um editor fora do desenho.
- [x] Local e homologação: tipo → seleção real do Cláudio → tentativa de criar sem persistência simulada → voltar com tipo preservado → cancelar → reabrir limpo. Busca e seleção com dados reais; acesso de Criar Parceiro ao formulário existente e validação inicial. Nenhum empréstimo, parceiro ou saldo foi gravado.
- [x] Navegador: comparação desktop, mobile de 390 px com documento de 375 px e rolagem interna de tabela, sem imagens ausentes. Prévia controlada removida antes do build; preservada apenas como texto em evidências.
- [x] 459 testes locais, sendo oito preexistentes do usuário fora dos commits; 451 no CI. Lint, build, auditoria e diff desta entrega aprovados. A auditoria permaneceu ativa. O diff integral aponta apenas whitespace preexistente no Swagger local, não incluído. Módulo e ícones publicados conferidos por hash. Detector auxiliar registrou 26 avisos em relação ao DESIGN.md legado; a composição segue o Figma específico.
- [ ] **Backend — parceiros:** o OpenAPI atual não documenta consulta/CRUD do parceiro, logo, produtos, serviços habilitados, regras, tabelas, comissão ou agregados do CR07. A interface mantém lista e indicadores indisponíveis. Não foram inventados endpoints nem contratos de escrita; props de apresentação não são DTOs confirmados.
- [ ] **Backend — operação comercial:** GET/POST de `/admin/loans` já existem, mas o POST exige valor principal e modela o empréstimo informativo. Confirmar a criação comercial por tipo + cliente, projeção de etapas/indicadores e edição antes de integrar o fluxo desenhado. Não enviar valor zero, moeda ou `kind` presumidos para contornar o contrato.
- [ ] **Backend — projeção do cliente na seleção:** `CustomerCardResponse` fornece documento mascarado e contato principal; não inclui cidade/UF nem e-mail e telefone separados como a linha de exemplo. Exibidos somente os dados recebidos. A busca integrada por `Claudio` passou; `Cláudio` não retornou esse registro na massa atual, sem presumir busca insensível a acentos no servidor.
- [ ] **Integração ainda sem validação:** listas positivas e agregados de parceiros via HTTP, persistência de parceiro e criação/edição comercial. Os dados positivos controlados comprovam apresentação e ações locais; não comprovam esses cenários integrados.
- [x] **Designer:** nenhum bloqueio novo nesses dois frames. LG07 e CO06 continuam nas pendências anteriores, sem decisão presumida.

Panorama: **279 estados, 236 prontos, 33 em revalidação e 10 em implementação/ajuste**. Implementação existente **269/279 (96,4%)**; prontos **84,6%**. Permanecem **13 superfícies sem frame vinculado**, nenhuma criada nesta rodada. Pronto no frontend não significa homologação integrada concluída.

[Resultados e limites](evidence/qa-2026-11-18-credit-directory/results.json) · [Referências](evidence/qa-2026-11-18-credit-directory/references.json) · [API](evidence/qa-2026-11-18-credit-directory/api-review.json) · [Publicação](evidence/qa-2026-11-18-credit-directory/publication.json) · [CR07 publicado](evidence/qa-2026-11-18-credit-directory/hml-partners-desktop.png) · [Componentes com dados controlados](evidence/qa-2026-11-18-credit-directory/local-partners.png).


## Entrega 18/11 — estrutura de abertura e edição dos motores LG05/LG06

**Publicado em homologação:** `c30baf2`, [deploy 44323540805 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44323540805). LG05 (`1484:78227`) e LG06 (`1484:79982`) saíram de implementação/ajuste para prontos no frontend após comparação das referências completas de cabeçalho, definições estruturais e papéis vinculados. Não são dois fluxos operacionais homologados: o contrato HTTP completo ainda falta.

- [x] Cabeçalho específico com voltar, identidade, ações e seis resumos: índice operacional, papéis, status, configuração, última atualização e ciclo. Edição com faixa amarela, Cancelar/Salvar e Salvar desabilitado sem alteração. O índice atual não muda ao editar o alvo; `isSelectable` não vira status Ativo. Sem configuração operacional recebida, os resumos permanecem indisponíveis.
- [x] Sete grupos do desenho: ciclo trimestral, frequência, probabilidades, intensidade, limites diário/mensal/efetivo, zona de amortecimento e fechamento soberano. Rótulos, ícones nativos, campos, avisos, cálculos e tratamento visual de edição/consulta implementados. Valores anteriores permanecem separados e não são sobrescritos pelo rascunho. Reutilizado LabelForm com slot neutro de rótulo para os ícones de informação e GlassSelect para a escolha existente.
- [x] Cálculos locais somente com os insumos conhecidos: índice final, intensidade percentual da banda e limites efetivos. Sem abertura real do dia/mês, não calcular seus limites usando índice inicial como substituto. Zero explícito mantido; ausências, valores inválidos e datas inválidas não viram zero ou sucesso. Probabilidade decimal 60,5 conserva complemento 39,5. Corrigida perda da primeira digitação decimal e a substituição de outras alterações em sequência; patches de campo e buffer de edição preservam o rascunho.
- [x] Edição: alvo e limites com anotações Atual, chances complementares, validação de faixas e sinais, valores calculados protegidos, recolher/expandir a zona, cancelar restaurando a consulta. O estado minimizado LG11 foi preservado: a ação preexistente de recolher usa o título textual Definições Estruturais, sem novo controle visual; expandir reutiliza LogicConfiguration. Recolher/expandir conserva os campos alterados.
- [x] Papéis vinculados no padrão do desenho, sete colunas, fórmula/exemplo informativo e aviso de conexão. Vazio confirmado é diferente de consulta indisponível; erro/repetição independentes. Abertura direta pelo acesso Vínculos conserva o foco da seção. Os botões desenhados de pausa, edição de tooltips, gerenciamento de vínculos e faixas aparecem desabilitados quando falta contrato confirmado, sem ações inertes ou sucesso simulado.
- [x] LG05 mantém a performance e o histórico existentes. LG06 mostra a simulação em edição, sem duplicar o gráfico de consulta acima dela. Retorno do LG09 devolve o foco a Ver histórico completo. A disposição pendente do LG07 não foi encerrada por compartilhar as tabelas.
- [x] Local com dados controlados: seis indicadores, todos os grupos, insumos positivos/zero/ausentes, percentuais e sinais, valor anterior preservado, primeira digitação e alterações rápidas, validação de probabilidade 150, descarte, faixas/recolhimento, papéis com valores distintos, vazio/erro/repetição e celular. Componentes reais, sem store/API fictícios. Prévia de teste removida antes do build e arquivada somente em texto.
- [x] Homologação com Quant Core: abrir/editar, Save inicialmente desabilitado, decimais mantidos, chances 60,5/39,5, validação inválida, erro explícito do salvamento indisponível, cancelar/reabrir limpo, minimização preservando rascunho, histórico/retorno de foco, retorno à seleção preservando Quant e Lista, acesso direto a Vínculos. Em 390 px, documento 375 px e rolagem interna nas tabelas; sem imagens ausentes. Nenhum motor, parâmetro, vínculo ou saldo foi gravado.
- [x] 453 testes locais (oito preexistentes do usuário fora dos commits), 445 no CI, lint, build e auditoria passaram. Auditoria preservada. Check do diff desta entrega aprovado; o check integral ainda aponta whitespace preexistente do Swagger local, preservado sem staging. Trinta e dois caminhos únicos de SVG e o módulo publicado conferem por hash; geometria dos ícones registrada. Detector auxiliar: 37 avisos de paleta/raios/escala do DESIGN.md legado, mantidos conforme as referências específicas do Figma.
- [ ] **Backend — configuração operacional:** o CRUD de catálogo existente retorna identidade, descrição, seletividade e datas cadastrais; não documenta leitura/gravação dos parâmetros operacionais, indicadores, ciclos/execuções, abertura diária/mensal, simulação oficial ou pausa. Confirmar esse contrato e os catálogos de tipo/intervalo. Não pedir duplicação do CRUD de catálogo ou presumir que ele salva toda a tela. O produto continua mostrando indisponível e não grava parcialmente uma configuração como se estivesse completa.
- [ ] **Backend/fluxo aprovado — ações:** confirmar leitura e alterações de vínculos a partir do motor, dados e edição das faixas de amortecimento e escrita dos tooltips. A consulta de vínculos de um contrato já existe e não é equivalente a uma consulta completa por motor. Para tooltips e inclusão/remoção de faixas, também faltam os estados de interação aprovados além dos botões do desenho. Sem criar formulários ou payloads por inferência.
- [ ] **Massa/integração:** os parâmetros e valores operacionais positivos foram testados localmente por apresentação controlada. Falta projeção HTTP e massa para confirmar persistência, retomada e efeitos reais; não declarar que pausa, reindexação ou simulação financeira já foram homologadas.
- [ ] **Designer — LG07:** permanece a divergência anterior entre Ao Lado e o desenho de tabelas empilhadas. Nenhuma decisão nova foi presumida nesta entrega.

Panorama: **279 estados, 234 prontos, 35 em revalidação e 10 em implementação/ajuste**. Implementação existente **269/279 (96,4%)**; prontos **83,9%**. Dois ajustes estruturais concluídos; LG07 e os 35 estados de revalidação permanecem discriminados no inventário. Permanecem **13 superfícies sem frame vinculado**, nenhuma nova. Pronto no frontend não significa homologação integrada concluída.

[Resultados e limites](evidence/qa-2026-11-18-logic-structural/results.json) · [Referências completas](evidence/qa-2026-11-18-logic-structural/references.json) · [Contrato HTTP](evidence/qa-2026-11-18-logic-structural/api-review.json) · [Publicação e hashes](evidence/qa-2026-11-18-logic-structural/publication.json) · [LG05 publicado](evidence/qa-2026-11-18-logic-structural/hml-lg05.png) · [LG06 publicado](evidence/qa-2026-11-18-logic-structural/hml-lg06-final.png) · [Estrutura com dados controlados](evidence/qa-2026-11-18-logic-structural/local-lg06-known.png).

## Entrega 18/11 — criação de motor e tabelas da simulação

**Publicado em homologação:** `2027843`, [deploy 44316431937 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44316431937). Quatro pais recuperados e comparados; apenas a criação LG04 (`1484:77408`) foi encerrada como pronta. LG05/LG06 passaram de revalidação para ajuste real de frontend. LG07 permanece em revalidação, apesar das correções publicadas nas tabelas. Não contar os quatro como concluídos.

- [x] Criação: composição de 800/384 px dentro de 1280 px, cabeçalho e ações com ícones nativos, seções verticais, ciclo com três campos e datas em duas colunas, aviso soberano, intensidade com percentual e seta, preview e aviso lateral. Reutilizados ProfileSection, LabelForm, GlassSelect, PercentInput e os componentes existentes de identidade, frequência, probabilidades, limites e amortecimento. SVGs existentes idênticos foram reaproveitados por hash; nove novos assets nativos foram incluídos. Sem novos campos/ações ou dados fictícios no produto.
- [x] Número localizado no índice e percentuais: `100,5000` e `4,80` produzem `105,3240` na prévia. Ao limpar o alvo, o índice final fica indisponível. Datas de ciclo mantidas sem deslocamento de dia. No modo Percentual da Banda Diária, comparar a variação efetiva com a banda, não os 5% configurados diretamente com 0,8%; regressão automatizada incluída. Modo legado sem essa seleção mantém a interpretação anterior.
- [x] Vínculos: busca existente, contador, seleção e composição compacta com código/clientes recebidos, lista com rolagem interna, aviso do desenho e estados independentes de carregamento/vazio/erro/repetição. Selecionar contrato atualiza somente o rascunho; nenhum vínculo foi persistido. Cancelar/reabrir limpa o rascunho.
- [x] Tabelas da simulação: borda e grade amarela na simulada, títulos, margens, densidade, coluna de indicador de 230 px, dados oficiais e simulados independentes, badges de direção/Sim/Não, cores de variação, zero conhecido e indisponibilidade preservados. As séries positivas foram testadas em componente real com dados controlados; o produto não recebe valores de exemplo. Rolagem interna e teclado nas duas disposições existentes.
- [x] Local: criação com catálogo real de moedas/contratos, decimais e prévia, erro de configuração incompleta, preview válido controlado, tabelas positivas/negativas/zero/ausentes, loading/erro/repetição dos vínculos e celular. Corrigido estouro das ações no celular: documento 375 px com viewport 390 px. Prévia temporária removida antes do build e arquivada apenas em texto.
- [x] Homologação: catálogo/BRL, índice calculado, seleção de Alpha Hedge e contador 1, limpeza do alvo, bloqueio de confirmação incompleta, aviso de salvamento indisponível, cancelar/reabrir, celular sem overflow externo, imagens carregadas e dimensões nativas. Motor existente: abertura, edição, tabelas indisponíveis, Abaixo/Ao Lado e cancelamento para consulta. Nenhum motor, vínculo, parâmetro operacional ou saldo gravado.
- [x] 449 testes locais (oito preexistentes do usuário fora destes commits), 441 no CI, lint, build e auditoria passaram. Auditoria preservada. Check do diff desta entrega passou; o check integral ainda aponta whitespace preexistente no Swagger local, preservado sem staging. Trinta e dois caminhos únicos de SVG usados pelas referências e o módulo publicado conferem por hash. O detector auxiliar apontou diferenças em relação ao DESIGN.md legado; paleta, raios e tipografia desta tela seguem a referência específica aprovada do Figma.
- [x] **Front — LG05/LG06:** composição específica concluída em `c30baf2`; consultar a entrega acima para os testes e as dependências operacionais restantes.
- [ ] **Designer — LG07:** o nome do frame e o controle dizem Ao Lado, mas o contexto completo e a captura recuperada mostram duas tabelas de largura total empilhadas. Confirmar qual é a disposição esperada e sua relação com Abaixo/Ao Lado. Mantida a alternância existente; não foi criada outra ação ou presumido um novo desenho. O estado inteiro continua em revalidação.
- [ ] **Backend — criação/configuração operacional:** o CRUD do catálogo já existe, mas não equivale à gravação/consulta do conjunto completo de parâmetros, tipo, intervalo, ciclo, cores/ícone, execução e vínculos do desenho. Tipo/intervalo permanecem indisponíveis, sem catálogo inventado; ID não é fabricado. Confirmar o contrato operacional completo, inclusive criação/rascunho, leitura e simulação. Não solicitar duplicação do CRUD de catálogo nem das consultas existentes de contratos.
- [ ] **Backend/massa — simulação:** sem séries oficiais/simuladas confirmadas, as duas tabelas exibem indisponível de modo independente. Não copiar a oficial para a simulada, não gerar evolução financeira aleatória e não declarar teste integrado positivo com dados controlados.

Panorama corrigido: **279 estados, 232 prontos, 35 em revalidação e 12 em implementação/ajuste**. Implementação existente **267/279 (95,7%)**; prontos **83,2%**. Dos 38 em revalidação, um foi concluído e dois foram reclassificados como ajuste. A redução do percentual de implementação corrige a classificação após comparação completa; nenhuma tela foi removida. Permanecem **13 superfícies sem frame vinculado**, nenhuma nova nesta entrega. Pronto no frontend não significa homologação integrada concluída.

[Resultados e limites](evidence/qa-2026-11-18-logic-editor/results.json) · [Referências](evidence/qa-2026-11-18-logic-editor/references.json) · [Contextos completos dos filhos](evidence/qa-2026-11-18-logic-editor/high-fidelity-children.json) · [API consultada](evidence/qa-2026-11-18-logic-editor/api-review.json) · [Publicação e hashes](evidence/qa-2026-11-18-logic-editor/publication.json) · [Criação publicada](evidence/qa-2026-11-18-logic-editor/hml-create.png) · [Tabelas com dados controlados](evidence/qa-2026-11-18-logic-editor/local-simulation.png).

## Entrega 18/11 — seleção de motores LG01/LG02/LG04

**Publicado em homologação:** `8640d97`, [deploy 44311942818 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44311942818). Três referências completas recuperadas e comparadas: LG01 Cards, LG02 Lista e LG04 menus/hover ativo. Os demais frames não foram encerrados por compartilhar componentes.

- [x] Cabeçalho, cinco resumos, Cards/Lista, busca e menus Status/Vínculos/Ordenar por conforme a composição recuperada. Vinte e três SVGs nativos com dimensões preservadas; cores, tipografia, espaçamento e agrupamentos dos menus revisados. Nenhum campo/ação acrescentado; anotações do frame não viraram controles.
- [x] Cards com identidade, estado real, métricas e ciclo; encerramento apenas para Encerrado. Lista usa a composição compacta em todos os status, em vez da tabela genérica. Hover ativo LG04 medido em 924 × 112 px, com Editar/Entrar acessíveis por teclado; Pausar segue desabilitado sem integração confirmada.
- [x] Busca sem acentos e por nome/código, combinação de status/vínculos/ordenação, grupos e seleção com check. Zero conhecido preservado; ausências não viram zero, status Ativo ou valores financeiros fictícios. `isSelectable` não equivale a atividade operacional. Ordenações dependem da fonte completa; atualização cadastral não é usada como atualização operacional.
- [x] Local: cinco estados, valores positivos/negativos/zero/ausentes, ciclo sem deslocamento de dia, filtros e performance, teclado, vazio, busca sem resultado, erro e recuperação, Cards/Lista em 390 px sem overflow externo. Prévia controlada arquivada como texto e removida do produto antes do build.
- [x] Homologação: catálogo real Quant Core, Cards/Lista, busca e limpeza, menus com opções operacionais indisponíveis, ordenação por data de criação, abertura/retorno preservando busca/Lista/ordenação, criação/cancelamento sem salvar, imagens carregadas e celular. Estados operacionais positivos foram conferidos localmente; não foram declarados homologados com dados reais da API.
- [x] 446 testes locais (oito preexistentes do usuário fora destes commits), 438 no CI, lint, build e auditoria passaram. Proteção da auditoria mantida. Diff desta entrega aprovado; o check integral ainda aponta whitespace preexistente do Swagger local, preservado sem staging. Os 23 SVGs e o módulo publicado conferem por hash. Nenhum registro ou saldo alterado.
- [ ] **Backend — motor operacional:** a consulta existente de catálogo retorna identidade, descrição, `isSelectable` e datas cadastrais; ainda não documenta estado operacional, índices, alvo, performance, contadores de vínculos, ciclo e próxima execução, nem pausa. O CRUD de catálogo e a consulta de vínculos de um contrato já existem: não pedir duplicação dessas rotas. Falta confirmar a projeção operacional que alimenta LG01/LG02 e a ação de pausa. Campos ausentes permanecem indisponíveis; filtros/ordens afetados não simulam resultados.
- [ ] **Massa/integração:** os estados positivos de motores ativos, pausados, em análise e encerrados ainda precisam de projeção operacional para validação integrada. Não é impedimento visual nem justificativa para preencher números fictícios no produto.

Panorama: **279 estados, 231 prontos, 38 em revalidação e 10 em implementação/ajuste**. Implementação existente **269/279 (96,4%)**; prontos **82,8%**. Três dos 41 estados revalidados nesta entrega. Permanecem **13 superfícies sem frame vinculado**, nenhuma nova. Pronto no frontend não significa homologação integrada concluída.

[Resultados e limites](evidence/qa-2026-11-18-logic-selection/results.json) · [Referências](evidence/qa-2026-11-18-logic-selection/figma-references.json) · [API consultada](evidence/qa-2026-11-18-logic-selection/api-review.json) · [Publicação e hashes](evidence/qa-2026-11-18-logic-selection/publication.json) · [Cards publicados](evidence/qa-2026-11-18-logic-selection/hml-final.png) · [LG04 controlado](evidence/qa-2026-11-18-logic-selection/local-active-hover.png).

## Entrega 18/11 — seleção de contratos CT01/CT02 e participante CT09

**Publicado em homologação:** `b99be88`, incluindo `5ec1e85`, `a207823` e `de17752`, [deploy 44305459622 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44305459622). CT01 (Cards), CT02 (Lista) e estado inicial CT09 foram comparados com referências completas e revalidados. CT12 foi analisado e **reclassificado como implementação/ajuste**, pois o modal não está integrado no código atual. Não foi encerrado como uma dependência exclusiva de backend.

- [x] CT01: identidade com ícone nativo, ID/badge, nome/data, chips de clientes, capital inicial/atual, vigência, motor, universo e operações em sua composição. CT02: tabela com identidade/status, clientes, capital atual e inicial, datas com seta, motor, contadores do universo e abertura direta. Tipografia, divisórias, hover, paleta e densidade ajustados.
- [x] Cabeçalho com os SVGs recuperados para busca, filtros, solicitações, criação, ordenação e Lista/Cards. Rótulos Motor Principal/Ordenar por completos nos pontos testados; setas de 16 px preservadas. Busca, cliente, motor, período e ordenação continuam usando o modelo existente. O contador de solicitações somente aparece quando conhecido.
- [x] Rascunho não aparece como Ativo por herdar a configuração de status de negócio. Rótulo real desconhecido é preservado com estilo neutro. Contadores zero e strings numéricas válidas são mantidos; campos ausentes não viram zero. Capital atual não usa capital inicial como substituto.
- [x] Período reutiliza DateRangePicker. Slot para ícone nativo, importação explícita dos ícones padrão existentes e limpeza por teclado sem aumentar a área de 14 px nos outros consumidores. Contraste do intervalo corrigido após identificar interferência de um estilo global antigo.
- [x] CT09 inicial compacto: 512 × 267 px, cabeçalho 53 px e corpo 143 px. A composição ampliada autorizada do item138 continua aparecendo somente após a seleção. Busca real sem resultado, participante duplicado bloqueado, cancelar/reabrir sem seleção/erro antigo e celular foram conferidos sem gravação de vínculo.
- [x] Local: componentes reais com dados controlados nos cinco estados de status, capital positivo/zero/ausente, nomes longos, vários clientes e contadores ausentes. Busca/cliente/motor/ordenação combinados, abertura por Enter, período/aplicar/limpar, vazio, erro e repetição que recupera a consulta. Cards e Lista em 390 px sem overflow externo. Prévia removida antes do build.
- [x] Homologação: filtros combinados com Legacy Prime, abertura do contrato correto por Enter e retorno preservando busca/cliente/motor/ordenação/Lista; CT09 e duplicidade; cadastro existente aberto e cancelado sem gravar; solicitações com indisponibilidade explícita; busca vazia; cards/tabela/modal em celular. Estados financeiros positivos e status sem massa real foram testados localmente, sem afirmar integração inexistente.
- [x] 442 testes locais (oito preexistentes do usuário fora destes commits), 434 no CI, lint, build e auditoria passaram; proteção existente preservada. Check do diff desta entrega passou. O check integral ainda aponta whitespace preexistente no Swagger local, que não foi alterado nem incluído. Vinte e oito SVGs e módulo de entrada publicados conferidos por HTTP/hash. Nenhum registro, saldo, vínculo ou operação financeira alterado.
- [ ] **CT12 — front + designer:** existe o desenho do modal, mas o CT11 recuperado não mostra o gatilho para abri-lo. Definir origem/vínculo da abertura; falta integrar o modal. Não criar botão fora do desenho ou publicar tela solta. Este é um item real de implementação/ajuste, não tela concluída.
- [ ] **CT12 — backend:** falta contrato HTTP documentado para gravação/consulta intradiária e seus efeitos, além do resumo de operações na seleção. A rota de operações financeiras do contrato não equivale ao registro intradiário e não foi reutilizada arbitrariamente.
- [ ] **API/massa:** `currentCapital` **já existe** na resposta da lista, mas não estava preenchido nos registros consultados. Confirmar projeção/dado com backend; manter indisponível. O resumo do universo já existe e foi integrado, inclusive zero conhecido. Não pedir campos ou rotas duplicados.
- [ ] **Solicitações:** ainda não há contrato de consulta/escrita documentado, incluindo contador de novas. Mantidos erro e contadores desconhecidos; sem lista vazia/sucesso fictício.
- [ ] **Entrada financeira do participante:** POST simples de participantes já existe (`clientId`, `allocatedAmount`). As pendências anteriores do item138 para origens, moedas, débitos e entrada financeira permanecem; esta revisão não homologou um novo vínculo persistido.

Panorama corrigido: **279 estados, 228 prontos, 41 em revalidação e 10 em implementação/ajuste**. Implementação existente **269/279 (96,4%)**; prontos **81,7%**. Dos 45 em revalidação, três foram concluídos e um passou a ajuste. A queda de 96,8% para 96,4% corrige o inventário após comprovar a ausência de CT12 integrado; não decorre de remoção de código. Permanecem **13 superfícies sem frame vinculado**, nenhuma nova nesta entrega. Pronto no frontend não significa homologação integrada concluída.

[Resultados e limites](evidence/qa-2026-11-18-contract-selection/results.json) · [Referências](evidence/qa-2026-11-18-contract-selection/figma-references.json) · [API consultada](evidence/qa-2026-11-18-contract-selection/api-review.json) · [Publicação e hashes](evidence/qa-2026-11-18-contract-selection/publication.json) · [CT02 publicado](evidence/qa-2026-11-18-contract-selection/hml-list.png) · [CT09 publicado](evidence/qa-2026-11-18-contract-selection/hml-participant.png).

## Entrega 18/11 — cards de carteiras e Strategy expandida

**Publicado em homologação:** `c9b6286`, incluindo `383d9df`, [deploy 44296200867 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44296200867). Cinco estados comparados com referências completas: V02 (Total/Cards), V04 (Depósito/Cards), V06 (Patrimônio/Cards), V08 (Strategy/Cards recolhido) e E01 (Strategy/Cards expandido). Nenhum outro frame encerrado por compartilhar componentes.

- [x] Composição específica por carteira: ícones nativos, identificação e máscara recebida, saldos por moeda, consolidado, indicadores, status e ações do desenho. Contraste das moedas e percentuais corrigido; estilo do cabeçalho da listagem deixa de interferir nos cards. Espaçamentos, divisórias e horários sem segundos ajustados na comparação final.
- [x] Sete moedas-base preservadas, mais moedas efetivamente recebidas; zero conhecido e ausência não são confundidos. Consolidação usa a integração PTAX existente; falta de taxa não vira soma de moedas nativas. Patrimônio atual não usa valor declarado ou líquido como substituto.
- [x] Strategy expande/recolhe contratos em todas as moedas do cliente, reutilizando a consulta existente. Cards compactos mostram valor de entrada do participante, percentual, motor e data de vínculo. Máximo de quatro detalhes simultâneos, erro/repetição independente e descarte de resposta de outro contexto. O perfil padrão continua filtrado por cliente e moeda.
- [x] Navegador local: quatro modos e expansão, estados positivos/zero/ausentes, duas moedas, teclado, links e celular. Prévia controlada removida antes do build. 440 testes locais (oito são preexistentes do usuário fora deste commit), 432 no CI, lint, build e auditoria passaram. `git diff --cached --check` passou; o check integral aponta whitespace preexistente no Swagger local, preservado sem staging.
- [x] Homologação: cinco estados, contraste e SVGs; Depósito do Cláudio e extrato de R$ 25.000,00; consulta de bens; Strategy do Cláudio; abertura do contrato QA136 correto e retorno; três contratos do Éric em BRL/USD com participações próprias; fechar por Enter; troca Cards/Lista; busca vazia; celular sem overflow externo após assentamento do layout, com rolagem interna da composição. Quatorze SVGs e módulo de entrada publicados conferidos por HTTP/hash. Nenhum registro ou saldo alterado.
- [ ] **Backend — projeção agregada:** continuam ausentes valor de mercado/valorização/variação, capital base/rendimento, descrição por tipo de bem, contagem total de movimentos, chips/vínculo compartilhado de contratos e código/status de grupos sem ledger. Não usar `recentMovements.length` como total. As rotas individuais de bens, contratos, extrato e PTAX **já existem**; não pedir duplicação. Estados positivos sem massa real foram verificados localmente, não declarados como integração homologada.
- [ ] **Backend — participação:** a resposta atual não traz saldo atual individual do participante. O saldo do contrato inteiro não deve ocupar esse campo. Motor e data de vínculo já são retornados e agora aparecem.
- [ ] **Backend — Cláudio:** ainda retorna Beta Growth Spec encerrado (R$ 261.500,00) junto de QA136 (R$ 0,20), total Strategy R$ 261.500,20. Sem exclusão local para esconder a divergência.
- [ ] **Designer:** permanecem as definições anteriores do Exportar global e dos estados abertos de Mais Filtros; não foram criados controles extras. O painel legado de bens reutilizado continua entre as superfícies sem frame vinculado para avaliação de Éric.

Panorama: **279 estados, 225 prontos, 45 em revalidação e 9 em implementação/ajuste**. Implementação existente **96,8%**; prontos **80,6%**. Cinco dos 50 estados desta solicitação revalidados; os outros 45 continuam discriminados no inventário. Permanecem **13 superfícies sem frame vinculado**, nenhuma nova nesta entrega. Pronto no frontend não significa homologação integrada concluída.

[Resultados, testes e bloqueios](evidence/qa-2026-11-18-wallet-cards/results.json) · [Referências recuperadas](evidence/qa-2026-11-18-wallet-cards/references.json) · [Contrato HTTP](evidence/qa-2026-11-18-wallet-cards/api-contract.json) · [Publicação e hashes](evidence/qa-2026-11-18-wallet-cards/publication.json) · [Strategy publicada](evidence/qa-2026-11-18-wallet-cards/hml-strategy-expanded.png).

## Entrega 17/11 — listas de carteiras e consolidação por PTAX

**Publicado em homologação:** `a5f5bfa`, [deploy 44211410121 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44211410121), incluindo os lotes `dabaf11`, `b9e0c27` e `abce516`. Quatro referências completas comparadas: V03 (Total/Lista), V05 (Depósito/Lista), V07 (Patrimônio/Lista) e V09 (Strategy/Lista). Os outros cards e a expansão E01 continuam em revalidação; não foram encerrados por compartilhar componentes.

- [x] Listas com as colunas de cada carteira, identificação/ID, máscara recebida, chips de moedas, badges e ações diretas. Removido o menu genérico. Ícone de vínculo com 12 px e ação de contratos com 16 px, conforme as referências; rendimento com percentual e valor nos slots do desenho.
- [x] Resumo global com ativos nativos, seleção da carteira atual e conversão pela rota **já existente** `GET /admin/exchange-rates/latest`. Valores BRL/USD/EUR são convertidos antes da consolidação em USD e BRL. Sem taxa fixa nem soma de moedas nativas. Falha de uma cotação não apaga as demais; resposta atrasada não entra na nova consulta.
- [x] Filtros combinados, busca sem acentos, ordenação em moeda comum e limpeza sem ordenação/página antigas. Vazios deixam de ser ocultados pela configuração da tabela; uma consulta indisponível não informa falsamente zero carteiras. Última movimentação usa o tipo somente quando a evidência coincide com o horário. Moedas do catálogo fora da lista legada, como TWD, deixam de aparecer como valor indisponível.
- [x] Navegador local: quatro listas com dados controlados; paginação com 12 registros; busca + status + moeda + ordenação; campos ausentes; mensagem vazia/indisponibilidade; celular sem overflow da página e rolagem interna da tabela. Prévia controlada removida antes do build. Integração real: totais com PTAX 5,7851; carteira do Cláudio; extrato do Éric com R$ 50.000,00; vínculos de contratos e abertura da consulta de bens. Nenhum registro ou saldo alterado.
- [x] A consulta de bens passa a mostrar o valor na moeda persistida (`currencyCode`), usando o resolvedor existente. Removida a mensagem antiga de tipos indefinidos e traduzido o status Financed para Financiado. Sem campos ou ações novos.
- [x] 432 testes locais (incluindo oito testes preexistentes do usuário fora deste commit), 424 no CI, lint, build e auditoria passaram. A auditoria e a mitigação existente foram preservadas. Em homologação: quatro listas, busca, paginação, ordenação de Depósito, PTAX, carteira do Cláudio, extrato do Éric, vínculos, bens com moeda/status corrigidos, retorno ao extrato e abertura/fechamento de Nova Transação. Vinte ativos publicados conferidos por HTTP e hash. Nenhuma operação financeira executada.
- [ ] **Dados/projeção agregada:** valor de mercado, valorização/variação do patrimônio, capital base/rendimento, tipos de bens, status/código público de grupos sem carteira ledger e contagem total de movimentos não vêm na projeção agregada consumida. Não converter valor declarado/líquido em valor de mercado; não usar a quantidade de `recentMovements` como total. Rotas de patrimônio/contratos/extrato individuais **já existem**; esta observação não solicita rotas duplicadas. Campos sem fonte confirmada ficam indisponíveis.
- [ ] **Reteste do backend:** a resposta do Cláudio ainda inclui Beta Growth Spec encerrado (R$ 261.500,00) junto do contrato QA de R$ 0,20, totalizando R$ 261.500,20 na Strategy. Mantida a resposta; não houve compensação ou exclusão manual no front.
- [ ] **Designer:** definir escopo/formato do Exportar global e estados abertos de Mais Filtros. O CSV do extrato individual já existe. Não foram inventados campos adicionais; o total reutiliza o filtro existente de moeda. Não confundir a consulta legada de bens aberta pelo olho com uma nova tela aprovada no Figma.

Panorama desta rodada: **279 estados, 220 prontos, 50 em revalidação e 9 ajustes**. Implementação existente **96,8%**; prontos **78,9%**. Permanecem 13 superfícies sem frame vinculado para avaliação de Éric; nenhuma nova nesta rodada.

[Resultados e limites](evidence/qa-2026-11-17-wallet-directory/results.json) · [Referências](evidence/qa-2026-11-17-wallet-directory/figma-references.json) · [Contrato HTTP consultado](evidence/qa-2026-11-17-wallet-directory/api-contract.json) · [Publicação](evidence/qa-2026-11-17-wallet-directory/publication.json) · [Verificações em homologação](evidence/qa-2026-11-17-wallet-directory/hml-checks.json).

## Entrega 17/11 — revisão dos editores editoriais

**Publicado em homologação:** `594624c`, [deploy 44196297311 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44196297311), incluindo auditoria, testes, lint, build, upload e ativação. CO04 (Insight), CO05 (Comunicado Oficial), CO06 (Relatório) e o painel editorial EC02 foram comparados com os contextos completos e screenshots recuperados. Não foram adicionados campos ou ações fora do desenho.

- [x] Cabeçalho, ícones nativos, categoria bloqueada, status, proporções, agendamento, capa, notificações e histórico ajustados. Relatório mantém código/versão/período em três colunas; celular em uma. Contraste dos checkboxes corrigido e breadcrumb diferencia edição.
- [x] Anexos complementares passam a acumular seleções sem perder arquivos anteriores nem duplicá-los. Arquivo vazio/inválido não substitui a seleção anterior. Validação assíncrona não atualiza outro tipo de arquivo, componente desativado ou desmontado.
- [x] Navegador local: prévia do Insight, temas, obrigatórios, capa PNG válida e arquivo recusado sem perda, PDF fictício renderizado, WAV, anexos sucessivos, arquivado somente leitura e histórico real. Relatório a 390 px sem overflow. Nenhum comunicado enviado a clientes ou registro alterado.
- [x] 423 testes, lint, build e auditoria passaram. Em homologação: PDF renderizado, áudio com 1 segundo e player pronto, anexos sucessivos preservados/deduplicados, obrigatórios e gravação indisponível sem sucesso fictício, celular sem overflow, prévia/capa do Insight, campos do Comunicado Oficial, arquivado somente leitura e histórico real. Treze ativos publicados conferidos por HTTP e hash.
- [ ] **Front + designer:** CO04/CO05 ainda não têm editor real de blocos/mídia e índice H2/H3. O textarea não atende esse comportamento; dois estados saem de revalidação e entram em ajuste. Faltam as referências abertas dos controles, sem criar um menu ou toolbar por conta própria.
- [ ] **Designer:** CO06 traz índice H2/H3 mas não possui editor de corpo; esclarecer se o índice vem do PDF ou de outra origem. Permanece em revalidação, apesar de composição e arquivos testados. Agendamento não mostra os controles abertos de data/hora nas referências recuperadas.
- [ ] **Backend:** POST/PUT/publish de comunicados já existem. Falta o contrato editorial de tipo, autor, temas, metadados, capa/PDF/áudio/anexos, agendamento e notificações. Sem conversão arbitrária para `category` e sem descartar configurações silenciosamente. Criação editorial e extras não suportados continuam indisponíveis; edição textual existente foi preservada.

**Panorama revisto:** 279 estados, 216 prontos, 54 em revalidação e 9 ajustes; implementação existente **96,8%**. A redução de 97,5% decorre de duas lacunas de implementação agora comprovadas, não de remoção de telas. O painel editorial EC02 foi revalidado; CO04/CO05 não foram encerrados por inferência. Permanecem 13 superfícies sem frame para avaliação de Éric; nenhuma nova nesta rodada.

[Resultados e limites](evidence/qa-2026-11-17-editor/results.json) · [Contrato HTTP atual](evidence/qa-2026-11-17-editor/api-contract.json) · [Publicação e arquivos conferidos](evidence/qa-2026-11-17-editor/publication.json).

## Entrega 17/11 — Crédito: Lista, Cards, Kanban e seleções

**Publicado em homologação:** `f74040a`, [deploy 44187768793 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44187768793), com auditoria, testes, lint, build, upload e ativação. Oito estados revalidados: CR01, CR02, CR03, painel EC01 e EC02.S01–S04. Naquela rodada o painel EC02 completo permaneceu aberto; a revisão complementar de 18/11 abaixo conclui seus componentes, sem considerar a edição comercial integrada.

- [x] Lista com identificação, avatar nativo, badges, valores, contadores, origem/responsável e abertura do registro. Cards com garantia e valores, badges, rodapé e ativos nativos. Kanban renderiza as operações da etapa explícita e abre a operação correta por teclado, inclusive fora da área inicialmente visível.
- [x] Um registro sem etapa comercial não vira quadro vazio nem é colocado em uma etapa a partir do status financeiro. Campo/contador ausente permanece indisponível; zero conhecido é preservado. `PaidOff` entra nas finalizadas e aparece como Quitado.
- [x] Seletor Lista/Cards/Kanban com os ativos selecionados/padrão do Figma; etapas padrão/atual reutilizadas no detalhe. Atualizações recentes mostram Hoje/Ontem com horário; datas antigas permanecem como data.
- [x] Seleção de tipo/cliente: avanço condicionado, consulta real de clientes, máscara da API, seleção, busca que limpa a seleção anterior e retorno preservando o tipo. Nenhuma operação financeira criada nem valor oculto inventado.
- [x] 417 testes passaram; lint, build e auditoria passaram. Componentes reais exercitados localmente com dados fictícios, estados vazios/indisponíveis, teclado, abertura e celular. Prévia removida antes do build. Em homologação: três modos com a consulta vazia real, grupo de finalizadas, celular sem overflow e seleção de tipo/cliente de teste. Criação permaneceu bloqueada sem gravação; os estados preenchidos de etapa e contadores foram testados apenas localmente. Onze ativos publicados conferidos por HTTP e hash.
- [ ] API: GET/POST de empréstimos **já existem**. Falta projeção comercial de etapa, parceiros, propostas, pendências, origem e responsável para preencher o desenho. O POST atual exige `principalAmount`; falta o contrato de criação inicial compatível com a etapa que só escolhe tipo e cliente, além da correspondência com os tipos comerciais. Não pedir uma rota já existente, adicionar campos fora do Figma ou usar valor zero fictício.
- [ ] Seleção de cliente: localidade e outros contatos do exemplo não são devolvidos no card consultado. Não foram criados dados para ocupar essas linhas.
- [x] EC02 completo revalidado em 18/11 conforme a entrega mais recente; criação/edição comercial continuam bloqueios da API. Os números desta seção são históricos.

[Resultados e limites](evidence/qa-2026-11-17-credit-directory/results.json) · [Contrato HTTP verificado](evidence/qa-2026-11-17-credit-directory/api-contract.json). Nenhuma nova superfície sem referência; permanecem 13 para avaliação de Éric.

## Entrega 17/11 — Parceiros de Crédito e estados EC03

**Publicado em homologação:** `f92940d`, [deploy 44180206805 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44180206805), com auditoria, testes, build, upload e ativação. Dez estados retirados de revalidação: CR08, CR09 (regras de Imóvel), CR10 e painel/variantes EC03. A revisão da tabela de parceiros também avançou, mas CR07 completo permaneceu aberto naquela rodada (concluído na revisão complementar de 18/11); não houve aprovação por inferência das demais telas de Crédito.

- [x] Formulários com largura, progresso, upload, ícones nativos e campos existentes do desenho. Continuar só habilita com nome, tipo e produto. Modal de regras usa os 895 px do frame, sem limite acidental de 560 px.
- [x] Retorno preserva os dados locais; edição recebe nome, tipo e produtos do parceiro selecionado. Valores, percentuais e intervalos inválidos são recusados. Garantia não aceita dispensa LTV obrigatório; os três badges e o lápis da linha seguem EC03.
- [x] Detalhes: abas selecionadas/padrão, teclado, troca de parceiro sem dados anteriores, indisponibilidade sem conteúdo fictício. Tabela usa identificação, ícone, badges, comissão localizada e abertura direta, sem menu de ações extra.
- [x] 412 testes, lint e build passaram; instalação limpa isolada e auditoria com mitigação verificada passaram. Upload local validado com arquivos fictícios (inválido e PNG válido); estados de erro e responsividade conferidos. Em homologação: obrigatório/avanço, modal de regras com 895 px, ícones nativos/chevron de 16 px e celular sem overflow após estabilização responsiva. Salvar permanece indisponível sem simular sucesso; teste encerrado sem gravar dados. A prévia controlada fica apenas nas evidências e foi removida do produto.
- [x] Reutilizada no Admin a mitigação conservadora de picomatch já aplicada no portal. A auditoria inteira continua executada; novos alertas altos/críticos, fonte alterada ou outra cópia do pacote bloqueiam. Não foi feito downgrade do Quasar nem desativada auditoria.
- [ ] Backend: OpenAPI atual não contém rotas de consulta/gravação de parceiros, logo, produtos habilitados e catálogos de regras. Não há persistência integrada homologada; nenhum sucesso foi simulado. Habilitação não é inferida da simples seleção de produto oferecido.
- [ ] Designer: CR09 traz regras para Imóvel; os outros produtos não recebem os campos de imóvel por suposição. Precisam de referência/regra própria para concluir seus detalhes.
- [ ] Continuam 65 estados em revalidação e 7 ajustes de front. A lista geral de Crédito não foi declarada pronta nesta rodada.

[Resultados e limites](evidence/qa-2026-11-17-partners/results.json) · [Contrato HTTP consultado](evidence/qa-2026-11-17-partners/api-paths.json). Nenhuma nova superfície sem referência: permanecem 13 para avaliação de Éric.

## Entrega 17/11 — revisão dos 85 estados pendentes

**Publicado em homologação:** `d7553f7`, [deploy 44167286327 aprovado](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44167286327), incluindo upload e ativação. Novos chunk e ativos conferidos por HTTP. A rota publicada continua protegida por Nível 3 para a sessão atual; estados preenchidos foram testados localmente com dados controlados. Listas de alavancagem e variantes internacionais do cadastro. Nove estados de front revalidados localmente; um reclassificado como ajuste comprovado (Japão). Os outros 75 continuam abertos: não foram aprovados por inferência.

- [x] Alavancagens Ativas, Em Simulação e Quitadas: composição, rótulos, ícones nativos, expansão, percentuais conhecidos e dados indisponíveis. Troca de abas sem manter painel anterior. Filtro de parcelas pendentes passa a remover parcelas pagas; falhas preservam a seleção.
- [x] Componentes antigos de pagamento deixam de usar desconto fixo, chave Pix de exemplo e sucesso simulado. Sem dados/adaptador a ação fica indisponível; comprovante recusado não avança. Preparação visual não encerra os três frames de pagamento: confirmação final e fluxo integrado ainda precisam revisão.
- [x] Cadastro internacional: seis variações comparadas; subdivisões reais nos selects existentes de conta nova, país emissor preenchido pelo catálogo e retomada do passaporte. Consulta/envio usam o `countryId` do país emissor, independentemente da residência. Nenhum campo novo.
- [x] 477 testes passaram; lint, build e auditoria passaram. Navegador local com componentes reais: estados preenchidos, vazios, falha/retry, datas, passaporte e responsividade. Prévia controlada removida antes do build.
- [ ] Japão: implementar preenchimento por código postal conforme o desenho. A indisponibilidade é explícita; não há sucesso fictício nem pendência de API inventada.
- [ ] API/configuração: definições de Passaporte consultadas retornam 200 para Brasil/Portugal e 404 para os seis outros países emissores consultados. Isso não bloqueia automaticamente um residente desses países que possua passaporte emitido em país atendido. Verificar os tipos nacionais e combinações aprovadas antes do teste integrado internacional.
- [ ] Pagamentos/cronograma: completar o fluxo apenas com cotação, cronograma e confirmação reais; nenhum débito/transação foi executado nesta rodada. Não confundir listagem disponível com endpoint de pagamento.

[Resultados e limites](evidence/qa-2026-11-17-revalidation/results.json) · [Índice dos 85 estados](evidence/qa-2026-11-17-revalidation/revalidation-85-index.json). Nenhuma nova superfície sem referência; permanecem 13 para Éric. [Publicação e arquivos conferidos](evidence/qa-2026-11-17-revalidation/publication.json). A sessão de homologação não permite validar os estados preenchidos por causa do Nível 3; essa restrição não foi contornada.

## Entrega 17/11 — mitigação do deploy e documentação de imóvel

**Publicado em homologação:** `2e4ed10`, incluindo o lote anterior `265dd49`. [CI 44149644465 aprovado](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44149644465): auditoria, testes, build, upload e ativação. Chunk e seis ativos novos conferidos por HTTP. A rota publicada carregou a proteção de Nível 3; a sessão atual não permite comparar a tela inteira em homologação. Os estados preenchidos foram validados no navegador local, sem contornar o nível.

- [x] Proteção conservadora de `picomatch` aplicada no postinstall e verificada por versão/SHA-256; instalação limpa e regressões com timeout passaram. A auditoria integral continua ativa. Só o advisory exato, já mitigado no código instalado, e os seus efeitos transitivos são aceitos; novos alertas altos/críticos continuam bloqueando. O relatório npm ainda lista o alerta por não existir release oficial corrigida.
- [x] Frame 1:54430: oito grupos documentais, ativos nativos, dois arquivos de identificação, remoção, falha/retry, leitura, estado sem API e responsividade. 461 testes passaram. Nenhum campo/ação extra.
- [x] Prévia controlada e dados fictícios ficam apenas nas evidências; harness removido antes do build/publicação.
- [ ] Validação integrada de upload/retomada/remoção e ajuda depende da API da solicitação. Não confundir com documentos de empréstimos já cadastrados.
- [ ] Seis ajustes restantes: quatro detalhes extensos de empréstimos, documentação de automóvel com inconsistência no desenho e extrato corrigido; as 85 revalidações seguem individualmente no inventário. Isso não significa seis telas novas nem 100% homologado.

[Evidências e limites](evidence/qa-2026-11-17-deploy-documents/results.json) · [Publicação](evidence/qa-2026-11-17-deploy-documents/publication.json). Nenhuma nova superfície sem referência; 13 anteriores continuam registradas para Éric.


## Entrega 17/11 — catálogo e estados de ofertas de empréstimos/consórcio

**Publicação deste lote bloqueada:** commit `265dd49` enviado, mas [CI 44140408435](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44140408435) falhou em `npm audit` por `picomatch`, ainda sem versão corrigida publicada. Não chegou a upload/ativação. Não houve validação desta versão no navegador de homologação; os testes de estados preenchidos são locais e controlados. A auditoria de segurança foi preservada.

- [x] Alavancagem nos três temas, opções de garantia/consórcio, modelos de veículo/FIPE, pré-ofertas, ofertas finais, lista/cards de consórcio e confirmações: composição conforme referências recuperadas, sem campos ou ações extras.
- [x] Estados preenchidos, indisponíveis, vazios, falha/retry, seleção por teclado, respostas antigas, alteração de prazo/valor e prevenção de confirmação/duplicação indevida testados com componentes reais no navegador local. 449 testes automatizados, lint e build local passaram.
- [x] Harness e dados fictícios removidos antes da publicação; sucesso exige resposta explícita do envio. Rotas sem integração mostram indisponibilidade.
- [ ] Homologação integrada de simulação/ofertas/envio/FIPE: endpoints não estão no OpenAPI consultado. GET de empréstimos, documentos e histórico já existem; não são pendências de criação de rota.
- [ ] Concluir os quatro detalhes extensos (1:50960, 1:51347, 1:51728, 1:52034), dois estados de documentação (1:54430, 1:54617) e o extrato corrigido (2161:281), concluído na revisão de 18/11 descrita no topo. A contagem de sete ajustes é histórica; as demais revalidações seguem no inventário.
- [ ] Designer: esclarecer ações editáveis dentro de empréstimo Ativo, divergência dos limites da opção Imóvel e título/campos de imóvel/IPTU no frame documental de automóvel. Não foram criados campos por suposição.

Evidências e limites: [resultados](evidence/qa-2026-11-17-loan-offers/results.json), [contrato HTTP consultado](evidence/qa-2026-11-17-loan-offers/api-paths.json), [publicação e smoke](evidence/qa-2026-11-17-loan-offers/publication-assets.json). Nenhuma nova superfície sem referência: permanecem 13 para avaliação de Éric. Teste local controlado não significa fluxo financeiro homologado.


<!-- frontend-no-reference:start -->
## Telas e adaptações sem frame vinculado — avaliação de Éric

Superfícies encontradas no código atual sem frame equivalente vinculado no inventário recuperado, para avaliação de Éric. Ausência de vínculo não prova ausência em todo o arquivo Figma. Inclui telas legadas, acessos auxiliares e adaptações autorizadas; não significa que todas foram criadas nesta entrega. **Não entram nas 307 telas/estados do percentual.** Nenhuma nova tela sem referência foi criada no lote de 17/11; os novos detalhes e estados de Transações têm IDs específicos abaixo.

| Superfície | Origem | Avaliação pendente |
| --- | --- | --- |
| Admin · Formulários · `/dataManagement/forms` | Integração administrativa anterior | Acesso em Configurações autorizado pelo usuário; confirmar desenho específico. |
| Admin · Catálogo de Bancos · `/dataManagement/banks` | Integração administrativa anterior | Acesso em Configurações autorizado pelo usuário; C35 trata logos, não substitui o frame deste catálogo. |
| Admin · Configuração documental · `/dataManagement/document-settings` | Integração administrativa anterior | Acesso em Configurações autorizado pelo usuário; avaliar composição de lista/edição. |
| Admin · Leads · `/dataManagement/leads` | Tela legada do projeto | Referência arquitetural de CRUD, sem frame próprio vinculado ao inventário atual; avaliar escopo e acesso. |
| Admin · Assessores · `/dataManagement/assessores` | Tela legada do projeto | Referência arquitetural de CRUD, sem frame próprio vinculado ao inventário atual; avaliar escopo e acesso. |
| Admin · Edição de LP · `/edit-lp` | Tela legada, fora da revisão de cadastro/finanças | Confirmar se integra a entrega atual; não foi criada ou homologada neste lote. |
| Admin · Registro de usuário legado · `/auth/register` | Rota legada de autenticação | Sem frame administrativo vinculado. Não confundir com o wizard de cadastro da Área do Cliente. |
| Admin · Validação de token legada · `/auth/token-validation` | Rota legada de autenticação | Confirmar uso e vínculo com a recuperação/ativação aprovada; não criada neste lote. |
| Admin · Consulta genérica de carteira por cliente · `/transaction · Consultar carteiras de um cliente` | Composição auxiliar anterior à listagem global | Avaliar manutenção do acesso auxiliar e do formulário de exportação; não equivale aos cards globais do Figma. |
| Cliente · Etapa profissional antes dos documentos · `/cadastro/etapa-4` | Adaptação autorizada pelo usuário, designer e QA | Troca das etapas e inclusão de ocupação/empregador autorizadas por regra do negócio. Moedas têm definição posterior de retirada; conferir frente ao desenho atualizado. |
| Cliente · Aceites reutilizados na revisão final · `/cadastro/etapa-7` | Adaptação autorizada pelo usuário | Usuário autorizou reutilizar o bloco de aceite na etapa 7 porque os termos versionados exigiam sessão; avaliar incorporação ao Figma. |
| Cliente · Campos obrigatórios complementares do patrimônio · `/system/config/profile · Patrimônio` | Adaptação autorizada pelo usuário | Marca, ano e valor foram autorizados quando exigidos pela criação da API. Confirmar desenho consolidado; não são telas adicionais inventadas neste lote. |
| Cliente · Valores após selecionar modalidade da oferta · `/system/contracts · Quero Conhecer · passo 3` | Campos condicionais já existentes no fluxo reutilizado | Os seis frames P05 recuperados mostram o passo 3 sem seleção; vincular o estado selecionado e seus campos de valor ao desenho correspondente. Não foram acrescentados campos neste lote. |

Registro verificável por arquivo: [13 superfícies/adaptações](FRONTEND-SEM-REFERENCIA-FIGMA.json). Algumas são rotas legadas; outras são blocos dentro de telas já contadas. O registro não representa 13 telas novas nem uma aprovação visual.
<!-- frontend-no-reference:end -->

## Empréstimos e alavancagem · 17/11

- [x] **Imóvel — 6 estados:** valor, motivo, informações iniciais, complemento pessoal e duas partes das informações do imóvel. Referências `1:50860`, `1:52217`, `1:52330`, `1:52424`, `1:52520`, `1:52616`. Ativos nativos, stepper conforme desenho, somente os campos existentes. Corrigidos validação, CPF condicional, CEP/número, saldo a pagar e retorno.
- [x] **Automóvel — 4 estados iniciais:** `1:53739`, `1:53839`, `1:53960`, `1:54054`. Dados de perfil reais e mascarados; sem empresário/casamento/renda fictícios; rascunho separado do imóvel e do consórcio.
- [x] **Consórcio — crédito e parcela:** `1:55357`, `1:55448`. Valores independentes por aba, teclado, limites e rota de ofertas corrigida. Ofertas reais seguem indisponíveis.
- [x] **Colateral — motivo e valor:** `1:55709`, `1:55832`. Campos obrigatórios, ordem do desenho e navegação acessível; nenhuma taxa ou sucesso local fictício.
- [ ] **Revalidar parcelamento e resumo colateral** (`1:55919`, `1:56020`): composição e estados indisponíveis implementados/testados; falta API para os valores reais e validação do estado preenchido. Aceite/envio ficam bloqueados sem condições reais.
- [ ] **Veículo — catálogo/FIPE** (`1:54146`): corrigidos rótulos/condicionais e retirados modelos e valores fictícios. Composição preenchida/seleção ainda requer conclusão quando houver catálogo e referência FIPE. Continua como ajuste, não foi declarado pronto.
- [ ] **Demais estados P06:** ofertas preenchidas, uploads vinculados ao pedido, análise/conclusão, detalhes e variantes restantes continuam no inventário, sem promover o grupo inteiro a pronto.

**Publicação:** portal `2bc8d70`, [pipeline 44099385877](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44099385877) concluído com upload/ativação. Chunks e ativos novos confirmados em `hml.strategyanalytics.com.br`. Nas três rotas, a sessão real continua corretamente bloqueada abaixo do nível 3; isso não é aprovação integrada do pedido.

**Testes:** 438 testes do portal, lint, build e diff do commit passaram. Navegador: componentes reais com leitores controlados em 1920×1080 e 390×844, avanço inválido/válido, retomada, teclado, retry e ausência de overflow. A prévia foi removida antes da publicação. Não equivale a uma solicitação integrada em homologação; a conta real usada permanece abaixo do nível 3 e o bloqueio foi preservado.

**API retestada:** cliente tem consultas de empréstimos/documentos/histórico, mas o OpenAPI publicado não expõe simulação/ofertas/FIPE nem criação/envio/vínculo dos documentos da solicitação do cliente. Esses são bloqueios integrados reais. Não foi aberto novo bloqueio de designer neste lote.

**Referências para Éric:** nenhuma nova tela sem referência criada; mantidas as 13 superfícies/adaptações anteriores no registro próprio, fora dos 279 frames. O estado vazio/indisponível da API não foi contado como uma tela nova.

Evidências e limites: [resultado desta rodada](evidence/qa-2026-11-17-loans/results.json), [rotas publicadas](evidence/qa-2026-11-17-loans/api-paths.json) e [ativos nativos](evidence/qa-2026-11-17-loans/native-assets.json).

## Detalhes de Transações e oferta de contrato · 17/11

### Front entregue e referências

- **MD06 / MD06.1 / MD06.3:** substituído o detalhe lateral legado pelo modal aprovado, sem acrescentar campos. Dados/status/ações reais, observação, original da correção e histórico independente por registro. Links usam o ID real; resposta de outro registro é rejeitada. Ações sem permissão ficam desabilitadas. A transação original tem carregamento/erro próprio, sem esconder os demais dados.
- **E04 / E05 / E06 / E11:** observação opcional ao aprovar, motivo obrigatório ao reprovar/cancelar e frase exata `CONFIRMAR` ao executar. Depois reutilizam **MD07**, sem antecipar escrita. Motivo, versão e permissão são conferidos novamente; alteração obsoleta não chega à confirmação.
- **E08:** modal com PDF e descrição do desenho; validação de arquivo e preservação após falha. O botão abre quando `availableActions` autoriza. Não se faz upload isolado sem confirmar os parâmetros de classificação/vínculo. A API de anexar existe, mas essa associação ainda não está definida para o comprovante deste fluxo.
- **MD06.2 / MD08:** retomada da observação, Salvar desabilitado sem alteração, ícones, campos e linhas das origens no padrão recuperado. Observação inalterada não é duplicada; retry de uma nota falha não repete valor/banco já gravados. Redução multiorigem e troca de comprovante permanecem protegidas enquanto não houver contrato compatível.
- **Listas:** erro recebe tom negativo e tratamento riscado nos campos do lançamento; corrigido contraste do estado vazio. Abrir um modal/confirmar uma etapa não recarrega inutilmente as duas tabelas.
- **P05 (seis frames de oferta):** recuperação completa dos modais revelou que o fluxo **já estava ligado** à página Contratos. Corrigido o registro de “desconectado”; variante de oferta tem largura, espaçamento, setas e switches ajustados, com a arte nativa do estado enviado. O fluxo de solicitação existente é reutilizado. Os seis frames passam a **implementado/revalidar**, pois a página de fundo e o estado selecionado dos valores ainda não têm comparação integral. Isso não representa seis telas novas implementadas neste lote.

### Verificações e limites

- [x] Testes automatizados dos estados: motivos vazios, frase exata, arquivo inválido, erro com retenção, fechamento durante consulta, versão/permissão alterada e separação entre preparação e escrita.
- [x] Navegador local com API real: detalhes de solicitação e passagem de reprovação para senha, sem confirmar a operação. Oferta: abertura, passos 1–5 e envio indisponível preservando escolhas.
- [x] Dados controlados: aprovar/executar/cancelar, detalhe corrigido com original, formulário preenchido, redução protegida e arte de sucesso da oferta com retorno. **Nenhuma solicitação financeira, correção ou upload real foi executado nesta rodada.**
- [x] 390px reais: detalhes/correção e oferta sem overflow horizontal no modal; capturas separadas de dados reais e controlados na pasta de evidências. Prévia de sucesso é exclusivamente controlada, sem prova de envio.
- [x] Lint e build dos dois projetos aprovados; **402 testes locais do Admin (394 versionados + 8 preexistentes do estudo)** e **430 do Cliente** passaram. Diff check dos arquivos deste lote aprovado; Swagger preexistente com whitespace mantido fora da entrega. Assets nativos não vazios, nomes e dimensões verificados.
- [x] Publicado: Admin aplicação `fa37752`, release `5d42fdf`, [deploy 44091747778](https://github.com/Statregy-Analytics/strategy-control/actions/runs/44091747778); Cliente `9b3b4ba`, [deploy 44091564550](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/44091564550). Ambos com build, upload e ativação concluídos.
- [x] Reteste no Admin publicado: detalhes reais, reprovação até a senha sem envio, cancelamento vazio bloqueado, anexo vazio bloqueado, depósito do Cláudio de R$ 25.000,00 e abertura/fechamento da correção. Imagens nativas carregadas, detalhe sem overflow horizontal. Não houve confirmação financeira.
- [x] Reteste no Cliente publicado: cinco passos, seleção de objetivo/período/modalidade/valor/ativo/região, envio indisponível sem sucesso falso e Voltar mantendo o ativo escolhido. Em 390px, modal com largura/scrollWidth de 326px. Prévia enviada ficou exclusivamente no harness local controlado, removido antes do build.
- [x] E08 local com registro real: PDF fictício de 615 bytes selecionado; tentativa protegida manteve arquivo/descrição. Nenhum upload/vínculo foi enviado. A evidência não homologa persistência documental.

**Pendências reais:** a API não informa valor extraído do comprovante nem data específica da correção no DTO de detalhe; ficam indisponíveis, sem copiar o valor da transação ou a data da última atualização. Falta confirmar tipo/país/role do arquivo de comprovante sem acrescentar campos ao desenho. EditTransactionRequest não substitui a observação original; o endpoint de notas apenas acrescenta. A redução multiorigem do MD08 não cabe no corpo escalar atual. O extrato corrigido P01.1 foi concluído no frontend em 18/11; a projeção integrada completa permanece discriminada, sem impedir a entrega visual. O OpenAPI atual só tem consulta/detalhe/documentos/histórico de contratos no cliente: não tem envio dessa solicitação; o front preserva as respostas e não apresenta sucesso.

O registro de **13 superfícies/adaptações sem frame vinculado** está no início deste checklist, separado do percentual e com a origem de cada composição para avaliação de Éric. Não representa 13 telas novas. Os fundos completos da oferta, campos condicionais de valor e apresentação das bandeiras ainda permanecem na revalidação integral, sem aprovação por aproximação. **Não foi preparada mensagem ao QA ou backend.**

## Carteiras globais, Crédito e Comunicados · 16/11

### Entregue no frontend

- **Carteiras globais:** conectadas aos endpoints de clientes/cards, carteiras e portfólios individuais; a projeção inclui depósitos, capital em contratos e patrimônio. Consulta completa/paginada, no máximo quatro portfólios simultâneos, descarte ao sair da página e validação do dono da resposta. Clientes com bens e sem carteira no ledger não são omitidos.
- **Total seguro:** valores separados por moeda; não soma BRL com USD/EUR. Falha de um cliente mantém as demais linhas, mas deixa o total global indisponível; falha geral tem retry. Valor ausente não vira zero, rendimento nem conversão. API real consultada: **14 portfólios, 2 carteiras do ledger e 10 agrupamentos por cliente/tipo**. Totais BRL: Depósito **75.000,00**, Strategy **261.500,30**, Patrimônio **1.609.936,25**; moedas estrangeiras preservadas separadamente. [Composição](evidence/qa-2026-11-16-global-review/api-composition.json).
- **Listagem de carteiras:** Cards/Lista, pesquisa por cliente/ID/carteira/tipo/moeda, filtros conhecidos de tipo/status/moeda, ordenação por valor somente em moeda comparável e paginação. Cards e ícones recuperados, nomes e IDs contidos no espaço, valores com separadores do desenho. Abrir Carteira reutiliza a visão do cliente; Ver Movimentações abre o extrato real já existente, com foco na tabela e sem reutilizar a tela de exportação no lugar das entradas; as vistas específicas reutilizam contratos e patrimônio existentes. Atualização global ligada às alterações financeiras e patrimoniais.
- **Crédito:** ícones nativos, filtro de tipo com valores reais, contadores das abas com dados carregados, Lista/Cards/Kanban com seleção visível, sete colunas do Kanban e card preenchido no padrão recuperado. Campos de funil sem resposta continuam indisponíveis. CR04/CR05 com etapas, ícones, retorno e busca completa de clientes; documento mascarado/contato da API, seleção limpa ao mudar a busca. Aba Parceiros usa a busca apropriada e Criar Parceiro, sem os filtros de operação indevidos.
- **Comunicados:** ordem Tipo → Status → Redator e métricas/ícones/cores alinhados ao CO01; status, busca sem resultado e retorno conferidos. CO08 formal percorrido em desktop/celular, com fechamento e conteúdo controlado. Não foi inventado tipo editorial a partir de category.

### Testes e publicação

- [x] Admin: lint, build e **395 testes locais** aprovados (**387 versionados + 8 de estudo preexistentes**). Oito testes novos cobrem paginação, cliente sem ledger, composição por moeda, falha parcial/total, dono incorreto, concorrência/descarte, valor desconhecido, busca de crédito e formato monetário.
- [x] Navegador local/API real: carteiras globais, leitura dos depósitos do Éric/Cláudio, pesquisa, abertura das listas e seleção de cliente no Crédito. Bloqueio de criação sem contrato HTTP compatível, retorno sem sucesso falso. Listagem de Crédito vazia real; não houve criação de empréstimo ou operação financeira.
- [x] Dados controlados: card de Crédito preenchido com teclado; carteira com duas moedas, zero e valor desconhecido; lista, busca vazia, filtro USD; CO08 formal e fechamento. Harness removido antes do build.
- [x] Celular de **390px**: carteiras reais, carteira controlada e prévia formal sem overflow horizontal. Ícones conferidos em dimensões nativas, incluindo chevrons de 16px.
- [x] Leitura independente da API arquivada e comparada com a projeção exibida. Não houve novos documentos, notificações, publicação de conteúdo ou débito/crédito durante esta rodada.
- [x] Publicado no Admin: aplicação `5ae07eb`, release `90af6dd`, [deploy 43990656983](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43990656983) concluído com sucesso, incluindo upload/ativação. Reteste publicado: totais por moeda, 10 agrupamentos, pesquisa do Éric e Lista; extrato do Cláudio `REQ-2026-E0320E63` de R$ 25.000,00, carteira Free correta. Movimentações desabilitadas nos agrupamentos sem ledger; nenhum extrato de Depósito reutilizado para Strategy/Patrimônio.
- [x] Crédito publicado: Cards/Kanban, tipo → seleção real do Cláudio → Voltar/Cancelar, sem criar operação; Parceiros com toolbar própria e limite de API. Comunicados publicado: filtro Arquivado, busca vazia/retorno e ícones carregados. Os 49 SVGs foram conferidos no source/build; runtime de carteiras, Crédito e Comunicados sem imagens quebradas. Screenshots/snapshots publicados na pasta de evidências.
- [x] Diff check dos arquivos deste lote aprovado. Swagger preexistente com whitespace preservado fora dos commits. Não houve teste integrado de criação de Crédito, publicação editorial, conversão integral do cabeçalho ou movimentos virtuais; esses limites permanecem abertos abaixo.

### Limites reais e trabalho que continua

1. **API de carteiras:** os endpoints usados existem e passaram. O extrato é vinculado ao tipo e ao ID real da carteira: não se usa movimentação de Depósito como se fosse Strategy/Patrimônio. No ambiente atual, apenas duas carteiras Free têm vínculo de ledger; Ver Movimentações fica indisponível nos agrupamentos sem esse vínculo. A consulta por walletId já existe e passou; falta confirmar a projeção/vínculo de movimentos dos agrupamentos virtuais, sem cobrar novamente essa rota. Faltam metadados consolidados para alguns agrupamentos virtuais, como código público/status da carteira sem ledger e valores de posição atual/valorização/rendimento. Esses campos ficam “—”; saldo contábil não substitui posição atual. Não cobrar novamente listagem de carteiras ou portfólio. Cotação `/admin/exchange-rates/latest` também existe: a comparação/conversão completa do cabeçalho desenhado continua na revisão do front, não é ausência desse endpoint.
2. **Crédito:** GET /admin/loans é informativo. O DTO não traz etapa de CRM, parceiros/propostas, pendências, responsável/origem e cronograma. Criar a operação do CR05 com somente cliente/tipo não é atendido pelo corpo de criação de empréstimo, que exige valor; não foi inventado esse valor nem outro campo. Parceiros, produtos oferecidos/habilitados, regras, comissões e materiais permanecem com dependência HTTP/decisão já documentada. “Indisponível” no funil não é um zero homologado.
3. **Comunicados:** AnnouncementResponse não informa tipo editorial (Insight/Comunicado Oficial/Relatório), versão, redator e contagem de anexos. category não equivale a esses tipos. Os endpoints de texto/status existentes continuam reutilizados; não afirmar que faltam. Metadados editoriais, mídia e agendamento permanecem na fila de integração/revalidação específica.
4. **Designer/referência:** filtros adicionais das vistas dedicadas de carteiras não têm painel aberto recuperado; permanecem os filtros conhecidos, sem criar outro formulário. A revisão integral dos cabeçalhos/listas de carteiras, do CRM completo e dos quatro estados do editor editorial **não foi encerrada por este lote** e permanece na contagem de revalidação. A prévia controlada não comprova persistência desses metadados.

O panorama atual é gerado por frame no início do documento; não se marcou o módulo inteiro como pronto a partir de uma tela vazia. [Evidências deste lote](evidence/qa-2026-11-16-global-review/).

## Revisão conjunta de estados — Transações e Lógicas · 16/11

**Escopo desta rodada:** E07, E09 e E10 de Transações; revisão em navegador dos seis componentes/variantes de L04 já publicados. Não representa conclusão integral de T03, Crédito, Comunicados ou dos 279 frames. O inventário percentual antigo permanece histórico; esta seção registra a validação incremental, sem reaproveitar os percentuais como se fossem uma nova medição.

| Referência | Resultado do front | Validação / limite |
| --- | --- | --- |
| E07 · `1484:86822` | Modal glass com descrição obrigatória, Voltar e Confirmar Ação; respeita availableActions e versão; texto preservado em erro, bloqueio de envio duplicado. Status e ação traduzidos. | **API real + navegador:** `REQ-2026-CF7A287A` passou de AwaitingReceipt para CorrectionRequested e depois Canceled, com motivo e senha no cancelamento. Zero execuções e zero lançamentos. A criação da massa foi por API; isso não homologa o formulário bancário, que mantém o bloqueio de moeda. |
| E09 · `1484:86864` | Documento vinculado abre o painel aprovado; Download PDF usa a rota autenticada existente. Download mantém o painel aberto; Confirmar Ação/Voltar encerram sem outra escrita. | **API real + navegador:** comprovante fictício do depósito do Éric baixado; consulta independente confirmou resposta com cabeçalho PDF. Não houve novo upload ou vínculo documental. |
| E10 · `1484:86887` | Observação Interna no modal aprovado, com confirmação, erro e retenção do texto; substitui o formulário inline legado. | **API real + navegador:** nota gravada e relida na transferência fictícia cancelada `REQ-2026-1F08A2D4`. Sem alteração financeira. |
| L04 · EC01 Identidade `1484:79229` | Conferidos nome, descrição, ID automático bloqueado, status, moeda, ícone e cor. | Navegador local, componentes reais; seleção/reflexo na prévia e criação integrada percorridos sem salvar motor. Tipo operacional continua sem catálogo da API. |
| L04 · prévias Alpha/Delta/Atlas `1484:79361`, `1484:79457`, `1484:79553` | Variantes conferidas com referências recuperadas; mudanças de nome, ícone, cor e BRL/USD refletem na prévia. | Dados controlados no navegador; não são motores persistidos nem prova de performance operacional. |
| L04 · Frequência `1484:79652` e Fechamento Soberano `1484:79941` | Conferidos composição, campos bloqueados, dados ausentes e cálculo 100 + 10% = 110. | Navegador local desktop/celular e fluxo de criação integrado. Intervalos, atualizações e persistência operacional ainda dependem da API; nenhum valor operacional fictício foi gravado. |

### Verificações desta rodada

- [x] Conferência visual dos três modais com contexto completo e imagens do Figma; ícone original baixado como asset local.
- [x] E07: abertura/cancelamento em pedido existente sem alterá-lo; envio integrado em registro fictício próprio, histórico e cancelamento final confirmados.
- [x] E09: download integrado do comprovante existente e confirmação sem nova chamada de escrita. Erro/retry do painel exercitados em dados controlados e testes.
- [x] E10: vazio não envia; nota persistida e relida; falha controlada preserva o texto, sem sucesso falso.
- [x] Celular de 390px: modal de observação e componentes de Lógicas sem overflow horizontal. Screenshots e snapshots em [evidências](evidence/qa-2026-11-16-state-review/).
- [x] Crédito: estado vazio real consultado. Comunicados: listagem com publicado/arquivado e navegação do publicado percorridas, sem escrita. **Smoke tests; não encerram a comparação integral dos grupos R01/M01/M03.**
- [x] Admin: lint e build aprovados; **387 testes locais = 379 versionados + 8 de estudo preexistentes**, incluindo seis novos testes de falha, duplicidade, descarte, versão/permissão, correção e observação. Área do Cliente sem alteração nesta rodada.
- [x] Harness temporário removido antes do build. `git diff --check` dos arquivos desta entrega aprovado. A verificação global apontou whitespace no Swagger modificado anteriormente no worktree; essa alteração alheia foi preservada e não entra no commit.
- [x] Publicado em **0ccab41**, deploy **43972715009** concluído com sucesso (testes, lint, build, upload e ativação). Smoke tests no Admin publicado: histórico de correção traduzido, E10 abrir/preencher/Voltar, E09 baixar/Confirmar, E07 abrir/preencher/Voltar sem alterar o saque existente e criação/prévia de Lógicas sem salvar. Console sem erros na conferência de Transações. [Evidências publicadas](evidence/qa-2026-11-16-state-review/published-correction.txt).

### O que continua aberto, sem transferir trabalho de front para o backend

- **Front/validação:** os demais estados de T03 e a comparação integral das telas de Crédito/Comunicados continuam na fila. A listagem global de carteiras ainda não está conectada ao componente: `GET /admin/wallets` existe. Não solicitar sua criação novamente. A resposta traz saldo nativo por carteira/moeda, não o consolidado completo com contratos, patrimônio e rendimento; não apresentar somente Applied como capital Strategy completo nem somar BRL com USD.
- **Backend já confirmado:** tipo de documento bancário para upload/vínculo de comprovante; moeda das contas; confirmação do saque; correção multiorigem; persistência/configuração operacional do motor e funil/parcelas de crédito permanecem nos limites descritos abaixo. Ações RequestCorrection e AddObservation e download de documentos **existem e passaram**, portanto não são pendência de API.
- **Designer:** não houve nova necessidade de desenho nesta rodada; as decisões anteriores sobre distribuição/importação e painéis não desenhados continuam separadas nos itens respectivos.

[Resultados integrados do depósito e comprovante](evidence/qa-2026-11-16-state-review/api-results.json). Os dados controlados foram usados somente para os estados sem massa/contrato operacional, sem publicar fixtures nem criar campos ou ações extras.

## Fechamento conjunto de pendências funcionais · T01/T02, P01/P06 e L02 · 16/11

Esta rodada reúne os ajustes funcionais que ainda estavam na fila. **Não declara todos os 279 frames/temas comparados.** A revisão visual integral dos grupos marcados como validação pendente continua separada; não é falha presumida do backend. Os números percentuais da auditoria anterior são uma fotografia anterior às entregas 136–141 e a este lote, não um novo percentual medido.

| Grupo | Front entregue nesta rodada | Limite atual |
| --- | --- | --- |
| T01/T02 — Transações | MD01–MD04/MD04.2 em modal compacto, seleção separada do formulário, Voltar e campos na ordem aprovada, sem o resumo extra do painel legado; adapter de criação com catálogo/IDs reais, consulta de saldo antes de gravar, transferência para outro cliente, confirmação MD07 com senha, motivo obrigatório ao recusar/cancelar, edição pendente por PUT + observação separada com retomada parcial, correção com origens consultadas e links original/correção. | Não classificar envio bancário, upload, redução multiorigem ou execução final como homologados: bloqueios específicos abaixo. |
| P01 — Saque | Pai do modal e rota direta conectados ao adapter; rota direta carrega saldo real; resolução do currencyId pela carteira Free; recuperação reutiliza o formulário existente. Nenhum campo do desenho foi retirado. | DTO do saque não recebe a senha e contas não informam moeda. Adapter recusa confirmar sem esse contrato; não descarta a senha nem mostra sucesso. |
| P06 — Empréstimos/alavancagem | Minhas Alavancagens usa GET /client/loans completo/paginado, grupos e dívida por moeda; detalhe por ID lê a API. Bloqueio consulta nível real e protege rotas diretas. Removidos dados/valores padrão fictícios e sucessos de upload/pagamento simulados. Ofertas e parcelas simuladas sem endpoint ficam com erro/retry em vez de ofertas falsas. O colateral não chega à confirmação final local; uma etapa final restaurada é limitada à etapa anterior ao envio. | Faltam dados de parcelas/etapas, ofertas/propostas/simulações/solicitações e pagamentos. Listagem informativa já existe e está integrada; não cobrá-la novamente. |
| L02 — Motor ativo | Composição da linha ativa conforme 1484:77384, Pausar/Editar/Entrar, navegação existente e valores indisponíveis preservados. Status ativo exige status explícito, nunca isSelectable. | Catálogo não retorna estado operacional/métricas e não há pausa operacional. Pausar fica desabilitado; frame preenchido validado com fixture controlada. |

### Testes executados

- [x] Admin: lint, build, diff check e **381 testes locais (373 versionados + 8 do estudo preexistente)**. Incluem testes de saldo insuficiente/desconhecido, currencyId real, destinatário diferente, senha, falha sem sucesso falso, limpeza da senha, edição parcial e correção sem origem presumida.
- [x] Cliente: lint, build, diff check e **430 testes**. Paginação completa, descarte de consulta obsoleta, dívida separada por moeda, valores desconhecidos, nível real e bloqueio do saque sem confirmação de senha suportada.
- [x] Navegador local real: transferência fictícia de **R$ 0,01** entre Éric e Cláudio. Senha incorreta rejeitada; senha válida criou `REQ-2026-1F08A2D4` em PendingValidation. Cancelamento com motivo/senha válido concluído. Não foi aprovada nem executada. Estado final Canceled, **zero execuções e zero lançamentos**; saldos/reservas de ambos exatamente iguais aos anteriores. [Evidência](evidence/qa-2026-11-16-front-functional/wallets-after-cancellation.json).
- [x] Navegador local real: modal e rota de saque com saldos, recuperação existente sem enviar e-mail, bloqueio de nível de Alavancagem e de Minhas Alavancagens, navegação ao Perfil. A conta Éric consultada retornou nível 0; não usar o valor legado do store.
- [x] Dados controlados no navegador: empréstimos ativos/quitados, agrupamento, expansão, valores não disponíveis, vazio confirmado, erro com retry. Corrigida sobreposição das métricas em celular; conferência em **390px**, grade em uma coluna, sem overflow horizontal. Harness removido antes do build.
- [x] Dados controlados no navegador: linha de motor ativo, métricas conhecidas e indisponíveis, Editar emitindo a ação correta e Pausar desabilitado. Nenhum motor fictício foi salvo na API.
- [x] Nova Transação: MD01, MD02, MD03 e MD04.2 percorridos no navegador local; ícones originais, escolha/Voltar, saldo e prazo. MD01/MD03 conferidos em 390px sem overflow; chevrons e CircleAlert em 16px nativos.
- [x] Revisão local da correção: banco mascarado legível, valor original, diferença, carteiras e transação em processamento reais; falha de uma seção não fabrica saldos. Não se executou correção financeira de depósito.
- [x] Publicação final: Admin `9090770` (deploy `43962874878`) e Cliente `63c4227` (deploy `43960587467`), ambos concluídos com sucesso. Releases anteriores deste lote: Admin `02c1e8a`, Cliente `1942950`.
- [x] Smoke tests publicados: seleção MD01; depósito MD02; saque MD03; transferência MD04/MD04.2; Voltar/fechar; abertura/cancelamento de MD07 sem nova escrita; leitura do histórico e destinatário da solicitação cancelada. Assets sem falha e modal sem overflow horizontal na conferência desktop.
- [x] Portal publicado: saque direto com R$ 47.500 disponíveis, recuperação existente aberta sem solicitar código, bloqueio real de nível nas rotas Alavancagem/Minhas Alavancagens/colateral e navegação concluída ao Perfil.

As duas rotas de ofertas e o colateral não foram homologados com conta real nível 3; os guards do colateral foram exercitados automaticamente no código real, e as listas preenchidas foram testadas em harness local. Edição pendente/correção não tiveram escrita bancária integrada nesta rodada, pelos limites abaixo. O ciclo de aprovação/execução financeira completo continua sem homologação, embora criação/cancelamento tenham passado com a API real.

### Bloqueios e limites confirmados nesta rodada

1. **Moeda das contas bancárias (Admin e Cliente):** CustomerBankAccountResponse e ClientBankAccountResponse não incluem currencyId/currencyIsoCode. As contas reais do Éric/Cláudio vieram sem moeda. O Figma exige mesma moeda; não presumir BRL pelo banco/país. Isso bloqueia os cenários bancários de depósito/saque/edição compatíveis.
2. **Confirmação do saque:** CreateClientWithdrawalRequest aceita apenas currencyId, destinationBankAccountId e amount, com additionalProperties:false. Não recebe a senha do desenho nem há endpoint de verificação equivalente documentado. Não tratar senha preenchida no front como senha validada.
3. **Transferência entre carteiras próprias no portal:** o DTO de /client/transactions/transfers é intercliente (recipientStrategyId obrigatório). Não reutilizar ID de terceiro nem enviar transferência própria por suposição. O fluxo intercliente já existente continua separado.
4. **Comprovantes bancários:** upload genérico exige documentTypeId; não foi encontrado tipo de comprovante de depósito/bancário no catálogo consultado. Não usar comprovante de renda/residência/investimento no lugar. EditTransactionRequest também não recebe comprovante; AttachTransactionDocumentRequest existe, mas depende de um documento corretamente tipado. A observação existente é gravada no endpoint próprio, não é falta de API.
5. **Correção de depósito conforme MD08:** CorrectDepositRequest expõe um differenceSource e um pendingTransactionId; o desenho permite dividir a diferença entre múltiplas carteiras/operacões, cada qual com valor. Falta representar essas partes e confirmar o vocabulário da origem. Também não há banco/comprovante nesse corpo. Redução permanece protegida; não executar débitos/edições separadas para imitar uma correção atômica. Aumento sem novas origens tem adapter testado de forma controlada, não execução real no ambiente.
6. **Empréstimos:** ClientLoanResponse não traz próxima parcela, cronograma, parcelas quitadas, data de quitação ou etapas do funil. Não deduzir parcela de principal ÷ prazo nem exibir 0% sem dados. Ofertas/propostas, seleção/envio, uploads de solicitação e pagamentos precisam de contratos HTTP específicos; GET /client/loans não é um funil de crédito. A consulta administrativa de empréstimos retornou zero itens nesta rodada; cenário preenchido foi controlado, não massa real nível 3.
7. **Homologação de aprovação/execução:** foi testada criação/cancelamento real com senha, não o ciclo financeiro completo. Outras ações só aparecem conforme availableActions do registro; não habilitar aprovação indisponível nem fabricar outro administrador para contornar a política. Isso é limite de teste/massa/permissão, não novo bug confirmado da API.
8. **L02:** estado e pausa operacionais seguem ausentes; catálogo selecionável não equivale a motor ativo.

Os bloqueios 136–141 continuam como na entrega anterior. Nenhum novo campo/ação foi acrescentado fora dos frames recuperados. As telas preenchidas em harness não são prova de persistência integrada; os arquivos temporários foram excluídos dos dois projetos.

## Critério de conclusão

- [ ] Todos os frames/estados abaixo comparados visualmente, inclusive erro, vazio e retorno.
- [ ] Fluxos de escrita e leitura integrados testados com dados fictícios.
- [x] Admin: lint e build aprovados; 381 testes locais passaram (373 versionados + 8 de estudo já existentes no worktree; cobertura de contratos e operações).
- [x] Checks desta entrega 139–141: Admin e Área do Cliente com lint/build aprovados; Cliente com 430 testes. Reexecutar ao alterar os demais itens.
- [ ] Deploy confirmado e testes repetidos nas URLs publicadas.
- [x] Pendências de frontend separadas das pendências reais da API, do designer e da limitação de consulta ao Figma.

## Retorno do QA — itens 136 a 141: distribuição e solicitações

Retorno recebido após a auditoria do inventário. **A definição da distribuição após CT05 foi fornecida:** os links dos itens 136/137 e a regra escrita substituem a antiga pendência de localizar o desenho. Os oito contextos de alta fidelidade do item 136 foram recuperados e arquivados nesta entrega; os demais itens continuam no escopo próprio abaixo. A importação de ativos continua aguardando mensagem própria.

| Item | Trabalho que pode avançar no front | Dependência de backend / limite |
| --- | --- | --- |
| 136 — capital atribuído | Publicado e testado no navegador: distribuição, estados, retomada, maior resto, persistência e finalização fictícia. Carteiras sem alteração; validações negativas passaram. | Confirmado no reteste: contrato criado, mas a consulta de transações retorna zero itens e contributedAmount permanece zero. Backend precisa gerar/expor os aportes atribuídos e refletir nos totais/históricos. |
| 137 — capital vindo de carteiras | Seleção de cliente/moedas por carteira, linhas, saldos reais, bloqueio de excesso, moeda firmada travada, consulta de PTAX e prévia de conversão/card. | Rascunho atual não recebe linhas por carteira/moeda nem cotação vinculada por linha. Débito e revalidação de saldo devem ocorrer atomicamente na criação/finalização; não fazer transferências separadas pelo front durante o vínculo. |
| 138 — entrada em contrato aberto | Crescimento do modal, seleção de origens, prévia de conversão/participação, mensagens de saldo, impacto e auditoria prevista. | AddContractParticipantRequest contém apenas clientId/allocatedAmount. Falta contrato para aporte multiorigem, cotação, saldo revalidado, índice de entrada e participações oficiais. Não substituir índice ausente por cálculo inventado. |
| 139 — lançamentos e detalhes | Implementado: tabela, detalhe próprio, câmbio histórico persistido, ações de contrato/cotação/observação e auditoria. Revisão visual e estados controlados testados; não houve lançamento real de contrato disponível para homologar ponta a ponta. | Servidor deve gerar/identificar os tipos e partes, agrupar aporte, guardar origem/saldos/cotação e distribuir dividendos/liquidação por participante. TransactionDetailResponse já tem conversion/ledgerEntries; não pedir nova consulta de PTAX ou ignorar os dados de câmbio já disponíveis. |
| 140 — botões do pedido | Implementado: banner Quero Conhecer conectado às cinco etapas existentes; Prosseguir na etapa 4, Enviar solicitação na etapa 5, validação e retomada ao voltar. Erro final mantém respostas. | Sucesso real depende do envio persistido do item 141; trocar o texto não autoriza mostrar Solicitação enviada sem confirmação. Os componentes HighPerfomance existentes foram reutilizados no modal da lista de contratos. |
| 141 — solicitações | Implementado: botão/contador, lista/filtros, detalhe, atendimento, cancelamento com motivo, histórico e contexto para criar/incluir. Dados preenchidos e transições testados com adapters controlados; em integração, exibe indisponibilidade enquanto não há rotas. | Não foram localizadas rotas de solicitação de contrato no OpenAPI consultado: criação no cliente, listagem/detalhe/contadores, transições, atendimento vinculado ao contrato e auditoria precisam de contrato. Não simular solicitação enviada nem atendimento concluído. |

**Contratos existentes conferidos na OpenAPI em 16/11:** GET /admin/exchange-rates/latest; catálogo de origens; rascunho/finalização; inclusão de participante. ContractClientAllocationRequest e AddContractParticipantRequest têm somente clientId/allocatedAmount. TransactionDetailResponse já traz conversion; TransactionConversionResponse inclui moeda/valor de origem, taxa, fonte, data e quotes. Não foi executada escrita financeira ou novo teste no navegador.

**Leitura dos registros históricos:** as menções antigas a “distribuição após CT05 sem desenho” foram superadas pelo retorno do QA e pelo item 136 abaixo. Não reabrir essa cobrança ao designer.

**Impacto no checklist:** esta é uma ampliação/detalhamento recebido depois da base de 309 entradas/279 frames. Os percentuais da auditoria abaixo descrevem aquele inventário e não incluem automaticamente todos os nós novos nem botões/frames de regras como entregas independentes. Recuperar os contextos e deduplicar antes de recalcular. Não manter distribuição CT05 como desenho ausente; o capital atribuído do item 136 foi implementado e publicado, com limites de teste registrados abaixo. A análise inicial não implementou os itens 136–141; o avanço atual dos itens 139–141 está documentado a seguir. O item 136 avançou na entrega descrita abaixo; o item 137 avançou no fluxo e nas prévias descritos abaixo; sua gravação integrada permanece bloqueada. O item 138 avançou na interface/prévias e nos testes abaixo; confirmação financeira permanece bloqueada. Os itens 139–141 continuam separados.

## Entrega conjunta — itens 139 a 141 · 16/11

- [x] Referências completas recuperadas: Admin 2349:281, 2350:281, 2360:281, 2362:281, 2363:281, 2366:281, 2366:364; Cliente 1:41693, 1:45461 e 1:69607. Contextos, imagens e capturas em [evidências](evidence/qa-2026-11-16-contract-flows/).
- [x] 139: leitura dos campos reais de transações, conversão histórica e auditoria; nenhuma consulta de PTAX atual substitui a taxa usada. Moeda de origem desconhecida não é presumida como destino. Observação usa o interceptor de escrita existente. Cotações abrem a seção no próprio detalhe, sem nova tela.
- [x] 140: cinco etapas sem novos campos, escolhas mantidas ao voltar, bloqueio dos valores inválidos e envio sem sucesso fictício. Teste no navegador local com Éric: erro final preserva regiões e demais respostas.
- [x] 141: lista por status e contadores, atendimento, cancelamento exigindo motivo, estados encerrados sem ações, contexto e cliente “A configurar”. Navegar para criação/inclusão não marca Atendida. Salvar/finalizar contrato originado de solicitação permanece bloqueado até existir vínculo persistido na API.
- [x] Testes controlados no navegador: filtros Todas/Atendidas, abrir detalhe, marcar Em contato, cancelar com motivo obrigatório, ações bloqueadas após cancelamento, criar contexto com aporte não presumido, câmbio histórico e falha de observação mantendo texto. Harness temporário removido; nenhum registro fictício foi inserido no bundle ou na API.
- [x] Revisão visual de lista/detalhes/banner e largura de 375px no detalhe de transação; sem overflow horizontal nesse detalhe. Corrigido contêiner do diálogo que fechava ao clicar nas ações. Não declarar todos os demais breakpoints homologados.
- [x] Checks: Admin 372 testes locais (364 versionados + 8 do estudo externo), Cliente 423 testes; lint/build de ambos. Checks finais repetidos após a correção visual do contêiner.
- [x] Publicação: Admin `5b7c2b5`, deploy `43949526316` concluído; Cliente `5e0b9da`, deploy `43949415375` concluído. Ambos com sucesso.
- [x] Homologação publicada com Éric: cinco passos, valor zero bloqueado, retomada de valores/ativos/regiões, envio sem região bloqueado e falha final mantendo respostas. Imagens carregadas e página desktop sem overflow horizontal.
- [x] Admin publicado: filtros/retentativa sem contadores falsos; detalhe direto com erro independente; tabela de transações reais e depósito de R$ 50.000 do Éric com ledger/histórico preservados. Sem escrita financeira.
- [ ] Homologação integrada das solicitações e dos novos lançamentos de contrato depende dos endpoints e dados abaixo. Não confundir estes bloqueios com testes controlados concluídos.

Evidência estruturada: [resultados e limites dos testes](evidence/qa-2026-11-16-contract-flows/results.json). A primeira abertura do portal coincidiu com a troca de release e registrou chunks antigos ausentes; após recarregar com deploy concluído, o login e todas as etapas foram percorridos. Responsividade de 375px foi verificada no detalhe de transação controlado; o navegador manteve 1280px na aba do cliente publicado, portanto esse fluxo não está marcado como validado em celular.

**Bloqueios reais:**

1. **139:** não há metadados documentados para agrupar as partes de um aporte, participação de entrada e saldos da moeda de origem antes/depois. A consulta real `admin/transactions?type=ContractOperation&pageSize=20` retornou lista vazia nesta rodada; detalhe integrado com uma operação desse tipo ainda precisa de registro gerado pelo backend. Câmbio existente é aproveitado, não está sendo cobrado novamente.
2. **140/141:** faltam endpoints documentados para enviar/listar/consultar solicitação, contadores, atendimento/observação, cancelamento com motivo, histórico e vínculo atômico à criação/inclusão. Adapters locais falham explicitamente; não foram inventadas URLs nem transações alternativas. UI preenchida/transições controladas não equivalem a homologação integrada.
3. **136–138:** continuam os bloqueios já confirmados de aportes atribuídos, origens multicarteira/moeda, débitos, índice e capital atual. Esta rodada não executou escrita financeira nem altera esses resultados.

Não há novo bloqueio de designer para 139–141: os desenhos foram recuperados. A importação de ativos e demais itens do inventário seguem com o estado anterior. Percentual global não recalculado por adicionar botões/estados como se fossem frames independentes.

## Consolidação de dependências — itens 136 a 141 · 16/11

Reconsulta da OpenAPI e leitura real do contrato QA 136 nesta consolidação. Evidência: [API atual e reteste de aportes](evidence/qa-2026-11-16-contract-backend-consolidated.json). Não foram executadas escritas financeiras nem homologados novamente todos os fluxos dos itens 139–141.

- **136:** continua com consolidado 0,30, dois allocatedAmount (0,10/0,20), contributedAmount zero e consulta de transações vazia. Gerar/expor os aportes atribuídos sem débito, refletindo nos totais/históricos.
- **137–138:** DTOs continuam apenas clientId/allocatedAmount. Faltam as origens por carteira/moeda/valor/cotação e o processamento atômico com revalidação, histórico e identificação da linha que falhou. Na entrada, incluir snapshot/data/índice e participações oficiais, sem herdar performance anterior.
- **138 — dados disponíveis para teste:** currentBalance continua null; motor principal do QA 136 em PendingConnection/currentIndex:null. Campos já existem; disponibilizar posição/índice válidos ou esclarecer o preparo da fixture/motor. Não pedir criação de campos que a API já declara.
- **139 — estrutura ainda não documentada:** TransactionDetailResponse já contém conversion, ledgerEntries, observações e histórico. Não consta agrupamento das partes do mesmo aporte, identificação criação/entrada/parte, participação de entrada ou saldo de origem antes/depois; LedgerEntryResponse só contém referências, direção, valor e data. Solicitar exposição/documentação desses dados e geração automática dos lançamentos por origem/participante; confirmar os cenários de dividendos/liquidação após integrar, sem declará-los reprovados apenas pelo Swagger. A ausência efetivamente reproduzida é a de aportes atribuídos do 136.
- **140:** textos dos botões são trabalho de front. O sucesso real do envio depende do item 141; não encaminhar a troca de texto como pendência de API.
- **141:** nenhuma rota de solicitação de contrato foi localizada na OpenAPI atual. Falta documentar/disponibilizar envio das respostas dos cinco passos, lista/detalhe/contadores, status Nova/Em contato/Atendida/Cancelada, observação/motivo, vínculo ao contrato e auditoria. Não movimentar saldo ao solicitar; atendimento deve acompanhar a criação/inclusão confirmada.

Esta consolidação cobre a lista 136–141. As telas ainda pendentes de front e a importação de ativos aguardando definição própria não foram transformadas em falhas do backend.

## Item 136 — Distribuir capital entre clientes · 16/11

**Estado:** implementado, publicado e retestado no navegador lateral do Codex em homologação e localhost:8080. A criação/finalização fictícia passou sem débito de carteira; **a homologação integrada dos aportes atribuídos permanece bloqueada pela resposta da API**, conforme abaixo. Ajustes publicados nos commits 0eb22ea e f6ec400; [deploy 43927449195](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43927449195) concluído com sucesso.

- [x] Referências arquivadas: seleção 2323:281; branco 2323:551; falta 2323:735; excesso 2324:299; fechado 2324:476; três participantes 2324:655; Financeiro e Moeda 2355:281; card 2324:839. Ícones originais baixados e servidos localmente.
- [x] Origem padrão da criação usa CLIENT_WALLET vindo do catálogo; nenhum rascunho existente é migrado. O novo fluxo de distribuição só é usado em CONTRACT_VALUE. A composição por carteiras do item 137 está detalhada na seção seguinte; a gravação multiorigem depende da API.
- [x] Capital atribuído permite moeda do catálogo de preferências com UUID real, sem depender da existência de carteira ou da seleção prévia de cliente.
- [x] Seleção múltipla, busca, chips e máscara real de documentos pela consulta dos cards; leitura de todas as páginas, carregamento, vazio, erro/retry e proteção contra resposta atrasada. Não reconstruir dígitos ocultos.
- [x] Continuar exige cliente selecionado e capital positivo. Valores novos são null, com placeholder 0,00. Alterar valor calcula participação; alterar participação calcula valor arredondado em centavos.
- [x] Total, percentual e saldo restante; falta/excesso em amarelo, saldo negativo em vermelho, fechamento em verde. Confirmar exige soma exata e valor positivo para todos.
- [x] Aritmética em centavos inteiros e maior resto para os percentuais exibidos; empate segue a ordem dos clientes. O payload continua contendo somente clientId/allocatedAmount, sem gravar percentual arredondado.
- [x] Voltar preserva edição; cancelar/fechar não altera a distribuição do contrato. Ao reabrir, valores anteriores são mantidos e novo cliente começa em branco. Card mostra valor, participação, Atribuído e total.
- [x] Mudança posterior do capital invalida o fechamento; a criação valida novamente antes de qualquer POST/PUT/finalize. Catálogo indisponível não permite finalizar sem validar a origem.
- [x] **API real de homologação:** POST de rascunho BRL 0,30 com 0,10/0,20; GET confirmou os dois valores. PUT para 0,15/0,15 e novo GET confirmaram persistência; carteiras antes/depois permaneceram iguais. Rascunho fictício de teste: 9a5aca18-182f-4493-b47e-5cf25454ad2e, identificado como QA 136. A finalização desse mesmo rascunho foi testada no complemento abaixo.
- [x] **Testes automatizados:** 342 testes locais passaram (346 versionados, mais 8 testes de estudo já existentes no worktree). Incluem 12 cenários novos da distribuição, templates reais com adaptadores Quasar, catálogo de moeda e proteção do salvamento. Lint/build e diff --check passaram.
- [x] Navegador real: seleção, busca com/sem resultado, chips, falta/excesso, zero, capital ausente, cliente novo em branco, Voltar/Cancelar, edição por valor/%, fechamento, maior resto e retomada. Modal sem overflow horizontal nas larguras 375/1440 (local); override de viewport restaurado. Estado fechado em branco revalidado em homologação. Erro/retry e respostas atrasadas têm teste automatizado controlado; não foi provocada queda da API no navegador.
- [x] Finalização pelo navegador em homologação: contrato fictício CTR-26AB2AB6 / 9a5aca18-182f-4493-b47e-5cf25454ad2e criado com BRL 0,30, Éric 0,10 e Cláudio 0,20. Status Created/Ativo; consolidado 0,30; percentuais oficiais 33,3333%/66,6667%. Cards/lista agora exibem 33,33%/66,67%, sem alterar os valores oficiais.
- [x] Carteiras antes/depois: Éric saldo 50.000,00 / reservado 2.500,00 / disponível 47.500,00; Cláudio saldo 25.000,00 / reservado 0 / disponível 25.000,00. Nenhuma alteração durante salvar/finalizar nem nos cenários inválidos.
- [x] API rejeitou finalização com soma menor/maior: HTTP 400 contract.allocation_sum_mismatch; participante zero: HTTP 400 contract.allocation_amount_invalid. Fixture c80f43b7-95e0-4e95-be4a-3ed5bbc74f1d permaneceu Draft em todos; após os testes ficou salvo como rascunho válido BRL 0,03 e 0,01/0,02, sem finalizar.
- [x] Correções de front do reteste: saldo restante branco no fechamento; percentuais localizados com duas casas em cards/lista; recarregar consulta de aportes após salvar/finalizar, sem depender de reload da página. Lint/build/diff e 342 testes locais aprovados; os 334 versionados passam no pipeline.
- [ ] **Backend — aportes atribuídos:** após finalizar, GET /admin/transactions?contractId=9a5aca18-182f-4493-b47e-5cf25454ad2e retorna data: [] / totalItems: 0, sem filtro de tipo/status. contributedAmount permanece 0 para ambos, embora allocatedAmount/baseAmount sejam 0,10 e 0,20. Reconsulta às 18:19:46 UTC confirmou o mesmo, vários minutos após finalizar. Gerar/expor os dois aportes conforme a regra do item 136 e refletir nos totais/históricos, sem debitar carteira. O front não simula esses lançamentos.
- [x] Deploy da entrega inicial confirmado; entrada /assets/index-DJIve6w-.js referencia /assets/ContractsPage-BpME2AhH.js com os novos componentes e ações. Os nove SVGs publicados retornaram 200 e correspondem aos arquivos locais. Evidência: published-http.json. Essa verificação HTTP não substitui o navegador.

**Bloqueio real encontrado:** aportes atribuídos não retornados e totais zerados na API após criação. Rascunho, origem, moeda, soma, rejeição de zero, persistência dos valores, finalização e ausência de débito passaram; não cobrar esses itens novamente como ausentes. Não há nova pendência do designer para o item 136. Itens 137–141 e importação permanecem separados.

- [x] Publicação do reteste confirmada: commit f6ec400b414c92142722be072033c4acda95328f, pipeline 43927449195 concluído; /assets/index-Dcj0U5BD.js referencia /assets/ContractsPage-Cq0B2oiQ.js. Conferência no navegador após publicar: estado fechado branco, busca vazia, capital ausente bloqueado, gravação do rascunho e percentuais do contrato criado. Sem erros registrados no console na conferência final.

**Evidências do reteste:** [navegador, carteiras antes/depois, finalização e rejeições](evidence/qa-2026-11-16-capital-finalization/). Os testes reais deste complemento substituem a limitação de navegador da entrega inicial do item 136; não validam automaticamente os demais frames do inventário.

**Evidências:** [contextos, ícones e teste integrado](evidence/qa-2026-11-16-capital-distribution/). A paleta, raios de 10 px e tipos dos novos frames prevalecem sobre os avisos genéricos do detector; o fundo do modal reutiliza o padrão CT09. Não houve atualização global do design system.

## Item 137 — Capital vindo de carteiras · 16/11

**Estado:** interface e prévia implementadas, publicadas e retestadas no Admin em homologação. Commit 784385c; [deploy 43933492504](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43933492504) concluído com sucesso. **Não considerar o fluxo financeiro integrado concluído:** a API atual não recebe as origens selecionadas no vínculo.

- [x] Contextos e capturas recuperados: seleção 2325:281; configuração 2325:394/594; seletor 2326:281; saldo insuficiente 2326:335; card 2325:797; Financeiro e Moeda 1484:71525; vazio 1484:71887. A raiz 1484:71334 veio esparsa; os filhos completos foram consultados antes da implementação. SVGs originais servidos localmente.
- [x] Moeda firmada escolhida antes dos vínculos; bloqueada com clientes, liberada ao remover todos. A ação existente Remover cliente foi mantida com autorização explícita do usuário. Capital inicial e consolidado calculados pela soma convertida, sem digitação manual.
- [x] Seleção individual com busca, carregamento, vazio, retry e proteção contra respostas atrasadas. Configurar Vínculo usa as abas Strategy/Depósito, sete moedas, valores disponíveis descontando reservas, pares repetidos/zerados desabilitados e observação opcional do desenho.
- [x] Cada linha mantém carteira, moeda e valor de origem, saldo após e cotação real. A mesma moeda nas duas carteiras é tratada separadamente. Capital já contratado não vira saldo parado disponível.
- [x] Conversão pela consulta PTAX existente, preservando taxa completa no cálculo e identificadores das cotações na prévia. Exibição de taxa com quatro casas e data; aritmética decimal inteira, inclusive arredondamento em JPY. Sem taxa disponível, a confirmação fica bloqueada; erro de uma cotação tem retry independente.
- [x] Saldo insuficiente em vermelho, conversão oculta e Confirmar Vínculo desabilitado. Voltar preserva os valores na sessão do modal; cancelar não modifica o contrato. Confirmação local atualiza cards, capital e participação. O aviso de falha ao salvar preserva a prévia na tela, sem simular persistência.
- [x] Correção encontrada no navegador: vincular o primeiro cliente não recarrega o catálogo de moedas nem emite BRL temporariamente quando a moeda firmada é USD. Cobertura de regressão no seletor real.
- [x] Navegador local: Éric disponível BRL 47.500,00 (saldo 50.000,00 menos reserva 2.500,00); BRL 47.500,01 rejeitado na prévia. BRL 100,00 → USD 17,44; Cláudio BRL 200,00 → USD 34,89; total USD 52,33 e participações 33,33%/66,67%. PTAX consultada em 16/11. Busca vazia/retorno, opções zeradas/repetidas, Voltar, bloqueio de moeda, remoção de todos e troca para BRL passaram. Layout de 375 px sem overflow horizontal; viewport restaurado.
- [x] 354 testes locais aprovados (346 versionados + 8 de estudo preexistente fora desta entrega), lint/build aprovados. Incluem onze cenários novos de carteiras/conversão/recuperação/templates e bloqueio de escrita sem contrato HTTP de origem; falha/retry e respostas atrasadas exercitados em testes controlados. Mistura Strategy/Depósito e múltiplas moedas coberta automaticamente; as contas reais Éric/Cláudio só possuem Free/BRL, portanto esse cenário misto ainda não foi executado contra carteiras reais no navegador.
- [ ] **Backend — gravar origem por linha:** SaveContractDraftRequest.clientAllocations usa ContractClientAllocationRequest, com apenas clientId/allocatedAmount e additionalProperties:false. É necessário receber e devolver carteira, moeda, valor de origem, cotação/identificadores e observação do vínculo previstos no desenho; total isolado não preserva a seleção.
- [ ] **Backend — criação financeira:** definir o contrato para revalidar disponibilidade e cotação, debitar atomicamente as carteiras selecionadas apenas ao criar, gerar os aportes/históricos e devolver falhas identificando cliente/carteira/moeda para a linha correta. POST finalize não recebe corpo na OpenAPI atual. Não compor transferências avulsas no front para tentar reproduzir essa operação.
- [ ] **Homologação integrada pendente:** salvar/reabrir vínculos multiorigem, criar com débito correto, saldo alterado entre prévia/criação, erro por linha, histórico oficial e rastreio da conversão só podem ser aprovados após o contrato de escrita. O front bloqueia a gravação/finalização desses vínculos sem descartar as fontes e sem debitar saldos. Não foram enviados campos não documentados.

- [x] **Publicado e retestado:** selecionar USD, adicionar Éric, sete moedas, BRL disponível 47.500,00, excesso 47.500,01 bloqueado, BRL 100,00 convertido em USD 17,44, card/total mantêm USD sem oscilação, Salvar/Criar preservam a prévia com bloqueio de escrita, Remover libera a moeda. Bundle ContractsPage-B8jw_VWR.js confirmado e 26 SVGs publicados idênticos aos locais. Capturas e browser-verification.json arquivados. Carteiras reconsultadas após os testes locais permanecem intactas (api-after.json). Nenhum contrato/carteira foi alterado nesta rodada do item 137.

**Já disponíveis na API:** carteiras por cliente com currencyId/available/reserved, catálogo completo das sete moedas e GET /admin/exchange-rates/latest com taxa, fonte, data e IDs. Esses recursos foram usados com sucesso; não são novas pendências. **Designer:** nenhuma nova pendência para o item 137 após a autorização de manter Remover cliente. A falha de aportes atribuídos do item 136 permanece independente.

**Evidências:** [referências, consulta real e capturas](evidence/qa-2026-11-16-wallet-capital/). Detector: nenhum antipadrão; avisos de paleta/raio/tipografia correspondem aos frames recuperados e ao fundo CT09 existente, sem redesenho global. Dados das capturas são fictícios.

## Item 138 — Entrada em contrato aberto · 16/11

**Estado:** interface e prévias implementadas e publicadas nos commits a75623d e 6a22117; lint/build e 362 testes locais aprovados (354 versionados). [Deploy 43937926857](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43937926857) concluído; reteste publicado final realizado no navegador lateral do Codex. A inclusão financeira integrada permanece bloqueada; não houve débito nem inclusão de participante nesta rodada.

- [x] Figma recuperado integralmente: 2328:281 (seletor Depósito), 2328:353 (moeda firmada), 2329:281 (três origens e conversão), 2329:617 (saldo insuficiente). Capturas/contextos e SVGs arquivados; nenhum campo/ação novo fora desses estados.
- [x] Modal cresce conforme o preenchimento: participante e status real; moedas do aporte por carteira; conversão apenas se necessária; impacto imediato, tabela Antes/Depois, data de entrada, índice e auditoria prevista com observação opcional.
- [x] Editor de carteiras/conversão extraído do item 137 e reutilizado nos dois fluxos. Strategy usa disponível do saldo parado; Depósito usa disponível, excluindo reserva. Mesma moeda nas duas carteiras permanece separada; pares repetidos ou zerados desabilitados. PTAX real, taxa completa no cálculo e data na exibição.
- [x] Excesso de saldo marca a linha em vermelho, oculta conversão/Impacto/Auditoria e desabilita Confirmar inclusão. Duplicidade de cliente e submissão por teclado com projeções incompletas também bloqueadas. Cancelar/fechar não escreve e reabrir começa limpo.
- [x] Participações calculadas sobre capital atual retornado pela API, mantendo a proporção dos anteriores. Arredondamento pelo maior resto, com empate pela ordem da lista, fecha em 100,00%; não grava percentuais arredondados. Não substituir posição atual por capital inicial, nem índice atual pelo índice histórico de conexão ou por 100.
- [x] Testes controlados com templates reais: moeda firmada sem quadro de câmbio; três origens (BRL Depósito + USD/EUR Strategy) totalizam BRL 50.000,00; capital 557.200,00 → 607.200,00, novo cliente 8,23%, anteriores 91,77%; Antes/Depois fecham em 100,00%. Índice vem apenas do motor principal conectado. Capital/percentuais/índice ausentes, data inválida, saldo insuficiente e falha de confirmação preservando dados cobertos.
- [x] Navegador local: estado inicial, busca/seleção/status, duplicidade de Éric no contrato QA 136, prévia com Éric em USD (BRL 100,00 → USD 17,44) e Cláudio no Legacy Prime ativo (USD), BRL disponível 25.000,00, aporte BRL 200,00 → USD 34,89 com PTAX real; excesso 47.500,01 oculta Impacto/Auditoria; indisponibilidade de capital/índice mostrada sem números fictícios. Cancelar/reabrir limpo. Modal em 375 px sem overflow horizontal, rodapé adaptado e viewport restaurado. SVGs visíveis carregados, ícones de 16 px mantidos e vetores do fechar no tamanho nativo.
- [x] Correção de estado encontrada no navegador: Adicionar fica desabilitado em contratos encerrados, suspensos ou sem status ativo confirmado. Apenas contrato criado/finalizado e ativo abre a inclusão; regressão automatizada e navegador local no Vintage Strategy confirmam o bloqueio. Não foi adicionada nenhuma ação.
- [ ] **Backend — contrato de inclusão multiorigem:** POST /admin/contracts/{id}/participants usa AddContractParticipantRequest apenas com clientId/allocatedAmount e additionalProperties:false. Falta receber/devolver carteira, moeda, valor de origem e convertido, cotação/IDs, data/índice de entrada e observação previstos no Figma. O front não achata a seleção em um valor e não envia allocatedAmount:null como no fluxo anterior.
- [ ] **Backend — inclusão atômica:** revalidar status aberto/ativo e cada saldo/cotação ao confirmar, efetuar os débitos juntos, registrar aportes por origem, snapshot de entrada, participações oficiais e performance sem herdar o período anterior. Falhas precisam identificar cliente/carteira/moeda; não usar transferências avulsas como substituição. Confirmar está protegido contra escrita sem esse contrato.
- [ ] **Dados reais de homologação / motor:** os seis contratos da consulta retornam currentBalance:null. No contrato QA 136, o motor principal retorna PendingConnection/currentIndex:null. Esses campos já existem na API; não é pedido de criar campos adicionais. É necessário disponibilizar posição e índice válidos para testar o impacto positivo contra dados reais; a consulta atual não permite concluir se basta preparar a fixture/conectar motor ou se há implementação pendente na projeção.
- [ ] **Reteste integrado pendente:** inclusão concluída com débito correto, concorrência de saldos, rejeição por linha, índice/data oficiais, persistência da observação, histórico e participações devolvidas. O cenário positivo de impacto foi validado automaticamente com dados controlados, não como inclusão real no navegador. Contas Éric/Cláudio só têm Free/BRL; mistura de carteiras/moedas foi coberta automaticamente, sem fabricar saldos na API.

- [x] **Homologação publicada:** Vintage Strategy encerrado com Adicionar desabilitado; Legacy Prime ativo abre o modal. Seleção de Cláudio, status real, duas abas/sete moedas, BRL 25.000,01 rejeitado, BRL 200,00 → USD 34,89, Impacto/índice indisponíveis sem valores fictícios, confirmação desabilitada, Cancelar/reabrir limpo e duplicidade de Éric passaram. Consultas após os testes confirmam Legacy Prime na mesma versão 3 e mesmos participantes; carteiras intactas. O tipo PJ de Cláudio é o valor devolvido pela API, sem conversão pelo nome.
- [x] Regressão local do item 137 com editor extraído: BRL 1,00, saldo após 47.499,00, total correto, confirmação local habilitada e sem fundo/modal aninhado. Evidência local-regression137.jpg.
- [x] Bundle publicado ContractsPage-DXHWIqBJ.js e ícones conferidos por HTTP; fontes temporárias do Figma não são usadas em runtime. Capturas publicadas, verificação do navegador e consulta final arquivadas. Checks finais da correção de status: lint/build, diff --check dos arquivos da entrega e 362 testes locais aprovados; pipeline passou.

**Designer:** nenhuma nova dependência para estes quatro estados. **Já disponíveis:** busca/status de clientes, carteiras com moeda/disponível/reservado e PTAX. Não cobrar esses recursos como ausentes. [Evidências desta rodada](evidence/qa-2026-11-16-open-contract-entry/). Avisos de raio/paleta/tipografia do detector seguem as referências do Figma; nenhum antipadrão detectado.

## Histórico — auditoria inicial do inventário de 16/11

**Fotografia anterior às entregas funcionais e à integração global. Os números e diagnósticos desta seção são históricos; o panorama atual está no início do documento, e os estados do inventário por frame são sincronizados pelo gerador de progresso.**

Revisados os **222 itens antes marcados Revalidar**, além da normalização dos demais estados para usar o mesmo critério. Foram cruzados código roteado dos dois projetos, relatórios/evidências de outubro–novembro e OpenAPI atual. **Nenhuma tela foi revalidada no navegador nesta auditoria.** Nenhuma escrita de negócio foi executada.

### Percentual por frame entregável

O inventário tem **309 entradas**; **30 são agrupamentos/conexões**, sem entrega independente. O denominador é **279 frames/estados**, igualmente ponderados. Este é percentual de itens, não de horas ou complexidade; diferenças de 0,1 ponto nas somas podem ocorrer por arredondamento. Painéis/temas específicos continuam separados quando são estados explícitos do inventário. A classificação não transforma um módulo legado inteiro em um único item.

| Situação principal | Itens | Percentual |
| --- | ---: | ---: |
| Já correto | 53 | 19.0% |
| Ajuste de front | 158 | 56.6% |
| Bloqueio backend | 62 | 22.2% |
| Bloqueio designer/produto | 6 | 2.2% |

### O que ainda falta no front

| Trabalho | Itens | Percentual do inventário entregável |
| --- | ---: | ---: |
| Implementação/integração pendente confirmada | 73 | 26.2% |
| Validação/comparação ainda pendente | 85 | 30.5% |
| Implementação conferida, com ou sem dependência externa | 121 | 43.4% |

**Não confundir validação pendente com bug confirmado.** Nos itens dessa fila há código, mas falta comprovar o frame completo. Eles não foram classificados como já corretos, nem como defeitos visuais inventados. O percentual de implementação ainda pode aumentar após essa comparação; não há base para um número único de horas restantes.

Bloqueios secundários podem coexistir com trabalho de front; por isso a contagem de dependências não deve ser somada à tabela principal. “Bloqueio backend” não significa que o front inteiro do módulo esteja sem trabalho: usar a coluna de estado de implementação e o motivo de cada grupo.

### Situação atual dos grupos da classificação inicial

- **T01:** adapters de nova transação conectados em 16/11; os modais foram revisados e testados. Persistem limites integrados bancários documentados, não ausência genérica de submitOperation.
- **T02/T03:** senha, transferência, edição e preparação da correção conectadas; detalhes e dez estados revisados em 17/11. O extrato corrigido P01.1 foi concluído no frontend em 18/11; consultar a revisão mais recente. Upload e redução multiorigem mantêm bloqueios específicos; não reabrir a senha ou os endpoints existentes como ausentes.
- **P01:** pais e rota direta do saque conectados em 16/11; permanecem as limitações de confirmação de senha e moeda bancária descritas na entrega. O POST de saque existe.
- **P05:** fluxo de cinco passos confirmado conectado na página de Contratos em 17/11; os seis modais têm referência recuperada e permanecem em revalidação integral da página/estados condicionais. Envio depende de endpoint de solicitação, ausente no OpenAPI consultado.
- **P06:** lista informativa e bloqueio por nível oficial já corrigidos em 16/11. Ainda faltam composição/revisão dos fluxos de oferta, solicitação e garantias legados indicados por frame. Não simular etapas/uploads nem cobrar nova API para a listagem já integrada.
- **L02:** estado ativo composto e testado em 16/11; executar Pausar permanece dependente do contrato operacional, com ação protegida.

### Evidências e limites da classificação

- **Já correto:** código e teste/publicação históricos localizados para o comportamento descrito; não é novo aceite do QA ou garantia de todos os temas/massas.
- **Bloqueio backend:** lacuna estrutural confirmada na OpenAPI ou falha integrada datada nos relatórios. A última falha de dado de 12/11 não foi repetida hoje; isso está explícito no grupo. Catálogo/endpoint existente não é cobrado de novo.
- **Designer/produto (foto anterior ao item 136):** incluía distribuição CT05, importação, gatilho CT12, grupos/estado aberto de editor e escala de classificação. A falta do desenho CT05 foi superada; a entrega do item 136 acima prevalece sobre as menções históricas. Importação permanece pendente. Os percentuais desta foto não foram recalculados com os novos frames.
- **Massa:** nível 2 de Comunicação e documento fiscal de Cláudio são condições de teste. Não são novos bugs de API; os testes controlados não são declarados sucesso integrado.
- **Superado:** características genéricas de imóvel já existem e estão integradas. Renda, sessões por cliente, principal de conta única, documento mascarado, submit/consentimentos e alternativas de identificação não foram reabertos como endpoints ausentes.
- **Não contar como entrega:** cabeçalhos F01/F02/F03/F04, conexões e setas Axx de protótipo. Seus estados filhos permanecem classificados.

A auditoria inicial desta seção alterou somente documentação/evidências; as entregas posteriores estão registradas no início do checklist. Os relatórios históricos abaixo preservam seus resultados e limites; o resumo antigo “86% a revisar” foi substituído por esta base contável. Fonte completa por item, status anterior, motivo, arquivos e dependências: [classification.json](evidence/qa-2026-11-16-inventory/classification.json). Contratos conferidos: [api-contract-review.json](evidence/qa-2026-11-16-inventory/api-contract-review.json). O gerador classify_inventory.py valida cobertura, referências e totais; ele não testa UI.

### Matriz de motivos por grupo

| Grupo | Superfície / evidência | Estado de front | Dependência | Motivo e código consultado |
| --- | --- | --- | --- | --- |
| A01 | Login e seleção de sistema (2) · [evidência](QA-2026-11-12-REVISAO-CONSOLIDADA-FRONT.md) | implementação conferida | — | Refresh idempotente e autorização por perfil implementados, com reteste publicado; Cliente não ganha acesso Admin. Código: src/services/authService.js, src/pages/Authentication/SystemSelectionPage.vue. Navegador: histórica; não repetida em 16/11. |
| A02 | Seleção de clientes: escala pendente (2) · [evidência](QA-2026-10-24-ADMIN-39-55.md) | implementação conferida | designer | Cards/lista implementados e testados; A/AA/AAA versus escalas reais continua decisão de Éric/produto. Não converter letras no front. Código: src/pages/DataManagement/ClientsPage.vue, src/services/customerPresentation.js. Navegador: histórica; não repetida em 16/11. |
| A03 | Filtro de status (3) · [evidência](QA-2026-10-24-ADMIN-39-55.md) | implementação conferida | — | Primitiva glass e mapeamento autorizado implementados; abrir/limpar filtro e paginação têm evidência publicada. Código: src/pages/DataManagement/ClientsPage.vue, src/components/Entity/GlassSelect.vue. Navegador: histórica; não repetida em 16/11. |
| A04 | Ficha consolidada e identificação administrativa (2) · [evidência](QA-2026-11-12-RETESTE-PERFIL-CONTRATOS.md) | implementação conferida | backend | Composição e dados reais presentes; UpdateCustomerRequest ainda só kind/birthDate. Escrita pessoal adicional e PEP/observação não são concluídos pela leitura da ficha. Código: src/pages/DataManagement/ClientDetailPage.vue, src/services/clientSectionModel.js. Navegador: histórica; não repetida em 16/11. |
| A05 | Visão consolidada por carteira (4) · [evidência](QA-2026-10-19-CARTEIRA-VAZIA.md) | implementação conferida | backend | Seleção e composição existentes; métricas atuais/bloqueadas e investido do contrato encerrado permanecem no reteste de 12/11. Falha de valor desse registro não foi reproduzida hoje. Código: src/components/Finance/WalletOverview.vue, src/components/Finance/CustomerPortfolio.vue. Navegador: histórica; não repetida em 16/11. |
| A06 | Carteira sem seleção e carteira zerada (2) · [evidência](QA-2026-10-19-CARTEIRA-VAZIA.md) | implementação conferida | — | Estados de ausência/zero reais e seleção desmarcada documentados; indisponibilidade não vira zero. Código: src/components/Finance/WalletOverview.vue, src/services/portfolioProjection.js. Navegador: histórica; não repetida em 16/11. |
| A07 | Contas bancárias no Admin (4) · [evidência](QA-2026-10-24-ADMIN-56-60.md) | implementação conferida | — | Modal, busca, edição preenchida, logos e principal conforme API têm testes/publicação; documento fiscal ausente é pré-condição de massa, não nova ausência de endpoint. Código: src/components/Clients/ClientBankAccountsPanel.vue, src/services/bankBrand.js. Navegador: histórica; não repetida em 16/11. |
| A08 | Preferências e sessões administrativas (5) · [evidência](QA-2026-10-24-ADMIN-56-60.md) | implementação conferida | — | Selects e sessões por cliente integrados, com evidências publicadas. Estudo futuro de países/defaults não foi ativado. Código: src/components/Clients/ClientPreferencesPanel.vue, src/components/Clients/ClientSessionsPanel.vue, src/services/customerSessionService.js. Navegador: histórica; não repetida em 16/11. |
| A09 | Documentos e estados de cliente novo (9) · [evidência](QA-2026-10-19-APROVACAO-DOCUMENTOS.md) | implementação conferida | — | Leitura, expansão/recolhimento, vazio e revisão com motivo implementados; este estado visual não certifica a regra de contagem/versões da API. Código: src/components/Clients/ClientDocumentsPanel.vue, src/pages/DataManagement/ClientDetailPage.vue. Navegador: histórica; não repetida em 16/11. |
| A10 | Profissional/financeiro por seção (1) · [evidência](QA-2026-10-24-ADMIN-56-60.md) | implementação conferida | — | Edição, descarte, precisão/zero e renda atual/restauração têm evidências. Bug antigo de renda não é classificado como bloqueio atual. Código: src/components/Clients/ClientProfessionalPanel.vue, src/services/clientSectionModel.js. Navegador: histórica; não repetida em 16/11. |
| A11 | Segurança administrativa em edição (1) · [evidência](QA-2026-10-24-ADMIN-56-60.md) | implementação conferida | backend | Campos de leitura e composição existem; ações administrativas de status/2FA/redefinição não são equivalentes à recuperação pública. Dependência registrada no reteste de 12/11, sem nova escrita nesta auditoria. Código: src/pages/DataManagement/ClientDetailPage.vue, src/services/clientSectionModel.js. Navegador: histórica; não repetida em 16/11. |
| A12 | Imóvel e consórcio: campos além do DTO (7) · [evidência](QA-2026-11-04-PERFIL-DOCUMENTACAO-121-130.md) | implementação conferida | backend | Editor/expansão e anexos implementados. Suítes não existe no DTO fixo; consórcio não traz início/data de contemplação/carta liberada. Características genéricas já existem e NÃO são pendência de endpoint. Código: src/components/Clients/ClientAssetRegistry.vue, src/services/clientAssetProfile.js, src/services/realEstateCharacteristics.js. Navegador: histórica; não repetida em 16/11. |
| A13 | Veículo/investimento e erros do editor (5) · [evidência](QA-2026-10-24-ADMIN-56-60.md) | implementação conferida | — | Fluxos e validações documentados em 56–60/121–130; arquivos e moeda preservados. Estados não cobertos por essa evidência exigem regressão futura, não nova implementação presumida. Código: src/components/Clients/ClientAssetRegistry.vue, src/components/Clients/AssetDocuments.vue. Navegador: histórica; não repetida em 16/11. |
| C01 | Cadastro CT04/CT05: distribuição e importação (2) · [evidência](QA-2026-11-13-CONTRATOS-CT04-CT07.md) | implementação conferida | designer, backend | Rascunho/retomada testados. Distribuição atribuída CT05 implementada no item 136 acima; falta o modelo de importação. A classificação desta linha é a foto anterior à nova entrega. Estratégia/tipos de upload também têm lacunas HTTP; não há aprovação do cadastro integral. Código: src/pages/Contracts/ContractsPage.vue. Navegador: histórica; não repetida em 16/11. |
| C02 | Contrato aberto e dados operacionais (10) · [evidência](QA-2026-11-13-CONTRATOS-CT04-CT07.md) | implementação conferida | backend | Leitura, histórico e edição dos dados suportados testados; posição/performance/operações e composição estratégica não estão concluídas na API registrada. Código: src/components/Finance/ContractSections.vue. Navegador: histórica; não repetida em 16/11. |
| C03 | CT12: gatilho e execução (1) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#contratos--contraste-e-estados-expandidos-rodada-atual) | validação/comparação pendente; sem defeito adicional presumido | designer, backend | Modal desenhado sem gatilho localizado em CT07/CT11; operações intradiárias não têm contrato operacional. Não criar botão. Revisão de composição ainda pendente. Código: src/components/Finance/ContractSections.vue. Navegador: histórica; não repetida em 16/11. |
| C04 | Ativos e documentos: definições do fluxo (2) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#contratos--contraste-e-estados-expandidos-rodada-atual) | implementação conferida | designer, backend | Ativo bolsa e vínculos documentais testados; cripto/abertura de inclusão precisam da definição registrada. Tipos do contrato, PATCH do vínculo e exportação Excel/PDF continuam separados. Código: src/components/Finance/ContractSections.vue. Navegador: histórica; não repetida em 16/11. |
| C05 | Ativos vinculados e dívidas (7) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#contratos--contraste-e-estados-expandidos-rodada-atual) | implementação conferida | backend | Composição disponível e testes registrados; exportação/edição de vínculo e campos/remoção de dívida não são cobertos pelo contrato atual documentado. Status de dívida também requer mapeamento de produto. Código: src/components/Finance/ContractSections.vue, src/services/contractDebtModel.js. Navegador: histórica; não repetida em 16/11. |
| C06 | Seleção de contratos e inclusão de participante (3) · [evidência](QA-2026-11-13-CONTRATOS-CT04-CT07.md) | validação/comparação pendente; sem defeito adicional presumido | — | Código e cenários específicos existentes; revisão integral do frame e escrita integrada restante não foram comprovadas. Nenhum defeito adicional nem endpoint ausente foi inferido. Código: src/pages/Contracts/ContractsPage.vue. Navegador: parcial histórica; revisão integral pendente. |
| L01 | Lógicas: base/configuração ainda a comparar (7) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#lógicas--estados-de-performance-e-simulação) | validação/comparação pendente; sem defeito adicional presumido | backend | Há composição e testes parciais, mas falta revisão integral dos frames. API continua só catálogo/metadados, sem execução/configuração operacional. Não atribuir toda a conclusão ao backend. Código: src/components/Workspaces/LogicWorkspace.vue, src/components/Workspaces/LogicPerformance.vue. Navegador: parcial histórica; frame integral pendente. |
| L02 | Estado ativo com Pausar (1) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#dependências-reais-de-api) | implementação pendente confirmada | backend | LogicCard oferece Abrir/Editar/Vínculos; o estado Pausar/Editar/Entrar ainda não está composto. Execução de pausa também precisa do contrato operacional, sem simular sucesso. Código: src/components/Workspaces/LogicCard.vue. Navegador: sem validação deste estado. |
| L03 | Lógicas: estados compostos/testados com API pendente (14) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#lg09--tabela-completa-recuperada-1411-complemento) | implementação conferida | backend | Estados específicos têm evidência local/publicada; resultados, filtros operacionais, séries e gravação não são fornecidos pelo catálogo. Teste de estado isolado não aprova a execução real. Código: src/components/Workspaces/LogicCard.vue, src/components/Workspaces/LogicHistory.vue, src/services/adminWorkspaceModel.js. Navegador: histórica; não repetida em 16/11. |
| L04 | Últimos componentes publicados sem navegador (6) · [evidência](evidence/qa-2026-11-16-identity/validation-results.json) | validação/comparação pendente; sem defeito adicional presumido | backend | EC01/EC02/EC03/EC07 publicados e testados em SSR/HTTP; não houve revisão visual/fluxos no navegador. Configuração operacional continua dependente da API. Código: src/components/Workspaces/LogicIdentity.vue, src/components/Workspaces/LogicDraftPreview.vue, src/components/Workspaces/LogicFrequency.vue, src/components/Workspaces/LogicSovereign.vue. Navegador: não executada; somente SSR/HTTP. |
| T01 | Admin: criação de transação sem envio conectado (5) · [evidência](evidence/qa-2026-11-16-inventory/api-contract-review.json) | implementação pendente confirmada | — | TransactionCreate.submitOperation inicia null e TransctionPage não passa a função; Confirmar fica bloqueado. POST depósitos/saques/transferências existe no OpenAPI: integração é do front. Código: src/pages/TransctionPage.vue, src/components/Finance/TransactionCreate.vue. Navegador: diagnóstico de código; não reproduzido no navegador. |
| T02 | Admin: senha, transferência entre clientes e correção/edição (12) · [evidência](evidence/qa-2026-11-16-inventory/api-contract-review.json) | implementação pendente confirmada | — | Confirmação atual envia action/reason/expectedVersion sem senha; não há destinatário na criação nem telas de correção/edição conectadas. Endpoints e campos correspondentes existem na OpenAPI; não cobrar como ausência de API. Código: src/pages/TransctionPage.vue, src/components/Finance/TransactionCreate.vue. Navegador: diagnóstico de código; não executadas operações financeiras. |
| T03 | Admin: extrato, documentos, observação e carteiras (16) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#ainda-é-trabalho-de-frontend) | validação/comparação pendente; sem defeito adicional presumido | — | Componentes e consultas existem, mas falta comparação integral aos estados listados e regressão integrada. Isto é trabalho de validação do front, sem afirmar novo defeito visual ou ausência de API. Código: src/pages/TransctionPage.vue, src/components/Finance/WalletDirectory.vue, src/components/Finance/WalletOverview.vue. Navegador: sem aprovação integral por frame. |
| R01 | CRM de crédito: composição parcial e contratos do funil (23) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#cr06-e-lg08--complemento-de-1411) | validação/comparação pendente; sem defeito adicional presumido | backend | Há Lista/Cards/Kanban e escolha de tipo/cliente com testes parciais; revisão completa ainda pendente. OpenAPI de loans é informativo e não fornece funil, propostas, parceiros e comissões. Código: src/components/Workspaces/CreditWorkspace.vue, src/components/Workspaces/CreditOperationDetails.vue. Navegador: parcial/isolada histórica; não integral. |
| R02 | Parceiro: oferecido versus habilitado (2) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#definições-do-designer) | validação/comparação pendente; sem defeito adicional presumido | designer, backend | CR08/CR09 não definem como distinguir produtos oferecidos/habilitados; precisa decisão do designer/produto e persistência CRM. Composição integral não aprovada. Código: src/components/Workspaces/CreditWorkspace.vue. Navegador: histórica; não repetida em 16/11. |
| R03 | Detalhes de operação de crédito (1) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#cr06-e-lg08--complemento-de-1411) | implementação conferida | backend | CR06 composto/testado isoladamente; documentos/histórico informativos existem. Faltam dados e ações de funil/propostas, não a listagem informativa de loans. Código: src/components/Workspaces/CreditOperationDetails.vue. Navegador: isolada histórica; sem massa integrada de proposta. |
| M01 | Comunicação: base e prévia ainda a comparar (2) · [evidência](QA-2026-11-12-COMUNICADOS-TRANSFERENCIAS.md) | validação/comparação pendente; sem defeito adicional presumido | backend | Consulta e edição textual existentes; faltam revisão integral do frame e metadados/grupos editoriais. Não converter categorias HTTP nos grupos do desenho por aproximação. Código: src/components/Workspaces/PublicationWorkspace.vue, src/components/Workspaces/PublicationPreview.vue. Navegador: parcial histórica; frame integral pendente. |
| M02 | Redatores e seleção de grupo editorial (3) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#co02--cards-de-redatores-referência-recuperada-1411) | implementação conferida | backend | Cards/modal de redator e seletor compostos/testados; falta API de redatores/perfis/foto e correspondência dos grupos editoriais para persistência. Não simular sucesso. Código: src/components/Workspaces/AuthorCard.vue, src/components/Workspaces/AuthorDialog.vue. Navegador: histórica; não repetida em 16/11. |
| M03 | Editor de mídia e agendamento (4) · [evidência](CHECKLIST-UNICO-FIGMA-FRONT.md#definições-do-designer) | validação/comparação pendente; sem defeito adicional presumido | designer, backend | Estado aberto de mídia/H2/H3 e escolha de data de Programar não estão definidos nos contextos recuperados; editor completo não concluído. Metadados/anexos também exigem contrato. Código: src/components/Workspaces/PublicationWorkspace.vue. Navegador: histórica; não repetida em 16/11. |
| M04 | Abas/status da Comunicação e Auditoria (2) · [evidência](QA-2026-11-12-AUDITORIA-132-REVISAO-COMPLETA.md) | implementação conferida | — | Estados específicos de abas/status e consulta geral de Auditoria têm testes/publicação, incluindo filtros, exportação e navegação. Não certifica geração de todos os eventos em todos os módulos. Código: src/pages/Settings/AuditPage.vue, src/components/Workspaces/PublicationStatus.vue. Navegador: histórica; não repetida em 16/11. |
| P01 | Portal: saque sem envio conectado (5) · [evidência](evidence/qa-2026-11-16-inventory/api-contract-review.json) | implementação pendente confirmada | — | WalletOperation exige submitOperation; CashWalletPage e WalletTotal não o fornecem. POST /client/transactions/withdrawals existe. Integrar envio/retorno e testar sucesso real; não cobrar endpoint ausente nem afirmar sucesso atual. Código: portal:src/system/pages/Wallet/CashWalletPage.vue, portal:src/system/components/wallet/WalletTotal.vue, portal:src/system/components/wallet/WalletOperation.vue. Navegador: diagnóstico de código; envio não exercitado. |
| P02 | Portal: Home com métricas do motor (1) · [evidência](../../Strategy-analytics-v2/docs/QA-2026-10-19-HOME.md) | implementação conferida | backend | Dados reais e tratamento de indisponibilidade implementados; gráfico/comparação/resultados dependem de projeção operacional. Não copiar curva de exemplo. Código: portal:src/system/pages/DashboardPage.vue, portal:src/system/components/wallet/WalletTotal.vue. Navegador: histórica; não repetida em 16/11. |
| P03 | Portal: Home nova sem depósito (2) · [evidência](../../Strategy-analytics-v2/docs/QA-2026-10-19-HOME.md) | implementação conferida | — | Zero confirmado por consultas independentes, boas-vindas, períodos e navegação para Contratos têm evidências reais. Primeiro depósito não tem sucesso simulado. Código: portal:src/system/components/wallet/HomeEmptyState.vue. Navegador: histórica; não repetida em 16/11. |
| P04 | Portal: contratos e variações completas (8) · [evidência](QA-2026-11-12-LISTA-CONTRATOS.md) | validação/comparação pendente; sem defeito adicional presumido | backend | Lista/detalhe genéricos integrados e testados funcionalmente; não comprovam a composição integral dos frames e temas. Métricas individuais/performance ainda têm lacunas registradas. Não marcar todos os desenhos como concluídos pela aprovação de navegação. Código: portal:src/system/pages/contract/ContractsPage.vue, portal:src/system/pages/contract/ContractPage.vue. Navegador: navegação/dados testados; composição integral pendente. |
| P05 | Oferta de contrato (6) — classificação histórica superada em 17/11 | Implementado · revalidar | backend/designer | Fluxo de cinco passos conectado e testado na página de Contratos; variante visual ajustada. Comparação integral do fundo/estados condicionais continua aberta. Envio sem endpoint no OpenAPI atual. Ver entrega de 17/11 acima. |
| P06 | Portal: empréstimos/alavancagem legados (44) · [evidência](evidence/qa-2026-11-16-inventory/api-contract-review.json) | implementação pendente confirmada | backend | Páginas roteadas usam JSON fake; uploads simulam com setTimeout; bloqueio de nível compara só ==1, não regra oficial de nível 3. Remover simulação e integrar leituras GET /client/loans existentes. Solicitações/ofertas/funil não têm contrato completo; não pedir nova API para a listagem já disponível. Código: portal:src/system/pages/loan/LoanPage.vue, portal:src/system/pages/leverage/LeveragePage.vue, portal:src/system/layouts/leverage/yourLeverages/ActiveYourLeverages.vue, portal:src/system/layouts/loans/steps/DocUploadLoanLayout.vue. Navegador: código confirmado; fluxos legados não homologados. |
| P07 | Portal: Comunicação e metadados (7) · [evidência](QA-2026-11-12-COMUNICADOS-TRANSFERENCIAS.md) | implementação conferida | backend, massa | Lista/card/detalhe têm testes reais de bloqueio e controlados de sucesso. Falta massa nível 2 para sucesso real; autor/capa/grupos/anexos/PDF continuam sem contrato completo registrado. Massa não é bug da API. Código: portal:src/system/layouts/communication/CommunicationLayout.vue. Navegador: bloqueio real e sucesso controlado; sucesso integrado pendente. |
| P08 | Portal: Comunicação vazia e bloqueada (2) · [evidência](QA-2026-11-12-COMUNICADOS-TRANSFERENCIAS.md) | implementação conferida | — | Vazio/erro/bloqueio e retry têm testes controlados e bloqueio real de nível. Não pressupõe sucesso de publicação/recibo com nível 2. Código: portal:src/system/layouts/communication/CommunicationLayout.vue. Navegador: histórica; não repetida em 16/11. |
| P09 | Portal: perfil e documentação com lacunas cadastrais (3) · [evidência](QA-2026-11-04-PERFIL-DOCUMENTACAO-121-130.md) | implementação conferida | backend | Dados reais/edição/retomada testados; tipos documentais elegíveis e identificação de versão vigente continuam no reteste de 12/11. Renda atual, moedas e upload genérico já existem e não são cobrados de novo. Código: portal:src/composables/system/useClientProfile.js. Navegador: histórica; não repetida em 16/11. |
| P10 | Portal: bancos, termos e resumo do perfil (5) · [evidência](QA-2026-11-04-PERFIL-DOCUMENTACAO-121-130.md) | implementação conferida | — | Fluxos suportados retestados em homologação; titular derivado, termos/abas e resumo preservam dados reais. Éric fornece cenário bancário positivo; ausência fiscal de Cláudio é massa. Código: portal:src/composables/system/useClientProfile.js. Navegador: histórica; não repetida em 16/11. |
| P11 | Portal: patrimônio e dados além do DTO (2) · [evidência](QA-2026-11-12-PATRIMONIO-DOCUMENTOS-ABERTURA.md) | implementação conferida | backend | CRUD/documentos/fotos suportados testados; suítes e início do consórcio continuam sem campo específico. Características genéricas e moeda patrimonial automática já existem. Código: portal:src/system/layouts/config/RegisterAssetsLayout.vue. Navegador: histórica; não repetida em 16/11. |
| P12 | Portal: temas/variações ainda sem comparação integral (6) · [evidência](QA-2026-11-04-PERFIL-DOCUMENTACAO-121-130.md) | validação/comparação pendente; sem defeito adicional presumido | — | Teste de tema no perfil não aprova automaticamente os clones de Home/Comunicação/resumo; manter regressão específica por frame, sem afirmar defeito visual novo. Código: portal:src/system/pages/DashboardPage.vue, portal:src/system/pages/CommunicationPage.vue. Navegador: comparação específica pendente. |
| P13 | Portal: cadastro vigente e login (11) · [evidência](CHECKLIST-CADASTRO-SETE-ETAPAS.md) | implementação conferida | — | Matriz consolidada de 12/11 substitui as notas iniciais de prévia: cadastro/código, profissional antes de documentos, consentimentos, submit, retomada e bloqueio/análise têm evidências. Etapa 2 aprovada confirma e-mail; o título legado não autoriza inventar SMS. Código: portal:src/system/pages/registration/RegistrationReviewPage.vue, portal:src/system/components/registration/RegistrationEmailStep.vue, portal:src/services/registrationIntegration.js. Navegador: histórica; não repetida em 16/11. |
| P14 | Portal: variantes internacionais de documentos (7) · [evidência](CHECKLIST-CADASTRO-SETE-ETAPAS.md) | validação/comparação pendente; sem defeito adicional presumido | — | Existem definições/validações por variante; teste integrado BR não aprova os outros sete países/regiões. Executar massa e catálogo por país antes de atribuir falha ao backend. Código: portal:src/services/registrationDocuments.js, portal:src/system/pages/registration/RegistrationDocumentPage.vue. Navegador: validações locais por variante; upload/retomada integrados pendentes. |

## EC01 — Identidade do Motor configurada (16/11)

- [x] Referência 1484:79229 reconfirmada, com contexto completo e screenshot em [evidence/qa-2026-11-16-identity](evidence/qa-2026-11-16-identity). Onze SVGs originais locais: Box do título/ChevronDown 16 px, oito ícones de escolha 20 px e Check 22 px. Arquivos não vazios e dimensões raiz verificadas.
- [x] Extraído LogicIdentity, reutilizando ProfileSection, LabelForm, GlassSelect e QInput. Mesmos seis campos: Nome/ID na primeira linha, Descrição completa e Status/Moeda/Tipo na terceira; campos de 36 px, rótulos externos e espaçamentos de 24 px. Nenhum campo ou ação extra.
- [x] Oito escolhas de ícone com os valores internos existentes (incluindo activity1), seleção azul, sete amostras circulares de cor e check selecionado. Cores visuais atualizadas para os valores explícitos do frame; a primeira opção escura conserva #153d49 no rascunho, sem migração de dados. A prévia EC02 segue as escolhas do formulário. Não há persistência nova.
- [x] ID automático bloqueado e sem ID de exemplo; moedas vêm das opções reais já carregadas e status mantém as nomenclaturas existentes. Tipo de Motor continua sem opções inventadas e bloqueado. O exemplo Variação Indexada não foi adotado como enum de API sem contrato.
- [x] Quatro testes SSR/script do componente: três inputs/três seletores, moedas/status reais e ausência de exemplos; atualização/limpeza dos textos e seleção de moeda preservando ciclo; oito ações de ícone/sete de cor emitindo cópias independentes; identificação fornecida e marcação das escolhas atuais. ProfileSection, LabelForm e GlassSelect são reais; controles Quasar são adaptadores. Ações de ícone/cor são testadas pela função de emissão real, não por clique/teclado no navegador.
- [x] Lint, build, diff da entrega e 330 testes locais aprovados (oito de estudo preexistentes fora da entrega). Detector sinalizou Consolas fora do DESIGN.md antigo; mantida exclusivamente no ID porque consta explicitamente no Figma. Demais avisos de cor/medida também seguem a referência; não foi alterado o design system global.
- [x] Commit/push 655ad6a; [deploy 43915027527 concluído com sucesso](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43915027527), incluindo auditoria, testes, lint, build, upload e ativação. Publicado em https://admin.strategyanalytics.com.br/.
- [x] HTTP após o deploy: entrada /assets/index-C2fah4C5.js referencia AdminWorkspacePage-DylB8M12.js contendo o EC01; os onze SVGs retornam 200 e são idênticos aos arquivos locais. Evidência published-http.json. Não valida aparência, medidas efetivas, menus ou interação no navegador.
- [ ] Navegador: comparação visual com o frame, seis campos/ícones/cores, fontes e contraste, dimensões efetivas, seleção por clique e teclado, foco, menus de status/moeda, interação com prévia, quebra em celular, nomes longos, Cancelar/retornar e console.

**Limitação de validação:** checks executados em código/SSR, pipeline de deploy e HTTP dos arquivos publicados. Não houve nova tentativa de navegador após a interrupção anterior por impossibilidade de confirmar a URL no Windows. Responsividade e estados visuais de seleção/foco estão implementados, mas ainda não observados no navegador; não declarar o EC01 visualmente homologado.

**API:** permanece o contrato reconfirmado no EC03 de 16/11: catálogo de motores oferece metadados, sem a configuração operacional completa do formulário (tipo, moeda firmada, status operacional, ícone/cor e parâmetros). Não foi criada escrita alternativa de configuração no endpoint de metadados; o fluxo de salvar operacional continua pendente. Evidência do contrato em api-review.json do EC03. Não há nova falha de API confirmada nesta rodada.

**Designer:** nenhum novo bloqueio para o estado configurado recuperado. Oito ícones/sete cores são escolhas já existentes, ajustadas ao desenho; os menus abertos e telas completas permanecem com a revisão própria do inventário.

## EC02.1 / EC02.2 / EC02.3 — prévia do motor em criação (16/11)

- [x] Três referências reconfirmadas: 1484:79361 Alpha-2 Institucional, 1484:79457 Delta-Green e 1484:79553 Atlas-Orange. Contextos completos e screenshots arquivados em [evidence/qa-2026-11-16-preview](evidence/qa-2026-11-16-preview).
- [x] Prévia simplificada substituída pela composição do desenho: faixa de cor, identidade/ID/configuração, status, moeda firmada, ciclo, índices, alvo, intervalo, próxima atualização, vínculos e rodapé. Só apresentação do rascunho, sem novos campos editáveis ou ações. Nome/cor/ícone permanecem ligados às escolhas existentes; a paleta do formulário não foi alterada nesta entrega.
- [x] ChartPie original de 24 px e Clock original de 12 px salvos localmente. Os SVGs dos três estados foram comparados por SHA-256 e são idênticos (assets-review.json). Outros ícones continuam dinâmicos, usando WorkspaceIcon existente em sua dimensão nativa.
- [x] A prévia continua exclusiva da criação; configuração Válida só aparece quando validateLogic do editor aprova o rascunho. Incompleta aparece sem validação positiva, com travessão. Não há ID automático fictício. Moeda usa o catálogo real ou o código escolhido; ciclo só formata datas completas válidas, incluindo passagem entre anos.
- [x] Índice inicial não é mais apresentado como índice atual real. Índice Atual e Próxima Atualização permanecem indisponíveis sem projeção operacional. Índice final usa projectedFinalIndex existente; alvo zero e quantidade zero de contratos selecionados no rascunho são preservados. Não se copiam os 4 vínculos/data/intervalo dos exemplos.
- [x] Quatro testes SSR do componente e WorkspaceIcon reais: três nomes/cores e validação/projeção; ausência de validação positiva/dados operacionais inventados; mudança/limpeza de alvo, zero, ícone e escape do nome; datas inválidas e ciclo entre anos. Sem controles Quasar neste componente. Isto valida a renderização HTML, não o CSS/layout no navegador.
- [x] Lint, build, diff da entrega e 326 testes locais aprovados (oito de estudo preexistentes fora da entrega). Detector: zero antipadrões; avisos do DESIGN.md antigo mantidos por corresponderem à referência explícita.
- [x] Commit/push 7a67b61; [deploy 43913646297 concluído com sucesso](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43913646297), incluindo auditoria, testes, lint, build, upload e ativação. Publicado em https://admin.strategyanalytics.com.br/.
- [x] HTTP após o deploy: entrada /assets/index-BX4LLFom.js referencia AdminWorkspacePage-Dm9uPG_Y.js contendo a nova prévia; os dois SVGs retornam 200 e são idênticos aos arquivos locais. Evidência published-http.json. Não valida renderização nem interação no navegador.
- [ ] Navegador: comparação dos três estados com o Figma, largura/altura/espaçamento, opacidade/contraste efetivo, ícones carregados e dimensão renderizada, títulos/códigos longos, cor/status/badges, rolagem sticky, celular sem excesso horizontal e retorno/cancelamento do formulário.

**Limitação de validação:** não houve nova automação de navegador após a interrupção anterior por impossibilidade de confirmar a URL no Windows. A prévia tem quebra de texto, largura flexível e sticky desativado no breakpoint existente de 1100 px, mas estes comportamentos ainda não foram observados no navegador. Não declarar revisão visual ou fluxo integrado homologado.

**API:** permanece a dependência reconfirmada no EC03 de 16/11 (api-review.json daquele complemento): catálogo sem projeção operacional e sem gravação da configuração. A prévia não cria motor nem grava status/cor/ícone/parâmetros, não transforma isSelectable em status e não apresenta o rascunho como dado persistido. Nenhum novo bloqueio de API foi inventado.

**Designer:** os três frames diferem em nome e faixa de cor; essas diferenças são dados da prévia. Estados de configuração inválida/incompleta não foram inventados como novo desenho: a prévia só mostra o badge positivo quando a validação existente conclui. Identidade EC01 e formulários completos continuam com a revisão separada do inventário.

## EC03 — Frequência de Atualização (16/11)

- [x] Referência 1484:79652 reconfirmada com contexto completo e screenshot arquivados em [evidence/qa-2026-11-16-frequency](evidence/qa-2026-11-16-frequency). Clock, ChevronDown e Calendar originais locais, não vazios e com dimensões raiz de 16 × 16 px.
- [x] Seis campos existentes organizados como no desenho: Intervalo Operacional/Atualizações por Dia; Primeira Execução/Última Atualização/Próxima Atualização; Atualizações Estimadas no Ciclo em largura total. Reutilizados ProfileSection, LabelForm, GlassSelect e QInput, com campos de 36 px e espaçamentos de 24 px. Sem campos ou ações extras.
- [x] Primeira Execução mantém datetime-local e edição pelo formulário original; leitura bloqueia o campo. Quatro resultados calculados e intervalo sem opções reais permanecem bloqueados. Nenhum valor 48/4368, data de exemplo, agendamento calculado ou catálogo de intervalos foi injetado. Zero recebido é preservado; datas de atualização ausentes aparecem como travessão.
- [x] GlassSelect recebeu dropdownIcon opcional, mantendo exatamente o ícone anterior por padrão. O EC03 passa o SVG de 16 px do frame, sem alterar os demais seletores.
- [x] Quatro testes SSR: ausência de dados sem exemplos/opções fictícios; valores conhecidos/zero sem cálculo inventado; editar/limpar Primeira Execução emitindo cópia do formulário e preservando os outros campos; leitura bloqueada e seta padrão do GlassSelect preservada. ProfileSection, LabelForm e GlassSelect reais são compilados no teste; controles Quasar são adaptadores, portanto o teste não valida interação nativa ou layout.
- [x] Lint, build, diff da entrega e 322 testes locais aprovados (oito testes de estudo preexistentes fora da entrega). Detector do componente: zero antipadrões; medidas explícitas do Figma mantidas nos avisos do DESIGN.md antigo.
- [x] Commit/push 81d1e4b; [deploy 43902508086 concluído com sucesso](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43902508086), incluindo auditoria, testes, lint, build, upload e ativação. Publicado em https://admin.strategyanalytics.com.br/.
- [x] HTTP publicado: index-nZPfnIYr.js referencia AdminWorkspacePage-d4dpXoAP.js contendo o EC03; os três SVGs retornam 200 e são idênticos aos arquivos locais. Evidência published-http.json; isto não valida renderização ou interação no navegador.
- [ ] Navegador: comparação visual desktop/celular, 2/3/1 colunas e quebra para uma coluna, ausência de overflow, contraste/medidas/ícones carregados, calendário nativo por clique e teclado, preenchimento/limpeza/Cancelar, recolher/reabrir configuração, retorno do LG09 e console.

**Limitação de validação:** os checks desta rodada são código/SSR, pipeline de publicação e HTTP dos arquivos servidos. Não houve nova automação de navegador, após a interrupção anterior por impossibilidade de confirmar a URL no Windows. Responsividade e posicionamento do indicador nativo de calendário estão implementados, mas ainda não observados no navegador; não declarar estes fluxos homologados.

**API:** OpenAPI reconsultada em 16/11: EngineResponse continua com id/code/name/description/isSelectable/createdAtUtc/updatedAtUtc; não há intervalo operacional, execuções/dia, agendamento ou estimativas, nem gravação operacional nos três caminhos de engines. Campos/dados derivados não são presumidos a partir de metadados; a seleção de intervalo permanece bloqueada sem opções. Evidência api-review.json. Sem nova escrita ou falha de negócio induzida para teste.

**Designer:** nenhum novo bloqueio para o frame preenchido recuperado. O desenho do calendário aberto e das opções de intervalo não foi presumido; o campo existente conserva o seletor nativo e o intervalo aguarda seu catálogo real.

## EC07 — Fechamento Soberano (16/11)

- [x] Implementação baseada no contexto completo já recuperado do frame 1484:79941, arquivado com screenshot em [evidence/qa-2026-11-16-sovereign](evidence/qa-2026-11-16-sovereign). Dois SVGs originais locais: Target de 16 px no título e de 20 px no princípio; arquivos não vazios e dimensões raiz verificadas.
- [x] Reutilizados ProfileSection, LabelForm e QInput. Três campos existentes bloqueados inclusive na edição: Índice Inicial do Ciclo, Alvo do Ciclo e Índice Final Obrigatório. Divisor, rótulos de 12 px, inputs de 36 px, paleta/glass e bloco Princípio do Fechamento Soberano seguem a referência. Nenhum campo ou ação extra.
- [x] Índice final continua usando projectedFinalIndex do formulário original; não há segundo estado, valor padrão de motor real, gravação nem afirmação de fechamento aplicado. Valores ausentes ficam vazios; alvo zero conhecido é preservado. Índices são apresentados com quatro casas; alvo com duas, sem alterar a precisão do modelo.
- [x] Três testes de renderização SSR do componente real: ausência de dados e bloqueio dos campos; alvo zero/projeção/precisão do modelo; alteração e limpeza dos parâmetros originais, ignorando índice final antigo. Componentes visuais são substituídos por adaptadores no teste; isto não valida layout, Quasar real ou interação de navegador.
- [x] Lint e build aprovados; 318 testes locais passaram, incluindo oito testes de estudo preexistentes fora desta entrega. Detector do componente: zero antipadrões; avisos de escala do DESIGN.md antigo mantidos por corresponderem aos valores explícitos do Figma.
- [ ] Revisão visual renderizada em desktop e celular: comparação de dimensões/espaçamentos, contraste efetivo, divisor, ícones carregados e sua geometria final, quebra do título/princípio e ausência de excesso horizontal.
- [ ] Navegador: validar atualização ao editar parâmetros, limpeza, Cancelar, recolher/reabrir configuração, ida/volta do LG09 e ausência de erros no console. A regra de uma coluna abaixo de 600 px está implementada, mas ainda não observada no navegador.
- [x] Commit e push do EC07: 472e20c. [Deploy 43901095972 concluído com sucesso](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43901095972), com auditoria de dependências, testes, lint, build, upload e ativação aprovados. Publicado em https://admin.strategyanalytics.com.br/.
- [x] Verificação HTTP após o deploy: entrada index-BxukhSXb.js referencia AdminWorkspacePage-BXjj1yxi.js contendo o EC07; os dois SVGs retornam 200 e são idênticos aos arquivos locais. Evidência published-http.json. Esta verificação confirma os arquivos servidos, sem validar a renderização.
- [ ] Reteste no navegador em homologação: comparação com o Figma, desktop/celular, carregamento e dimensões efetivas dos ícones, atualização/limpeza dos parâmetros, Cancelar, recolher/reabrir, retorno do LG09 e console. Não executado nesta publicação.

**Limitação de validação:** na tentativa anterior, o controle do navegador foi interrompido por não conseguir confirmar a URL atual no Windows. Nesta implementação foram executados checks de código/SSR, pipeline de deploy e verificação HTTP dos arquivos publicados; não declarar os fluxos do EC07 homologados ou visualmente aprovados.

**API:** permanece a dependência já documentada no exame de 15/11: catálogo sem projeção/configuração operacional do ciclo e sem gravação desses parâmetros. O EC07 só apresenta os campos do formulário existente e o cálculo de projeção; não comprova execução/fechamento soberano no backend. A API não foi reconsultada nesta rodada; não há novo bloqueio confirmado.

**Designer:** nenhum novo bloqueio para este frame. Os demais frames continuam com o próprio estado no inventário.

## EC06 — limites diários e mensais (15/11)

- [x] Referência já recuperada 1484:79883 reconfirmada e arquivada com contexto completo, screenshot e três SVGs originais em [evidence/qa-2026-11-15-limits](evidence/qa-2026-11-15-limits).
- [x] Quatro campos existentes organizados em Diário/Mensal, com Shield/Timer/Calendar, sufixos % e nota contornada do desenho. Nenhum campo de limite efetivo, botão ou ação foi acrescentado; não há cálculo/valor novo na nota.
- [x] Extraído PercentInput neutro usando LabelForm/QInput e reutilizado em Probabilidade. LabelForm conserva o padrão de 14 px; tamanho de 12 px é opcional no EC06. Probabilidade mantém 14 px/linha de 14 px, inputs de 36 px, campo negativo bloqueado e estados 50/50/60/50.
- [x] Limites aceitam edição decimal assinada com ponto ou vírgula, exibem vírgula e pelo menos duas casas ao sair do campo, mantêm o modelo numérico e não arredondam a precisão digitada. Campos vazios continuam vazios; zero real aparece como 0,00. Pisos negativos usam #ff8a8a, com correção local da regra global que forçava branco.
- [x] Local integrado: Quant Core com quatro campos vazios/bloqueados; edição temporária de 0,80/-0,80 e 12,00/-12,00, sinal incorreto sinalizado por aria-invalid, retorno do LG09 e configuração recolhida/reaberta preservando valores. Limpar/restaurar os quatro campos volta a desabilitar Salvar Alterações; Cancelar restaura leitura vazia. Nenhuma gravação.
- [x] Isolado: painel 798,39 × 448 px, dois grupos de aproximadamente 362,2 × 206 px, quatro inputs de 36 px e três SVGs de 16 px. Digitar -0.805 retorna modelo -0.805 e exibição -0,805; zero não vira dado ausente; leitura bloqueia os campos. Rótulo padrão permaneceu em 14 px/gap 4 px. Exemplos isolados removidos antes da entrega.
- [x] Revisão em 1280/390 px: painel real desktop de 895 × 448 px e pisos vermelhos; móvel de 309 × 734 px, grupos em uma coluna, página de 375 px sem excesso horizontal e digitação sequencial -0,8 preservada. Isolado móvel: 327 × 718 px, também sem excesso horizontal.
- [x] Lint/build/diff da entrega e 315 testes locais aprovados (307 versionados; oito de estudo preexistentes fora da entrega). Publicado em 05f8be7; [deploy 43768969147 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43768969147).
- [x] Homologação em 1280/390 px: consulta com quatro campos vazios/bloqueados, rascunho decimal assinado, pisos vermelhos, sinal incorreto sinalizado, retorno do LG09 e recolher/reabrir preservando valores. Restaurar os quatro vazios desabilita Salvar; Cancelar restaura consulta. Inputs de 36 px; painel desktop 895 × 448 px; móvel de 309 px dentro da página de 375 px sem excesso horizontal, digitação sequencial -0,8 exibida como -0,80.
- [x] Regressão publicada de Probabilidade: 60/50 mantém negativa bloqueada, mostra soma 110% e regra violada; corrigir para 50/50 retorna 100% e regra válida. Console sem erros/avisos; rascunhos cancelados, sem gravação operacional. Evidências published-readonly.jpg, published-edit.jpg, published-mobile.jpg, published-probability-regression.jpg e validation-results.json. A captura preenchida é uma prévia em rascunho cancelado, não configuração persistida.

**API:** OpenAPI reconsultada em 15/11 não contém os quatro limites/configuração operacional em EngineResponse. POST/PATCH do catálogo continuam limitados a metadados; faltam projeção/consulta e gravação operacional. O front não injeta os exemplos 0,80/-0,80/12,00/-12,00 em motor real, não chama metadados para salvar configuração e mantém as validações de sinal/hierarquia existentes. Evidência: api-review.json. Não declarar consulta/gravação dos limites integradas.

**Designer:** nenhum novo bloqueio do EC06 consultado. Dois grupos internos seguem o frame, preservando a estrutura vertical das seções do editor; os demais frames continuam separados no inventário.

## EC04.1 / EC04.2 — probabilidade direcional válida e inválida (15/11)

- [x] Referências já recuperadas 1484:79712 (50/50 válido) e 1484:79755 (60/50 inválido) reconfirmadas e arquivadas com contextos completos, screenshots e dois SVGs originais em [evidence/qa-2026-11-15-probability](evidence/qa-2026-11-15-probability).
- [x] Composição do desenho: Gauge, dois campos existentes com sufixo %, Barra Visual 100%, segmentos Alta/Baixa, soma e caixa de regra. Chance Negativa permanece bloqueada como nos frames e não é recalculada ao digitar a positiva. Sem novo campo ou ação.
- [x] Reutilizados ProfileSection, LabelForm e QInput. Inputs de 36 px, barra de 32 px e Gauge de 16 px; painel isolado 798,39 × 408 px. Estado 50/50 mostra 100% em verde; 60/50 preserva os dois valores, mostra 110% e regra violada em vermelho. Só as larguras gráficas são normalizadas: 60/110 e 50/110; os valores de negócio não mudam.
- [x] Valores ausentes/incompletos não viram zero, barra simulada ou soma vermelha. Ambos indisponíveis no Quant Core mostram soma neutra; preencher só a positiva não inventa a negativa. Limpeza retorna a indisponível, correção para 50/50 remove erro e valores fora de 0–100 recebem erro específico dentro da mesma caixa de regra.
- [x] Renderização, validação de salvar e modal compartilham a mesma decisão, com a tolerância numérica já existente. Valores emitidos são número/null; editar e restaurar o valor original volta a desabilitar Salvar Alterações, sem falso estado alterado.
- [x] Local integrado: leitura do Quant Core sem dados; edição incompleta e Cancelar; novo motor 50/50 → 60/50 → 101/50 → campo vazio → 50/50; negativo bloqueado, ArrowUp/ArrowDown 50 → 51 → 50 e digitação decimal 0.5 preservada. Rascunhos cancelados; nenhuma gravação.
- [x] Isolado: 0/100 e 100/0 preservam zero e ocupam corretamente a barra; 33,3/66,7 soma 100%; leitura bloqueia os campos e ausência de dados não exibe alerta. Cenários do desenho arquivados; arquivos temporários removidos.
- [x] Revisão móvel em 390 px: campos em uma coluna, barra de 32 px, painel real de 343 px/530 px de altura e página de 375 px sem excesso horizontal. Isolado: página de 390 px e painel de 342 × 530 px. Exemplos isolados não representam dados retornados pela API.
- [x] Lint/build/diff da entrega e 312 testes locais aprovados (304 versionados; oito de estudo preexistentes fora da entrega). Três testes novos verificam ausência de coerção para zero, largura gráfica/valores originais e decisão comum entre exibição, salvar e modal. Detector do componente: zero antipadrões.
- [x] Publicado em dac8e2d; [deploy 43762160678 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43762160678). Homologação: Quant Core sem dados e sem erro falso; edição parcial preservada no retorno do LG09; Salvar Alterações desabilitado → habilitado → desabilitado ao restaurar o original. Rascunho novo 50/50 → 60/50 → 101/50 → vazio → correção, ArrowUp/ArrowDown e digitação decimal 0.5 passaram. Chance Negativa permaneceu bloqueada e inalterada.
- [x] Revisão publicada em 1280/390 px: inputs de 36 px, barra de 32 px e Gauge original de 16 px carregado no estado correspondente. 60/50 mostra 110% e proporção gráfica de aproximadamente 54,545%/45,455%; no celular, painel de 343 × 530 px, campos em uma coluna e página de 375 px sem excesso horizontal. Console sem erros/avisos. Rascunhos cancelados, catálogo conservou um motor e nenhuma gravação operacional foi executada. Capturas published-valid.jpg, published-invalid.jpg, published-unknown.jpg, published-mobile.jpg, published-unknown-mobile.jpg e validation-results.json. A captura inválida é uma prévia em rascunho cancelado, não uma configuração persistida.

**API:** reconsulta da OpenAPI em 15/11 confirmou que EngineResponse não contém probabilidades/configuração operacional e que POST/PATCH do catálogo só aceitam metadados. Falta projeção/consulta e gravação operacional para integrar as probabilidades; o frontend não manda esses campos ao catálogo nem completa a Chance Negativa com um valor inventado. api-review.json preserva schemas/operações. Estados 50/50 e 60/50 foram testados em rascunhos e isolamento; não declarar gravação operacional integrada.

**Designer:** nenhum novo bloqueio dos dois estados consultados. Chance Negativa bloqueada e 60/50 inválido seguem os frames; não foi presumida regra de complemento automático. As demais seções do motor continuam com revisão própria no inventário.

## EC05.1 / EC05.2 — zona de amortecimento (15/11)

- [x] Referências já recuperadas 1484:79802 (desativada) e 1484:79819 (ativada + tabela) reconfirmadas e arquivadas com contextos completos, screenshots e três SVGs originais em [evidence/qa-2026-11-15-damping](evidence/qa-2026-11-15-damping).
- [x] Checkbox genérico substituído pelo switch e composições do desenho. Ativação no rascunho mostra tabela com Faixa, De, Até, Chance positiva e Chance negativa; cinco faixas na ordem aprovada. Recolher/Expandir usa o mesmo controle, mantém os valores e é operável por Enter/Espaço.
- [x] Reutilizados ProfileSection e QTable; não há novos inputs de configuração. Modelo das células é só de apresentação, sem presumir payload ou calcular percentuais/faixas. Valores ausentes não viram zero; zero real é preservado; cores de sinal só são aplicadas a números conhecidos.
- [x] Motor existente sem projeção operacional retorna estado local nulo e mostra Indisponível em leitura, sem afirmar Desativada. Editar permite escolher um estado para o rascunho; Cancelar restaura indisponibilidade. Ativar não chama API nem afirma execução do motor.
- [x] Local integrado: Quant Core em leitura indisponível; editar/ativar/desativar, recolher/reabrir, voltar do LG09 mantendo estado recolhido e Cancelar. Criação conserva o padrão desativado; nome fictício preservado ao recolher/reabrir e rascunho cancelado. Nenhuma gravação.
- [x] Isolado: off medido em 798,39 × 210 px, switch 32 × 18,39 px; on em 1502 × 394,98 px, cinco colunas/cinco linhas de 36,8 px, percentuais do desenho e cores #66e59e/#ff8a8a. Três SVGs em 16 × 16 px. Leitura bloqueia switch mas permite recolher; dados presentes preservados e dados ausentes mostram 20 células indisponíveis. Exemplos ficaram só no cenário isolado, removido antes da entrega.
- [x] Revisão em 1280/390 px: páginas reais com 1265/375 px sem excesso horizontal; no celular a tabela de 721 px rola dentro da área de 267 px. Isolado móvel: região de 300 px e tabela de 720 px; teclado moveu scrollLeft de 0 para 120.
- [x] Lint/build/diff da entrega e 309 testes locais aprovados (301 versionados; oito de estudo preexistentes fora da entrega). Três testes novos cobrem faixas sem dados, zero, sinais, entradas inválidas e preservação da origem. Detector do componente: zero antipadrões; cores e medidas explícitas do desenho preservadas.
- [x] Publicado em bb4a79f; [deploy 43757389939 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43757389939). Homologação: leitura sem configuração, estado misto no rascunho, ativar/desativar, recolher por Enter/reabrir por Espaço, retorno do LG09 mantendo recolhimento e Cancelar restaurando indisponibilidade passaram. Criação fictícia preservou nome durante recolhimento e foi cancelada; nenhum motor criado.
- [x] Revisão publicada em 1280/390 px: cinco colunas/cinco faixas, 20 células indisponíveis, cabeçalhos sem caixa-alta forçada e linhas de 36,8 px. Ícones usados nas dimensões nativas de 16 px. Página móvel de 375 px sem excesso horizontal; tabela de 721 px contida em 267 px, scrollLeft de 0 para 120 pelo teclado. Console sem erros/avisos; nenhuma gravação de motor/contrato. Capturas published-readonly.jpg, published-active.jpg, published-readonly-mobile.jpg, published-active-mobile.jpg e validation-results.json. A captura ativa é um rascunho temporário cancelado, não a configuração persistida do motor.

**API:** OpenAPI reconsultada em 15/11 continua oferecendo somente catálogo e vínculos de motores. EngineResponse tem identidade, descrição, isSelectable e datas, mas não ativação/configuração da zona nem faixas/probabilidades; também não há rota de gravação operacional. api-review.json preserva a evidência. Não copiar valores ilustrativos do Figma, derivar configuração dos limites diários ou declarar consulta/gravação da zona integradas. As células atuais são explicitamente indisponíveis.

**Designer:** nenhum novo bloqueio para os dois estados consultados e o recolhimento do mesmo controle. Os demais estados do LG04/LG05/LG06 continuam com sua revisão própria no inventário.

## LG04 — menus de status, vínculos e ordenação (15/11)

- [x] Reconfirmadas e arquivadas as três referências já recuperadas: DD01 1484:77335, DD02 1484:77346 e DD03 1484:77353. Contextos completos e screenshots em [evidence/qa-2026-11-15-lg04](evidence/qa-2026-11-15-lg04).
- [x] Menus compactos com glass, opção selecionada azul/check à esquerda e linhas de 28 px. Status: Todos, Ativa, Pausada, Em Análise e Inativa; Vínculos: Todos, Com vínculos e Sem vínculos; oito opções de ordenação agrupadas em PERFORMANCE, OPERACIONAL e GERAL. Sem campos ou ações novos.
- [x] Extraído CompactGlassSelect, compondo GlassSelect. O seletor compartilhado só recebeu uma classe opcional de popup; seu padrão, seleção e check à direita foram preservados e retestados isoladamente.
- [x] A–Z genérico foi substituído pelas opções do DD03. Reconsulta da API identificou createdAtUtc/updatedAtUtc; a data de criação real permite Mais Recentes/Mais Antigas. A ordenação só habilita quando todos os registros têm datas válidas, preserva empates e não muda o array de origem. Campo inicia sem afirmar performance. Status/Vínculos conservam Todos, sem tratar valores ausentes como zero ou sem vínculos.
- [x] Local real: abrir/fechar menus por clique/teclado; opções sem projeção operacional desabilitadas com descrição de indisponibilidade. ArrowDown/Enter não alteram Status: Todos. Mais Recentes por clique e Mais Antigas por teclado passaram; Cards/Lista, busca vazia e abrir/voltar preservam a escolha e o Quant Core. O catálogo tem apenas um registro, portanto a ordem entre múltiplos registros foi validada nos testes automatizados, não nessa consulta integrada.
- [x] Isolado: oito seleções corretas e respectivas emissões, teclado atravessando grupos, destaque/check, menu sem opções, seletor padrão Real → Dólar. Em 390 px, menu de 300 px dentro da página, sem excesso horizontal. Arquivos temporários removidos; essa seleção habilitada não representa operação integrada da API.
- [x] Revisão local em 1280/390 px: menus de status/vínculos/ordenação com 268/258/300 px; ordenação com três grupos/oito opções e 346 px de altura. No aplicativo móvel, página de 375 px e menu entre x=46 e x=346.
- [x] Lint/build/diff da entrega e 306 testes locais aprovados (298 versionados; oito de estudo preexistentes fora da entrega). Três novos testes verificam datas completas/válidas, ordem crescente/decrescente, empates, imutabilidade e ausência de fallback para a data de edição. Detector: zero antipadrões.
- [x] Publicado em ed4af51; [deploy 43752936637 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43752936637). Homologação: abrir/fechar os três menus, Todos preservado, foco após Escape, Mais Recentes por clique, Mais Antigas por teclado, Cards/Lista, busca vazia e abrir/voltar passaram. A API real possui um motor; ordenação relativa entre vários registros foi validada por teste automatizado.
- [x] Revisão publicada em 1280/390 px: menus desktop com 268/258/300 px e opções de 28 px; três grupos/oito opções na ordenação, seis desabilitadas e duas disponíveis. Mobile: página de 375 px, ordenação entre x=46 e 346, Status entre x=29 e 297; Vínculos ajusta largura ao espaço disponível, terminando em x=375. Três setas existentes carregadas em 10 × 10 px. Console publicado sem erros/avisos; nenhuma gravação. Evidências published-status.jpg, published-links.jpg, published-order.jpg, published-mobile.jpg e validation-results.json.

**API:** reconsultada em 15/11, agora inclui createdAtUtc e updatedAtUtc. Quant Core retorna criação válida e edição nula: Mais Recentes/Mais Antigas já integradas; criação não é mais pendência. Continuam faltando status operacional, presença/quantidade de vínculos, performances do ciclo e desde o início, alvo, intervalo e atualização operacional. IsSelectable não equivale a Ativa/Inativa; ausência de quantidade não equivale a Sem vínculos. UpdatedAtUtc do catálogo não é presumido como atualização operacional e seu valor nulo não foi classificado como bug de API. As seis ordenações operacionais e os filtros específicos ficam desabilitados até existir a projeção/contrato necessário. Não exige necessariamente novo endpoint: campos ou filtros podem integrar o contrato existente. Evidência: api-review.json. Não declarar filtros/ordenação operacional integrados aprovados.

**Designer:** nenhum novo bloqueio para os três menus consultados. A linha em hover do painel LG04 e as telas completas LG01/LG02 continuam com revisão própria no inventário.

## LG01 — card em hover e navegação Vínculos (15/11)

- [x] Referência já recuperada 1484:77226 (EC01 do LG01) arquivada integralmente com screenshot e cinco SVGs originais em [evidence/qa-2026-11-15-lg01-hover](evidence/qa-2026-11-15-lg01-hover).
- [x] Card de catálogo substituído pela composição da referência: identidade, código/status, quatro indicadores, ciclo, performance, próxima atualização/encerramento e fechamento. Dimensões 364 × 392 px no desktop; 343 × 392 px na tela de 390 px, sem rolagem horizontal.
- [x] Faixa Abrir · Editar · Vínculos aparece em hover/foco; em aparelho sem hover permanece acessível. O badge de fechamento fica encoberto pela faixa como no estado desenhado, sem trecho cortado. Botões são alcançáveis por Tab e têm foco visível; menu reutiliza RowActions e o SVG horizontal do desenho.
- [x] Vínculos, pela faixa e pelos menus de Cards/Lista, abre o motor na seção existente Papéis Vinculados ao Motor, com rolagem e foco após o carregamento. Nenhuma nova tela ou endpoint foi inventado.
- [x] Local integrado: Abrir, Editar/Cancelar, retornar, Vínculos nas duas visualizações, busca vazia e resumo LG03 por Enter/Escape. Sem gravação de motor/contrato ou dados operacionais inventados.
- [x] Isolado: estado Encerrado somente com status explicitamente fornecido; ícones chart-pie 20 px, ellipsis 16 px, link/circle-check/clock 12 px carregados nas dimensões nativas. Emissões open/edit/links conferidas. Nome de 375 caracteres e código de 120 quebram dentro do card sem excesso horizontal. Arquivos fictícios removidos.
- [x] Lint, build e 303 testes locais aprovados (295 versionados; oito de estudo preexistentes preservados fora da entrega). Diff da entrega aprovado. Detector do componente: zero antipadrões; dimensões/cores explícitas da referência prevalecem sobre avisos do DESIGN.md antigo.
- [x] Publicado em 9cd4923, com ajuste de rolagem móvel em 7fe945c; [deploy 43746595786 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43746595786). Em homologação: Abrir por Enter, Editar/Cancelar, Vínculos pela faixa, menus Cards/Lista, recarga direta da seção, retorno, busca vazia e LG03 Enter/Escape passaram.
- [x] Revisão publicada em 1280/390 px: card 364 × 392 / 343 × 392 px; sem excesso horizontal; três SVGs usados pelo catálogo nas dimensões nativas. Estado Encerrado e seus dois ícones adicionais foram conferidos isoladamente, pois a API não retorna esse status. Foco em Vínculos a 20 px no desktop e 72 px no celular; título a 89 px, abaixo do cabeçalho fixo de 50 px. Console publicado sem erros/avisos; nenhuma gravação. Evidências: published-desktop.jpg, published-mobile.jpg, published-links-mobile.jpg e validation-results.json.

**API:** continua faltando a projeção operacional do motor (status, indicadores, sinais de performance/aderência, ciclo, atualização/encerramento, fechamento e vínculos operacionais). O catálogo fornece identidade/descrição/isSelectable e datas de criação/edição (reconfirmadas no complemento LG04); esta flag não é convertida em status. Nenhuma letra, badge positivo, percentual, data ou quantidade dos exemplos do Figma foi copiada para dados reais. A navegação está integrada; a consulta operacional da seção de Vínculos continua explicitamente indisponível. Evidência HTTP já registrada no complemento LG03, reusada aqui sem acrescentar uma nova falha de API.

**Designer:** nenhum novo bloqueio do EC01 consultado. LG01 completo, LG02, filtros LG04 e card ativo EC03.1 continuam com sua revisão separada; não declarar esses frames concluídos por esta entrega.

## LG03 — resumo executivo temporário do motor (15/11)

- [x] Referência completa recuperada e arquivada (1484:77198), com screenshot em [evidence/qa-2026-11-15-lg03](evidence/qa-2026-11-15-lg03). O card em hover 1484:77226 também foi consultado; esta entrega não aprova sua reformulação completa.
- [x] Resumo ligado ao título do card, sem novo campo ou botão visual. Abre por ponteiro/clique, foco, Enter e Espaço; Escape, saída de foco/ponteiro e troca de contexto fecham o painel.
- [x] Composição do LG03: título, descrição real do catálogo, performance, área do gráfico, Papéis / Contratos, ciclo, próxima atualização e fechamento. Sem dados operacionais: valores indisponíveis, sem curva ilustrativa, contratos de exemplo, contagem zero ou fechamento aplicado inventados.
- [x] Painel de 430 × 560 px no desktop; posição adaptada e rolagem interna na tela pequena. Base escura do glass preserva leitura sobre os dados da tela; título, bordas, espaçamentos e blocos seguem a referência.
- [x] Local integrado: Quant Core, abertura por Enter/Espaço/clique, Escape, Tab, Cards/Lista, busca sem resultado, abrir o motor e voltar. Nenhuma gravação na API.
- [x] Isolado: descrição ausente e descrição fictícia de 672 caracteres. Quebra de texto e rolagem interna sem excesso horizontal em 1280/390 px; arquivos temporários removidos. Capturas isoladas não representam dados retornados pelo backend.
- [x] Publicado em 6b2e1b2, com correção de persistência do foco em 1bfe8e0; [deploy 43735702373 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43735702373). Homologação: Enter/Espaço/clique, Escape/Tab, troca Cards/Lista, busca vazia, abrir o motor e voltar passaram. Painel permanece aberto enquanto o título tem foco, mesmo após movimentação do ponteiro/redimensionamento.
- [x] Revisão publicada em 1280/390 px: painel desktop 430 × 560 px, largura móvel 366 px com rolagem interna e página de 375 px sem excesso horizontal. Descrição real preservada; nenhum dado operacional de exemplo. Console publicado sem erros/avisos; zero gravações na API. Evidências: published-desktop.jpg, published-mobile.jpg e validation-results.json.

**API:** OpenAPI reconsultada em 15/11: somente catálogo de motores e vínculos de contrato, sem resumo operacional, performance/série, ciclo, próxima atualização ou fechamento. EngineResponse fornece descrição, mas não os demais campos do LG03. api-review.json preserva paths e schemas publicados. O estado integrado disponível foi testado; o resumo operacional completo continua bloqueado pela API.

**Designer:** nenhum novo bloqueio para o painel isolado LG03. A revisão completa do card e de suas ações continua separada no inventário.

## LG11 — configuração do motor minimizada (15/11)

- [x] Reconfirmado e arquivado o contexto completo do LG11 (`1484:85344`), com screenshot e quatro SVGs originais em [evidence/qa-2026-11-15-lg11](evidence/qa-2026-11-15-lg11).
- [x] Configuração do Motor tem o controle do desenho para recolher/reabrir os campos existentes. `aria-expanded`/`aria-controls`, Enter e Espaço operam o mesmo botão, sem acrescentar campos ou ações.
- [x] Recolhimento preserva os campos montados e os valores locais. Navegar ao LG09 e voltar mantém a configuração recolhida; Cancelar descarta os valores de edição. Novo Motor mantém seu fluxo e não recebe esse controle.
- [x] Aviso de intensidade usa as duas regras diárias já existentes, somente com intensidade/teto/piso numéricos e sinais válidos. Parâmetro ausente/malformado não se transforma em zero nem em violação. Informação geral sobre intensidade alta não presume risco medido nem cria um limiar de negócio.
- [x] Testes locais, sem gravação: Quant Core com parâmetros ausentes não exibe alerta; edição temporária com intensidade 1/teto 0,8/piso −0,8 exibe o aviso; recolher/reabrir preserva valores; 0,1 remove o aviso e campo vazio também; Cancelar restaura leitura sem alerta. Novo Motor com nome fictício foi cancelado, sem criar motor.
- [x] Revisão em 1280/390 px sem excesso horizontal; título 16 px, engrenagem 20 px, seta/alerta/informação 16 px. Os dois avisos do frame foram conferidos com valores locais temporários, não com parâmetros retornados pela API. Capturas `local-invalid-desktop.jpg`/`local-invalid-mobile.jpg` identificam esse cenário.
- [x] Lint/build/diff e 303 testes locais aprovados (295 versionados; oito do estudo preexistente fora da entrega). Detector do componente: zero antipadrões; tipografia e raio explícitos do Figma preservados.
- [x] Publicado em `04b7b54`; [deploy 43730693255 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43730693255). Homologação: leitura com parâmetros ausentes sem alerta falso, recolher/reabrir, retorno do LG09 recolhido, edição temporária inválida/válida/ausente, tecla Espaço preservando 1/0,8/−0,8 e Cancelar restaurando valores vazios/desabilitados passaram.
- [x] Revisão publicada em 1280/390 px sem excesso horizontal; título 16 px e quatro SVGs nas dimensões originais confirmados. Console sem erros/avisos e zero gravações na API. Evidências: `published-invalid-desktop.jpg`, `published-invalid-mobile.jpg`, `published-readonly.jpg` e `validation-results.json`.

**API:** OpenAPI publicada reconsultada em 15/11 continua oferecendo somente catálogo/vínculo de motores. `EngineResponse` não contém intensidade nem limites; não há configuração operacional para consultar/salvar. LG11 foi implementado como estado de frontend, sem simular gravação ou erro de parâmetros ausentes. Evidência: `api-review.json`.

**Designer:** nenhum novo bloqueio do LG11. Os destinos abertos de gráfico/detalhes do LG09 e as demais dependências anteriores continuam separados; esta entrega não os aprova.

## CT09 — inclusão de participante no contrato existente (15/11)

- [x] Reconfirmado o contexto completo do CT09 (`1484:73324`) e preservado em [evidence/qa-2026-11-15-ct09](evidence/qa-2026-11-15-ct09), com screenshot e SVGs originais. CT05 também arquivado para preservar a distinção entre os dois fluxos; sua etapa posterior de distribuição não foi inventada.
- [x] Modal genérico substituído pelo CT09: título Adicionar Participante ao Contrato, fechamento, seção 1. Participante, único campo Cliente, Cancelar e Confirmar inclusão. Medido em 512 × 266 px no desktop, com corpo de 143 px, como na referência.
- [x] Reutilizado `CustomerSelect` e a busca autenticada existente; opções adicionais são configuráveis sem alterar o padrão dos demais consumidores. Corrigida orientação que permanecia junto do nome selecionado; preenchimento e pesquisa usam o mesmo campo, inclusive com nome longo.
- [x] Seis SVGs originais carregados nos slots: quatro em 16 × 16 px e os dois traços do fechamento em 9,33 × 9,33 px. Revisão em 1280 e 390 px, sem excesso horizontal; nome longo e cursor dentro do campo de 36 px.
- [x] Testes isolados sem API: confirmação somente com seleção, sucesso fecha com ID correto, falha mostra erro e preserva seleção, nova tentativa habilitada, busca vazia, falha da busca e bloqueio de campo/fechamento/cancelamento durante salvamento pendente. Arquivos temporários do teste removidos.
- [x] Local integrado: Legacy Prime, busca real, seleção de Éric já vinculado barrada antes de gravação, cancelamento e reabertura sem seleção/erro antigos. Reteste do seletor final confirmou preenchimento sem orientação duplicada e bloqueio da duplicidade.
- [x] Lint, build, diff da entrega e 300 testes locais aprovados (292 versionados; oito do estudo preexistente preservados fora da entrega). Detector do novo componente: zero antipadrões; definições de cores/tamanhos do Figma prevalecem sobre os avisos do DESIGN.md antigo.
- [x] Publicado em `f7b9f57`; [deploy 43728980534 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43728980534). Homologação: busca sem resultado mantém confirmação desabilitada; busca Éric resolve a conta real; duplicidade bloqueada; Cancelar/Fechar e reabertura sem seleção/erro antigos passaram.
- [x] Homologação em 1280/390 px: modal desktop 512 × 266 px, único campo Cliente, seis assets carregados nas dimensões originais, sem excesso horizontal e console sem erros/avisos. Após fechar, Cards e Lista preservam Homologação Pessoa Física e Éric, duas linhas/dois cards. Evidências: `published-desktop.jpg`, `published-mobile.jpg`, `validation-results.json`.

**API:** especificação publicada consultada em 15/11 aceita `allocatedAmount: null` em `POST /admin/contracts/{contractId}/participants`; preservado esse payload existente, sem acrescentar valor ou distribuição ao CT09. Não identificado novo bloqueio de API neste cenário. A nova gravação com sucesso/falha foi exercitada com callback isolado, não com alteração de vínculos dos contratos compartilhados; não declarar escrita integrada aprovada nem classificar teste não executado como bug do backend.

**Designer:** distribuição após CT05 continua sendo a dependência já registrada. Este ajuste se aplica somente ao CT09 do contrato existente; não aprova nem substitui a seleção/distribuição da criação.

## LG09 — tabela completa recuperada (14/11, complemento)

- [x] Nova tentativa liberada: recuperados os 19 contextos restantes, todos completos. Os 69 blocos consultados estão preservados em `figma-recovered-context.json`, sem respostas de erro pendentes. A limitação de acesso da primeira rodada foi superada.
- [x] Tabela completa do estado desenhado: oito grupos e 58 indicadores na ordem do LG09; indicadores com rótulos repetidos têm identidades distintas. Cabeçalho por período, ação de detalhamento, bordas, glass, cores, badges e ênfases conforme os contextos recuperados.
- [x] Extraída a primitiva `GroupedTemporalTable`; recebe células de apresentação, sem pressupor um contrato HTTP inexistente, fazer cálculos financeiros ou inferir resultados pela cor.
- [x] Teste isolado com os 12 períodos exemplificados no Figma: 13 colunas, oito grupos, 58 indicadores, zero preservado, badges e valores positivos/negativos. A ação de detalhe emitiu o identificador correto do período. **Este teste valida a emissão do evento, não uma consulta integrada de detalhes.**
- [x] Sem períodos: uma coluna sem data inventada e 58 valores indisponíveis. Texto fictício de 515 caracteres quebrou dentro da célula de 160 px; rolagem horizontal por teclado manteve a primeira coluna visível. Revisões em 2304/1280 px e 390 px sem excesso horizontal da página. Capturas isoladas identificadas em `table-isolated-desktop.png` e `table-isolated-mobile.png`.
- [x] Fluxo local real: Quant Core → histórico com os oito grupos/58 valores indisponíveis → Gráfico sem série → retorno à lógica com foco restaurado. Nenhum dado dos exemplos foi incorporado à aplicação nem gravado na API; arquivos temporários do teste removidos.
- [x] Lint, build, 300 testes locais (292 versionados, oito de estudo preexistentes não incluídos) e revisão de diff aprovados.
- [x] Complemento publicado em `bdd76b1`; [deploy 43608770289 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43608770289). Quant Core → LG09: oito grupos, 58 indicadores indisponíveis, nenhuma data de exemplo. Tabela/Gráfico, retorno com foco restaurado e opções Tabela/7D preservadas passaram novamente em homologação.
- [x] Revisão publicada em 1280 px e 390 px, sem excesso horizontal da página; no celular, conteúdo da tabela de 360 px rolável dentro de 342 px. Os quatro SVGs continuam em 16 × 16 px e o console não registrou erros/avisos. Evidências: `table-published-desktop.png`, `table-published-mobile.png`, `table-validation-results.json`.

**API:** continuam faltando histórico operacional/agregações, dados por atualização e exportações. Os controles correspondentes permanecem desabilitados; auditoria CRUD não substitui a série do motor. A especificação revisada está em `api-review.json`.

**Desenho:** o frame LG09 recuperado apresenta a tabela e os botões Gráfico/Ver atualizações detalhadas, sem desenhar os respectivos estados abertos. A consulta somente leitura confirmou `reactions: []` nesses dois botões e no frame (`prototype-links.json`), sem destino vinculado para recuperar automaticamente. A tabela foi concluída; gráfico com dados e composição aberta dos detalhes não são declarados visualmente homologados por este teste. Não foram criadas telas adicionais para esses destinos.

## LG09 — primeira publicação, antes da recuperação integral (14/11)

- [x] Recuperados o screenshot integral do frame `1484:83540`, o contexto completo do cabeçalho e 49 outros blocos da tabela. Referência durável em [evidence/qa-2026-11-14-lg09](evidence/qa-2026-11-14-lg09).
- [x] Histórico abre como subpágina, substituindo a ficha visível, com título, legenda, retorno, períodos, granularidades, visualizações e exportações do cabeçalho obtido. Nenhum campo ou ação adicional.
- [x] Retorno preserva o motor, o modo de edição e o componente de performance montado. Teste local alterando para Tabela/7D, abrindo o histórico e voltando preservou ambas as opções; foco retorna ao botão que abriu o histórico.
- [x] Estados reais sem fonte operacional: Tabela e Gráfico mostram indisponibilidade; períodos, granularidades e CSV/PDF ficam desabilitados. Não foi considerado histórico vazio confirmado, nem foram geradas séries de exemplo ou usados eventos de auditoria CRUD como atualizações do índice.
- [x] Revisão visual local em 1280 px e 390 px, sem excesso horizontal; quatro SVGs do cabeçalho carregados em seus slots, todos em 16 × 16 px. Corrigida a herança global que alterava a fonte do título; conferir também na publicação.
- [x] Publicado em `40fb41d`; [deploy 43606382875 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43606382875). Quant Core abriu pela listagem real; Tabela/Gráfico, retorno com Tabela/7D preservados, foco no botão de origem e retorno ao modo Editar passaram no Admin publicado. Nenhuma alteração de motor foi gravada.
- [x] Revisão publicada em 1280 px e 390 px, sem excesso horizontal. Título branco em 18 px; quatro SVGs carregados em 16 × 16 px; 13 controles dependentes de dados desabilitados; console sem erros/avisos no reteste. Evidências: `published-desktop.png`, `published-mobile.png` e `validation-results.json` na pasta desta rodada.
- [ ] Concluir tabela completa, detalhes por atualização e validação com série real. **LG09 não está entregue integralmente.**

**API — bloqueio confirmado na especificação publicada em 14/11:** existem apenas `/admin/contracts/catalog/engines`, `/admin/contracts/catalog/engines/{engineId}` e `/admin/contracts/{contractId}/engines`. `EngineResponse` traz identificação/descrição/selecionabilidade; não fornece histórico operacional, agregação por período/granularidade, parâmetros/travas/impacto por atualização ou exportações CSV/PDF. Evidência: [api-review.json](evidence/qa-2026-11-14-lg09/api-review.json). Não foi inventado endpoint para testar 404.

**Referência — bloqueio de consulta, separado da API/designer:** o Figma retornou o frame completo como metadados esparsos. A leitura dos filhos recuperou 50 contextos completos, mas 19 consultas foram recusadas pelo limite do plano, incluindo o cabeçalho das datas e blocos finais. A tabela populada não foi implementada a partir dos metadados incompletos. IDs e respostas preservados em `figma-recovered-context.json`; não é falta de desenho do designer. O gráfico populado e os detalhes também precisam de referência suficiente antes de implementação.

## Verificado localmente nesta rodada

- [x] Navegador reconectado a localhost:8080; sessão administrativa existente preservada.
- [x] Lógicas: catálogo real, abertura da criação, opções reais de moeda, validação de nome, cálculo local de índice final (100 + 5% = 105), cancelar sem criar registro.
- [x] Crédito: consulta vazia real, seleção do tipo, consulta real de clientes, seleção de Éric, retorno para tipo e bloqueio de criação sem simular operação aceita.
- [x] Parceiros: campos obrigatórios, seleção de produto, avanço para regras e fechamento sem gravar.
- [x] Comunicados: filtro Arquivado, abertura do registro e proteção contra edição de arquivado (readonly/Salvar desabilitado).
- [x] Comunicados: consulta real de publicados/arquivados; seletor de tipos; editor de Comunicado Oficial e prévia local com texto fictício, sem publicação ou notificações.
- [x] CT01/CT02: cards horizontais, busca Legacy, troca para lista, abertura do contrato e volta preservando a busca.
- [x] Vigência: Cancelar descarta o período escolhido.
- [x] Modelos: paginação completa, falha parcial, resposta obsoleta, busca com acentos, datas localizadas, preservação de audiência/categoria e validações numéricas/data.

## CT08 e CT10 — revisão adicional

- [x] CT08: Lista agora é tabela com as dez colunas do desenho; Cards mantém a composição existente.
- [x] Legacy Prime: Éric aparece como PF e participação 40%, Homologação Pessoa Física como PF e 60%, sem alterar vínculos.
- [x] Detalhes de Éric abrem o CT10; nome/data/participação/aportes vêm do contrato e e-mail mascarado vem da consulta cadastral real.
- [x] Fechar o modal mantém a lista; voltar para Cards mantém ambos os participantes.
- [x] CT08/CT10 publicados em `b6c7b84`; [deploy 43450966788 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43450966788). Lista de Éric, abertura do CT10, e-mail mascarado e fechamento mantendo a lista retestados no Admin publicado.
- [x] Lint, build e 274 testes locais passaram novamente após CT08/CT10.
- [x] Crédito publicado carrega a consulta vazia real; Lógicas publicado carrega Quant Core, abre Novo Motor e retorna pelo Cancelar.
- Lacunas do DTO de participante: status do vínculo, índice na entrada, participação inicial, posição, total retirado e últimos movimentos não são retornados. Não converter o status do cliente em status do vínculo.
- Históricos por vínculo e destino dos dividendos no CT10 permanecem sem integração. A revisão dos endpoints de movimentos/distribuições continua sendo tarefa do front antes de atribuir essa lacuna ao backend.

## Contratos — contraste e estados expandidos (rodada atual)

- [x] Contraste: tabelas de aportes e alterações agora usam tema escuro; cabeçalhos e células medidos no navegador com `rgb(255, 255, 255)`. Textos longos do histórico quebram linha.
- [x] Campos dos novos modais: corrigida a herança que deixava os valores azuis; leitura branca confirmada no formulário de dívida.
- [x] CT06: formulário do Figma com tipo, bolsa, nome, ticker e moeda. B3 preenche BRL automaticamente; moeda inexistente é barrada localmente.
- [x] CT06: reutilização de PETR4 sem duplicar catálogo e criação real do ativo fictício QACT3, sem finalizar contrato.
- [x] CT13/CT14: tabela no lugar da lista textual; edição de contrato existente permite adicionar/remover vínculo de ativo. PETR4 foi adicionado e removido pela interface; universo restaurado a zero.
- [x] CT15/CT16/CT17/CT18/CT19: tabela e formulários conforme os campos desenhados; dados disponíveis preenchidos pela API. Criação visual, campos obrigatórios, abertura de detalhes, histórico real, edição preenchida e descarte passaram.
- [x] CT19: Salvar desabilitado sem mudança; alteração local do credor habilita; fechar/reabrir restaura o credor do servidor.
- [x] CT20: tabela com nome, tipo real, envio, formato e ações do desenho. Vínculo, download de PNG fictício (68 bytes), visualização em nova aba e remoção do vínculo passaram. Arquivo original preservado.
- [x] CT11: motor principal real Quant Core, conexão pendente e índices indisponíveis preservados; Ver motor completo abre Lógicas e Voltar retorna ao contrato.
- [x] CT21/CT22/CT23: troca tabela/gráfico, períodos, histórico expandido, intervalo 01–13/11, troca para 90 dias e fechamento testados localmente. Intervalo personalizado e período predefinido se desmarcam mutuamente. Sem série temporal real, indicadores não recebem valores de exemplo e exportação permanece desabilitada.
- [x] Leitura de movimentos por vínculo testada no CT10 do Éric, com retorno vazio real e total retirado zero confirmado, usando os filtros reais cliente/contrato; aportes não incluem resgates. Somatórios recusam mistura de moedas e preservam zero confirmado.
- [x] Paginação: leituras completas interrompem ao sair/trocar de registro e rejeitam envelopes de erro/paginação inválida.
- [x] Rotas legadas de lógica e dividendos direcionam a Lógicas; não abrem as telas antigas com dados fictícios.
- [x] Revisão local desktop e 390 px: tabelas contidas com rolagem própria, modal completo sem excesso horizontal, cabeçalhos/células e intervalo de datas legíveis.
- [x] Contratos publicados em c32f5a5; deploy 43470716702 aprovado. Consulta de Legacy Prime, texto branco nas tabelas, troca para gráfico, ativos/documentos vazios, abertura e cancelamento de Adicionar Documento e CT06 no modo Editar retestados no Admin publicado, sem gravar alterações.
- Evidência: captura admin-contratos-contraste-publicado.jpg na pasta de visualizações desta rodada.

### API — lacunas verificadas nesta rodada

- Exportação de ativos: `format=xlsx` e `format=pdf` retornaram HTTP 400, `contract_asset.export_format_invalid`, informando suporte apenas a CSV. Figma pede Excel e PDF.
- Alterar os dados de um vínculo de ativo: não há PATCH do vínculo; PATCH do catálogo é global e não será usado como substituto. Inclusão e remoção do vínculo já funcionam.
- Composição estratégica Intradiário/Núcleo/Tática: não há campos/rotas para persistir os três percentuais. Não preencher com exemplos nem descartar valores silenciosamente no salvamento.
- Dívida: faltam alteração do cliente responsável, início das parcelas, parcela atual/total, valor da parcela, dia fixo, periodicidade, amortização, índice de correção, taxas mensal/anual distintas, modo automático/manual e dados estruturados do boleto. A edição completa do desenho não pode ser salva com o DTO atual.
- `interestRatePercent` não informa a periodicidade no Swagger. Não foi apresentado como taxa mensal por suposição.
- Remoção de dívida: não há DELETE/desvinculação; não usar mudança para Canceled como substituto da remoção do desenho.
- Documento do contrato: tipos específicos do desenho ainda precisam constar no catálogo. A consulta atual retornou 31 tipos e, entre contratos, apenas CONTRATO_ADESAO_CONSORCIO. O teste mostrou o tipo real Declaração IRPF; não foi renomeado para Contrato digitalizado.
- CT10: consulta real de transações existe e foi integrada ao histórico de aportes. Ainda falta identificar distribuições/dividendos e seus destinos; o resgate não será apresentado como dividendo.
- Performance e operações intradiárias: Swagger atualizado consultado; não há consulta da série temporal/OHLC nem operações operacionais/distribuições dos motores.

### Designer / definição de negócio

- CT06: o frame fornecido mostra Ativo de bolsa. Falta o estado de Criptoativo e a definição de como os dados de rede/token entram nos campos existentes; não foi acrescentado campo Rede por conta própria.
- CT12: o modal está desenhado, mas não foi localizado o gatilho de abertura no CT07/CT11. Definir onde a ação aparece, sem inventar botão.
- CT20: confirmar o modal de inclusão; o desenho enviado contém a tabela e Adicionar Documento. O fluxo legado de vincular documento do cliente foi reutilizado, sem acrescentar campos novos.
- Dívidas: o servidor usa Active/Overdue/Renegotiated/Settled/Canceled; definir a correspondência com Em dia e o modo automático do desenho. Não converter status por aproximação.

### Dados de teste desta rodada (não são bloqueios da API)

- Dívida `DBT-26F371A5`, ID `382914ef-79ef-44ff-b2d9-dcc3b6ee3b70`: registro explicitamente fictício, saldo zero, encerrado com status Canceled após os testes. Não houve operação de carteira.
- Ativo `QACT3`, ID `7e901686-a9d5-4910-bc08-b0bae4b2d293`: nome QA CT06 FICTÍCIO — não negociar. Permanece como dado de teste no catálogo; nenhum vínculo ficou no rascunho.
- Legacy Prime e rascunho QA CT04/CT07: confirmados pela API com zero ativos e zero documentos após a restauração dos testes.
- Arquivo `qa1112-ficticio-sem-dados-pessoais.png`: original Available preservado; somente o vínculo temporário foi removido.

## Lógicas — estados de performance e simulação

- [x] Composição do LG05 com oito indicadores, visualizações Gráfico/Tabela, períodos, granularidade e abas Motor/Papéis Vinculados/Comparar, usando o contexto completo do Figma obtido nesta rodada.
- [x] Composição da simulação de edição com Tabela Atual e Tabela Simulada e os 22 indicadores do desenho; alternância Abaixo/Ao Lado reutiliza a mesma tabela neutra.
- [x] Índices, probabilidades, séries e resultados não recebidos continuam indisponíveis; a tela não produz uma simulação fictícia nem apresenta o motor como ativo pelo isSelectable.
- [x] Testados localmente: abrir Quant Core, Área, Comparar, Tabela, iniciar edição e alternar para Ao Lado. Ambas as tabelas mantêm os mesmos 22 indicadores.
- [x] Responsividade local confirmada em 390 px: ambas as tabelas com 22 indicadores, empilhadas sem excesso horizontal; ícones medidos nas dimensões nativas (16 px e 16,7 px).
- [x] Lógicas publicadas em 1b3ccf6; deploy 43473340021 aprovado. Tabela de 22 indicadores, início da edição, Ao Lado (empilhado em 390 px) e Cancelar retestados no Admin publicado.
- [x] Comparar em modo Tabela mantém estado indisponível próprio; não reaproveita indevidamente os indicadores do motor. Verificado localmente e no Admin publicado após o deploy complementar 5f47719 (execução 43474098962, concluída com sucesso).
- LG09 ainda não está concluído; a composição completa do histórico e sua revisão não foram marcadas como entregues.

## Impedimento da revisão visual restante

- O conector do Figma retornou limite de chamadas da conta/plano durante a obtenção dos estados restantes. Contextos completos já obtidos foram aproveitados; respostas esparsas não foram usadas como especificação de implementação.
- Esse limite não é pendência do backend e não significa aprovação das telas que continuam listadas como trabalho de frontend.
- Continuam necessários os contextos completos dos estados restantes de Lógicas, Crédito/Comunicados e Área do Cliente para concluir a comparação visual de todo o inventário.

## Contextos já obtidos — complemento de 13/11

- [x] CR10: detalhes de parceiro no modal do desenho, dados/contatos, produtos e comissão real (inclusive zero), oito abas, Fechar/Editar e retorno à primeira aba ao reabrir. Teste isolado com props fictícias, desktop e 390 px; não há parceiros fictícios na aplicação publicada.
- [x] CO06: áreas de PDF, áudio e anexos com ícones originais, nomes reais dos arquivos, limites desenhados (50/100 MB), seleção múltipla de anexos e erros independentes. PDF inválido não apaga a seleção válida anterior.
- [x] Prévia de PDF renderizada no próprio front: o visualizador nativo ficava vazio no IAB e no Edge. PDF.js local, worker/fontes/CMaps/WASM servidos pelo projeto, sem CDN; três páginas com orientação mista e troca de arquivo testadas. Sem novos botões/campos.
- [x] CO08: prévia formal com autor, versão/código, data real e fechamento do desenho. Sem autor/data publicados, informa ausência; conteúdo HTML digitado permanece texto escapado.
- [x] Arquivado, carregamento, falha e troca de registro: edição bloqueada até carregar o registro correto; arquivado permanece somente leitura. Troca entre editores não reaproveita dados do registro anterior.
- [x] LG06: Editar no menu da linha agora abre edição; Cancelar descarta índice local e volta ao registro real somente leitura.
- [x] CT11.1–CT11.3: modos combinado/principal e aleatório/fixo preparados como apresentação e testados isoladamente. API sem configuração não seleciona um modo por suposição. Não foi criado campo de percentual que não aparece no desenho.
- [x] Testes locais de arquivo inválido/válido, áudio WAV, anexos múltiplos, prévia/fechamento, validação obrigatória e proteção de arquivado. Nenhum comunicado publicado nem notificação enviada.
- [x] Complemento publicado em 1c5cb04 e correção de MIME do worker em 4002e2a; [deploy final aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43491875929).
- [x] Homologação: prévia CO08, arquivado readonly, edição pelo menu LG06 e Cancelar; PDF real de uma/três páginas, arquivo inválido preservando anterior, nova seleção, WAV (0,5 s / readyState 4), anexos múltiplos, fechar/reabrir prévia, 390 px sem overflow e validação de título.
- [x] Homologação: tentativa de Salvar relatório com dados preenchidos informa serviço indisponível, sem sucesso fictício. Descartar retorna aos mesmos dois registros. Não houve publicação nem notificação.
- [x] Publicação detectou worker .mjs servido como application/octet-stream; corrigido para .js versionado, confirmado application/javascript e PDF renderizado no IAB publicado.
- [x] Checks finais: lint, build, diff dos arquivos da entrega e 290 testes locais aprovados; CI testa somente os 282 versionados, pois os 8 do estudo futuro foram preservados fora da entrega.
- Evidências publicadas: admin-co08-publicado.jpg, admin-pdf-publicado.jpg e admin-pdf-mobile-publicado.jpg em C:/Users/jlbnu/.codex/visualizations/2026/11/13/01a1d51a-ae33-79d1-87aa-854dbd4884dc/.
- CR10/CT11 configurado: testes de apresentação isolados. Sem DTOs operacionais, não foram considerados homologação integrada.

**Backend:** persistência de parceiros e seus detalhes; grupos editoriais, redatores, PDF/áudio/anexos/versão e metadados; configuração operacional dos motores. Uploads/prévias são locais e não simulam persistência.
**Designer/contexto:** mídia/H2/H3 abertos, LG09 completo, distribuição CT05, importação e gatilho CT12 continuam sem desenho completo disponível. Não classificar como bug da API. Nenhuma nova consulta ao Figma foi necessária neste complemento.
**Limite da entrega:** demais frames assinalados como Revalidar continuam pendentes; não declarar o inventário inteiro homologado.

## CR06 e LG08 — complemento de 14/11

- [x] CR06: cabeçalho com código, status real, tipo, cliente, valor, garantia e datas; sete etapas sem selecionar uma etapa CRM a partir do status informativo. Corrigida leitura do cliente para client.name (o DTO não possui displayName).
- [x] CR06: seções do desenho, documentos enviados, expansão de Documentos Futuros Previstos, comparativo com colunas aprovadas e histórico em linha do tempo (data/hora, autor, motivo e campos alterados). Sem linhas de propostas fictícias.
- [x] CR06: detalhe, documentos e histórico preservam erro/carregamento independentes. Testes isolados: valor/prazo zero, vazio, loading, falha documental com retry emitido, expansão, fechar e 390 px sem overflow externo. Ícones originais medidos em 16 px e seta em 12 px.
- [x] LG08: cabeçalho/fechamento, confirmação, cinco regras e hierarquia no desenho salvo. Configuração incompleta não recebe ícone de sucesso; só regras satisfeitas recebem check. Testes isolados de configuração válida/incompleta e mobile; ícones originais de 16/20/24 px.
- [x] Validações numéricas: campos ausentes, sinal incorreto, igualdade entre limites e probabilidades fora de 100% não recebem aprovação. Testes unitários específicos.
- [x] Publicado em e338e99; [deploy 43597305433 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43597305433). Lint/build e 292 testes locais passaram; 284 versionados no CI (8 testes futuros preexistentes preservados fora da entrega).
- [x] Homologação: Crédito retorna vazio real em Lista/Cards e não inventa operações no Kanban; seleção de tipo abre escolha de cliente e Fechar retorna. Sem operação cadastrada, CR06 preenchido continua validado somente de forma isolada.
- [x] Homologação: Novo Motor → Confirmar e Criar sem nome abre LG08 com erro, sem ícone de sucesso e com apenas a regra 50+50 atendida. Preencher intensidade 1, tetos 2/5 e pisos -2/-5 faz os cinco checks passarem, mas não aprova a configuração incompleta. Fechar/Cancelar retorna a Quant Core, total 1, sem escrita.
- Evidência publicada: C:/Users/jlbnu/.codex/visualizations/2026/11/13/01a1d51a-ae33-79d1-87aa-854dbd4884dc/admin-lg08-publicado.jpg.
- Detector executado nos dois componentes: zero antipadrões; avisos consultivos de paleta/raio/tipografia do DESIGN.md antigo mantêm a referência explícita do Figma.

**API (CR06):** faltam etapa CRM, renda mensal da operação, requisitos preenchidos/faltantes e documentais por etapa, responsável/origem, parceiros, pré-propostas/propostas e sua comparação/escolha. Os endpoints de empréstimos atuais são informativos; não usar Active como Contratada. As ações desse funil permanecem desabilitadas. A abertura/download de arquivo exige concluir a revisão da rota documental geral antes de atribuir ausência à API.
**API (LG08):** a aprovação local das regras não persiste nem executa motor. Configuração operacional ainda não tem contrato HTTP; o bloqueio de salvamento permanece explícito.
**Designer:** nenhum novo questionamento nestes dois frames; utilizados somente os contextos completos já obtidos. LG09 completo, editor de mídia, CT05/importação/gatilho CT12 permanecem nas dependências anteriores.
**Limite de teste:** CR06 com conteúdo foi validado isoladamente com props fictícias, sem criar empréstimo. Não afirmar fluxo integrado de propostas aprovado.

## Comunicação CO07 / EC01 / EC02 — complemento de 14/11

- [x] CO07: modal de 512 px, cabeçalho, foto 80 px e inicial 24 px, botão Enviar Foto com SVG original, campos/nota/rodapé do desenho salvo. Criar Redator só habilita com nome, função e atribuição preenchidos; nenhuma ação adicional.
- [x] Foto válida decodificada antes de mostrar; imagem inválida preserva a anterior e mostra erro. Cancelar/Fechar descarta dados/foto, reabrir inicia vazio, e término assíncrono após fechamento não atualiza o componente.
- [x] EC01: Conteúdos/Redatores com aba selecionada azul e sublinhado; navegação por clique e teclado. Badges Publicado/Rascunho/Em Revisão/Arquivado conforme cores, bordas e tipografia do contexto obtido. Valor desconhecido não vira outro status por aproximação.
- [x] EC01: ação principal com ícone original de 16 px, espaço e fundo glass do desenho. Status aplicado na lista e no cabeçalho do editor, preservando o valor real.
- [x] EC02: coluna Data/Hora do histórico agora inclui hora/minuto; consulta de arquivado mantém os registros reais e a edição bloqueada. Agendamento continua sem seletor inventado.
- [x] Testes locais: obrigatórios, validação e preservação da foto, tentativa de gravação informando serviço indisponível, descarte/reabertura, duas abas, quatro badges + desconhecido/nulo, histórico real e mobile 390 px sem overflow externo. Ícones 16 px conferidos. Lint/build e 292 testes locais passaram (284 versionados, 8 de estudo preexistente fora desta entrega).
- [x] Publicado em a13770a e ae7cd27; [deploy final 43599800369 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43599800369).
- [x] Homologação: CO07 vazio/obrigatórios, foto PNG fictícia, imagem inválida preservando foto anterior, campos preenchidos e tentativa de gravação com indisponibilidade explícita; Cancelar/reabrir restaura vazio e botão desabilitado.
- [x] Homologação: abas Conteúdos/Redatores, Publicado e Arquivado reais; cabeçalho de arquivado preserva somente leitura. Histórico exibe 12/11/2026 14:49 em vez de só a data. Lista mantém dois registros e nenhum disparo foi feito.
- [x] Homologação final: rótulos e abas medidos com peso 600; foto 80 px e inicial 24 px; ícones originais de 16 px. Verificação local em 390 px sem excesso horizontal. Detector: zero antipadrões; avisos consultivos relativos ao DESIGN.md antigo não substituem o Figma.
- Evidência: C:/Users/jlbnu/.codex/visualizations/2026/11/13/01a1d51a-ae33-79d1-87aa-854dbd4884dc/admin-co07-publicado.jpg.

**Backend:** continuam faltando API de redatores (consulta/gravação/foto/perfis editoriais/contagem), grupos editoriais e demais metadados já relacionados. O modal não simula sucesso de gravação nem cadastra redator fake.
**Designer:** escolha de data/hora de Programar e estado aberto do editor de mídia/H2/H3 continuam sem contexto completo. Não foram adicionados campos.
**Limite:** Rascunho/Em Revisão e status desconhecido foram validados por props isoladas, sem publicar comunicados ou gerar notificações.

## Comunicação — histórico completo e falhas independentes (14/11)

- [x] Corrigido corte de frontend: Histórico de Alterações exibia só cinco linhas com paginação oculta. Agora apresenta todas as alterações carregadas, nas mesmas quatro colunas do EC02.
- [x] Consulta percorre todas as páginas da auditoria com ResourceType/ResourceId fixos. Não faz consulta global se o ID do registro for inválido.
- [x] Erro na segunda página não expõe histórico parcial; Tentar novamente reinicia na primeira página. Resposta de consulta substituída/registro fechado é descartada.
- [x] Falha no conteúdo não esconde histórico que carregou; falha no histórico não esconde o conteúdo. Reconsulta com falha mantém Salvar/Publicar bloqueados, sem reutilizar uma fonte antiga.
- [x] Testes isolados de navegador: 107 linhas em duas páginas, última alteração acessível, falha de conteúdo com 107 linhas preservadas, falha da página 2 com zero linhas parciais, retry 1/2/1/2 e vazio real.
- [x] Local integrado: arquivado COM-BB0889A7 retorna seis alterações e agora as seis aparecem, inclusive a criação que ficava cortada.
- [x] Lint, build, diff da entrega e 297 testes locais passaram (289 versionados; 8 do estudo futuro preservados fora da entrega).
- [x] Publicado em c7b3542 e bcd78ba; [deploy final 43602825718 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43602825718).
- [x] Homologação: seis alterações do arquivado COM-BB0889A7 exibidas, incluindo Criação; Salvar permanece desabilitado. Textos longos quebram na quarta coluna: largura e scroll da tabela ambos 894 px no desktop, sem excesso horizontal da página.
- [x] Janela estreita local: rolagem contida na tabela (620 px dentro da seção), sem alterar as quatro colunas. Testes de 107 registros/falhas/retentativa foram isolados, sem dados fictícios no bundle e sem escrita na API.
- Evidência: C:/Users/jlbnu/.codex/visualizations/2026/11/13/01a1d51a-ae33-79d1-87aa-854dbd4884dc/admin-publication-history-complete.jpg.

**Backend/designer:** nenhum novo bloqueio identificado neste cenário. Paginação, corte da tabela e isolamento eram correções do frontend. Persistem as dependências editoriais relacionadas acima.
**Referências:** CO02/cards estava pendente de recuperação do contexto. A referência foi recuperada no complemento CO02 abaixo; essa limitação anterior foi resolvida.

## CO02 — cards de redatores, referência recuperada (14/11)

- [x] Contexto completo e screenshot recuperados do Figma, nó 1484:96418. Arquivados em [referência CO02](evidence/qa-2026-11-14-co02/source.json), [desenho](evidence/qa-2026-11-14-co02/figma-reference.png) e [contexto](evidence/qa-2026-11-14-co02/figma-context.txt), para não depender do cache da conversa.
- [x] Card com avatar 64 px/initial 20 px, nome 18 px, função/atribuição, menu original, divisor, Publicações/Status e três textos de perfil. Base medida em 565,3 × 274,4 px, como no frame. SVG original do menu medido em 16 px, gatilho 32 px.
- [x] Retirados acordeões extras dos textos e busca/filtros de conteúdo da aba Redatores, ausentes no CO02. Nenhum novo campo ou ação. Foto fornecida por dados continua dinâmica; ausência/falha usa inicial.
- [x] Estados isolados: zero preservado, nulo/ausente indisponível, status desconhecido sem converter para Ativo, foto válida e com falha, textos longos/com palavra sem espaços, HTML escapado, vazio e consulta indisponível sem cards antigos.
- [x] Menu mantém somente Editar existente; emite o redator correto e fecha por Escape. Corrigido o controlador que abria Criar Novo Redator vazio ao pedir edição: agora informa indisponibilidade, sem simular edição.
- [x] Responsividade: 2048 px com três colunas, 1280 px com duas e 390 px com uma; sem overflow externo. Menu compartilhado de Comunicados continua abrindo Abrir/Editar.
- [x] Local integrado: aba Redatores sem busca/filtros de conteúdo e sem dados fictícios; Novo Redator abre o CO07 e fecha normalmente.
- [x] Lint/build/diff da entrega e 297 testes locais aprovados (289 versionados e 8 do estudo preexistente fora desta entrega). Detector do card: zero antipadrões; avisos consultivos do DESIGN.md antigo preservam as definições explícitas do Figma.
- [x] Publicado em 6143e32; [deploy 43604671622 aprovado](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43604671622).
- [x] Homologação: Redatores sem toolbar de conteúdo, zero cards fictícios e Consulta indisponível preservada; Novo Redator abre/fecha CO07. Conteúdos mantém busca/filtros próprios; menu compartilhado abre Abrir/Editar e o arquivado mantém seis alterações reais.
- [x] Referência e resultados arquivados em docs/evidence/qa-2026-11-14-co02. A referência deixou de ser dependência; leitura/gravação integrada de redatores continua bloqueada pela API.

**Backend:** Swagger público consultado novamente em 14/11 (/openapi/v1.json): sem rotas de autores/redatores. Faltam consulta/identificação, foto, função/atribuição, contagem, status, textos de perfil e gravação/edição. O componente usa props e não assume um DTO HTTP novo. A aba publicada permanece com Consulta indisponível até haver integração; não há pessoas de exemplo no bundle.
**Designer:** o CO02 não detalha o menu aberto. Preservado apenas Editar já existente; nenhum Arquivar/Excluir/Ativar foi criado. A edição integrada continua dependente da API e do fluxo de edição aprovado, sem reutilizar o cadastro vazio.
**Evidência isolada:** admin-co02-cards-isolado.jpg e admin-co02-cards-mobile-isolado.jpg na pasta de visualizações desta rodada. Esses testes não representam leitura integrada de redatores nem dados publicados.

## Ainda é trabalho de frontend

Fila vigente após a auditoria de 16/11; substitui a lista genérica anterior. A ordem abaixo não reabre contratos já entregues.

- [x] **T01/T02 — Admin Transações:** adapters, confirmação e telas conectados; testes e limites por operação na entrega conjunta acima. Integração bancária/multiorigem segue bloqueada; não marcar o ciclo inteiro homologado.
- [x] **P01 — Saque do portal:** pais/adapters conectados; bloqueios reais de moeda bancária e senha descritos acima. Sucesso integrado ainda pendente.
- [x] **P06 — Crédito/alavancagem do portal:** leituras reais e regra de nível, sem dados/uploads/pagamentos fictícios; limites de dados/funil e de comparação integral documentados acima.
- [x] **P05 — Oferta de contrato do portal:** fluxo em cinco etapas conectado na entrega 139–141. Persistência depende da API do item 141; comparação integral de variantes permanece separada.
- [x] **L02 — Motor ativo em hover:** linha ativa composta e testada de forma controlada; pausa desabilitada até contrato operacional. Não inferir estado a partir de isSelectable.
- [ ] **85 frames na fila de validação:** grupos C03/C06, L01/L04, T03, R01/R02, M01/M03 e P04/P12/P14. Comparar composição/estados, teclado, responsividade, ida/volta e falhas; ajustar somente diferenças confirmadas. Não são 85 bugs já diagnosticados.
- [ ] **Regressão:** preservar cenários históricos dos itens Já correto e campos suportados dos bloqueados. Nenhum reteste atual de navegador foi executado nesta auditoria.

Contagens referem-se a frames/estados; os 73 frames de implementação confirmada pendente se concentram nos fluxos acima e não representam 73 defeitos independentes. Dependências sobrepostas constam no JSON/matriz da auditoria.

## Dependências reais de API

Referência: OpenAPI de homologação consultado nesta rodada, sem substituir o snapshot versionado do usuário.

- Lógicas: o catálogo retorna ID, código, nome, descrição e disponibilidade de seleção. Não oferece configuração operacional de ciclo, frequência, probabilidades, intensidade, limites, fechamento, simulação, performance ou histórico operacional. `isSelectable` não é status operacional. Nenhum salvamento parcial foi apresentado como configuração completa.
- Crédito: `/admin/loans` representa empréstimos informativos. Faltam os contratos HTTP do funil, parceiros, produtos/regras, propostas, comissões e responsáveis do CRM. A criação existente exige valor principal; CR04/CR05 só coletam tipo e cliente, portanto o front não inventa valor nem equivalência de tipo.
- Comunicados: os endpoints atuais permitem texto, categoria HTTP e público-alvo. Faltam grupos editoriais (Insight/Comunicado Oficial/Relatório), redatores, temas, capa, anexos/PDF/áudio, versão, referências e disparos. Não converter categorias HTTP em grupos editoriais por suposição. A edição de texto de registro existente preserva audiência e categoria originais.
- Capital atual e operações intradiárias dos contratos: manter indisponível enquanto esses dados não forem retornados; capital inicial não substitui capital atual.

## Definições do designer

- Distribuição após CT05: definição e links recebidos no retorno 136/137, acima; não é mais desenho ausente. Recuperar os contextos para implementar e confirmar o contrato de aportes. Importação continua separada.
- Modelo de importação de contratos: definir o modelo aprovado.
- CR08/CR09: diferenciar produtos oferecidos e produtos habilitados; o desenho seleciona oferecidos e menciona habilitados, sem controle para essa segunda seleção.
- Agendamento de publicação: o botão Programar existe, mas a composição da escolha da data/hora não foi fornecida. Não acrescentar um campo por suposição.
- Inserção dos blocos de mídia: detalhar o estado aberto do editor antes de inventar controles.

## Publicação

- [x] Commit e push da primeira composição: `515c8b6`.
- [x] Deploy `515c8b6` concluído: [execução 43449296804](https://github.com/Statregy-Analytics/strategy-control/actions/runs/43449296804).
- [x] Admin publicado: CT01/CT02 carregam; busca Legacy + tabela com participante e valor inicial reais; capital atual indisponível preservado.
- [ ] Repetir a validação publicada dos demais estados após seus ajustes.
- Área do Cliente não foi alterada nesta rodada; não há novo deploy dela a anunciar.

## Inventário por frame

Legenda vigente: classificação de 16/11 por código e evidências, detalhada em **Auditoria do inventário** acima. Já correto usa evidência histórica; não significa novo reteste. Ajuste de front separa implementação confirmada de validação pendente. Dependências secundárias constam na matriz de grupos e no JSON. Agrupadores/conexões não entram no denominador.

### Admin

| Frame                                                                                | Desenho                                                                                       | Situação nesta revisão                                                   |
| ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [1484:66878](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-66878) | A01 · Login — Padrão · Glass                                                                  | Pronto no front · A01 |
| [1484:66973](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-66973) | A02 · Seleção de Sistema · Glass                                                              | Pronto no front · A01 |
| [1484:67206](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-67206) | F01 · Seleção de clientes · Cards / Lista + filtros                                           | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:67207](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-67207) | C01 · Seleção de Cliente — Cards · Glass                                                      | Pronto no front · A02 |
| [1484:67626](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-67626) | C03 · Seleção de Cliente — Lista · Glass                                                      | Pronto no front · A02 |
| [1484:67993](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-67993) | C04 · EC · Painel de Estados · Filtro Status                                                  | Pronto no front · A03 |
| [1484:67997](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-67997) | EC01 · Status fechado                                                                         | Pronto no front · A03 |
| [1484:68005](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-68005) | EC02 · Status aberto                                                                          | Pronto no front · A03 |
| [1484:68034](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-68034) | F02 · Perfil do cliente · Ficha no centro · estados, cliente novo e patrimônio em volta       | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:68035](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-68035) | C02 · Perfil Consolidado — Saldos não selecionados · Glass                                    | Pronto no front · A04 |
| [1484:68911](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-68911) | C08 · EC · Visão Consolidada — Carteira Strategy selecionada · Glass                          | Pronto no front · A05 |
| [1484:69032](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69032) | C09 · MD · Dados Bancários — Adicionar Conta · Glass                                          | Pronto no front · A07 |
| [1484:69073](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69073) | C15 · EC · Preferências — Moeda Primária Aberta · Glass                                       | Pronto no front · A08 |
| [1484:69087](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69087) | C16 · EC · Preferências — Moeda Secundária Aberta · Glass                                     | Pronto no front · A08 |
| [1484:69103](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69103) | C17 · EC · Preferências — Idioma Aberto · Glass                                               | Pronto no front · A08 |
| [1484:69117](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69117) | C18 · EC · Preferências — Fuso Horário Aberto · Glass                                         | Pronto no front · A08 |
| [1484:69131](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69131) | C19 · EC · Segurança da Conta — Gerenciamento de Login Expandido · Glass                      | Pronto no front · A08 |
| [1484:69170](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69170) | C20 · EC · Documentação Pessoal — Recolhida · Glass                                           | Pronto no front · A09 |
| [1484:69175](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69175) | C21 · EC · Contábil Fiscal — Recolhida · Glass                                                | Pronto no front · A09 |
| [1484:69180](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69180) | C22 · EC · Plataforma — Expandida · Glass                                                     | Pronto no front · A09 |
| [1484:69233](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69233) | C23 · EC · Contratos — Expandido · Glass                                                      | Pronto no front · A09 |
| [1930:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1930-281)     | C24 · EC · Edição por seção — todos os estados · Glass                                        | Pronto no front · A10 |
| [1968:310](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1968-310)     | C30 · EC · Dados Bancários — Banco com busca · Glass                                          | Pronto no front · A07 |
| [1994:284](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1994-284)     | C32 · EC · Identificação e Contato — Em edição · Glass                                        | Pronto no front · A04 |
| [1995:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1995-281)     | C33 · EC · Segurança da Conta — Em edição · Glass                                             | Pronto no front · A11 |
| [1995:348](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1995-348)     | C35 · EC · Dados Bancários — Logos dos bancos · Glass                                         | Pronto no front · A07 |
| [1932:282](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1932-282)     | C25 · EC · Cabeçalho — cliente novo · Glass                                                   | Pronto no front · A09 |
| [1932:311](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1932-311)     | C26 · EC · Identificação e Contato — dados do cadastro pendentes · Glass                      | Pronto no front · A09 |
| [1973:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1973-281)     | C31 · EC · Registro de Patrimônio — Sem bens registrados · Glass                              | Pronto no front · A09 |
| [1932:387](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1932-387)     | C27 · EC · Documentação Pessoal — documento do cadastro aguardando aprovação · Glass          | Pronto no front · A09 |
| [1933:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1933-281)     | C28 · MD · Reprovar documento · Glass                                                         | Pronto no front · A09 |
| [2011:317](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2011-317)     | C08.1 · EC · Visão Consolidada — Carteira de Depósito selecionada · Glass                     | Pronto no front · A05 |
| [2011:546](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2011-546)     | C08.2 · EC · Visão Consolidada — Patrimônio selecionado · Glass                               | Pronto no front · A05 |
| [1933:300](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1933-300)     | C29 · EC · Visão Consolidada — carteiras zeradas, sem composição e sem lançamentos · Glass    | Pronto no front · A06 |
| [1484:69299](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69299) | C10 · EC · Registro de Patrimônio — Imóvel Expandido · Glass                                  | Pronto no front · A12 |
| [1484:69408](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69408) | C11 · Registro de Patrimônio — Editar Imóvel                                                  | Pronto no front · A12 |
| [1484:69564](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69564) | C12 · Registro de Patrimônio — Editar Veículo                                                 | Pronto no front · A13 |
| [1484:69651](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69651) | C13 · Registro de Patrimônio — Editar Consórcio                                               | Pronto no front · A12 |
| [1484:69736](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69736) | C14 · Registro de Patrimônio — Editar Investimento                                            | Pronto no front · A13 |
| [1557:2](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1557-2)         | C10.1 · Imóvel financiado expandido                                                           | Pronto no front · A12 |
| [1559:71](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1559-71)       | C10.2 · Veículo expandido                                                                     | Pronto no front · A13 |
| [1559:297](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1559-297)     | C10.3 · Consórcio contemplado expandido                                                       | Pronto no front · A12 |
| [1560:216](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1560-216)     | C10.4 · Consórcio não contemplado expandido                                                   | Pronto no front · A12 |
| [1560:383](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1560-383)     | C10.5 · Investimento expandido                                                                | Pronto no front · A13 |
| [2053:284](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2053-284)     | C11.1 · Valor e situação financeira · não quitado (campo Restante visível)                    | Pronto no front · A12 |
| [2072:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2072-281)     | C08.3 · EC · Visão Consolidada — Carteira Total selecionada · Glass                           | Pronto no front · A05 |
| [2072:414](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2072-414)     | C08.4 · EC · Visão Consolidada — Nenhuma carteira selecionada · Glass                         | Pronto no front · A06 |
| [2077:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2077-281)     | C11.2 · Identificação e valor · erros ao salvar (caixas no lugar)                             | Pronto no front · A13 |
| [2095:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2095-281)     | C09.1 · MD · Dados Bancários — Adicionar Conta · preenchido, conta principal ativa            | Pronto no front · A07 |
| [1484:69984](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69984) | F01 · Seleção de contratos · Cards / Lista + painéis temporários                              | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:69985](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-69985) | CT01 · PB · Seleção de contratos · Cards · DESIGN GLASS                                       | Pronto no front · C06 |
| [1484:70685](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-70685) | CT02 · SP · Seleção de contratos · Lista · DESIGN GLASS                                       | Pronto no front · C06 |
| [1484:71333](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-71333) | F02 · Criação de contrato · Tela única + painéis acionados                                    | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:71334](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-71334) | CT04 · SP · Criar novo contrato · Tela única completa · DESIGN GLASS                          | Pronto no front · C01 |
| [1484:72006](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-72006) | CT05 · MD · Selecionar clientes para vincular · DESIGN GLASS                                  | Pronto no front · C01 |
| [1484:72120](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-72120) | CT06 · MD · Adicionar ativo elegível · DESIGN GLASS                                           | Pronto no front · C04 |
| [1484:72187](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-72187) | F03 · Contrato aberto · Componentes, estados e ações                                          | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:72188](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-72188) | CT07 · PB · Contrato aberto · Página base · DESIGN GLASS                                      | Pronto no front · C02 |
| [1484:73154](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-73154) | CT08 · CP · Clientes vinculados · Lista · DESIGN GLASS                                        | Pronto no front · C02 |
| [1484:73324](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-73324) | CT09 · MD · Adicionar cliente vinculado · DESIGN GLASS                                        | Pronto no front · C06 |
| [1484:73364](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-73364) | CT10 · MD · Ver detalhes do cliente · DESIGN GLASS                                            | Pronto no front · C02 |
| [1484:73521](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-73521) | CT11 · CP · Motores e operações · Maximizado · DESIGN GLASS                                   | Pronto no front · C02 |
| [1484:73658](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-73658) | CT12 · MD · Adicionar operação intradiária · DESIGN GLASS                                     | Pronto no front · C03 |
| [1484:73745](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-73745) | CT13 · CP · Ativos do contrato · Maximizado · DESIGN GLASS                                    | Pronto no front · C05 |
| [1484:73893](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-73893) | CT14 · PE · Ativos do contrato · Editar ativo / Excluir · DESIGN GLASS                        | Pronto no front · C05 |
| [1484:74090](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-74090) | CT15 · CP · Dívidas vinculadas · Maximizado · DESIGN GLASS                                    | Pronto no front · C05 |
| [1484:74204](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-74204) | CT16 · PE · Dívidas vinculadas · Modo edição · DESIGN GLASS                                   | Pronto no front · C05 |
| [1484:74335](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-74335) | CT17 · MD · Adicionar dívida · DESIGN GLASS                                                   | Pronto no front · C05 |
| [1484:74524](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-74524) | CT18 · MD · Ver detalhes da dívida · DESIGN GLASS                                             | Pronto no front · C05 |
| [1484:74680](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-74680) | CT19 · MD · Editar dívida · DESIGN GLASS                                                      | Pronto no front · C05 |
| [1484:74946](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-74946) | CT20 · PE · Documentos do contrato · Modo edição · DESIGN GLASS                               | Pronto no front · C04 |
| [1484:75082](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-75082) | CT21 · CP · Performance histórica · Tabela · DESIGN GLASS                                     | Pronto no front · C02 |
| [1484:75314](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-75314) | CT22 · PE · Performance histórica · Gráfico · DESIGN GLASS                                    | Pronto no front · C02 |
| [1484:75524](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-75524) | CT23 · MD · Performance histórica · Histórico completo · DESIGN GLASS                         | Pronto no front · C02 |
| [2149:300](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2149-300)     | CT11.1 · EC · Resultado no fechamento — Motor Principal + Operações                           | Pronto no front · C02 |
| [2157:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2157-281)     | CT11.2 · EC · Motor de Dividendos — Conectado (Aleatório)                                     | Pronto no front · C02 |
| [2157:348](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2157-348)     | CT11.3 · EC · Motor de Dividendos — valor Fixo                                                | Pronto no front · C02 |
| [1484:76064](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-76064) | F01 · Seleção de lógicas · Cards / Lista + painel temporário                                  | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:76065](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-76065) | LG01 · PB · Seleção de lógicas · Cards · TELA BASE · DESIGN GLASS                             | Pronto no front · L01 |
| [1484:76704](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-76704) | LG02 · SP · Seleção de lógicas · Lista · SUBPÁGINA · DESIGN GLASS                             | Pronto no front · L01 |
| [1484:77198](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-77198) | LG03 · MT · Resumo executivo da lógica · Hover temporário · PAINEL ISOLADO · DESIGN GLASS     | Pronto no front · L03 |
| [1484:77225](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-77225) | LG01 · EC · Delta-Income em hover · Abrir · Editar · Vínculos · DESIGN GLASS                  | Pronto no front · L03 |
| [1484:77226](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-77226) | EC01 · Card em hover · Abrir · Editar · Vínculos                                              | Pronto no front · L03 |
| [1484:77323](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-77323) | LG04 · EC · Filtros abertos + Lista em hover · PAINEL DE ESTADOS SOLTO · DESIGN GLASS         | Pronto no front · L01 |
| [1484:77335](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-77335) | DD01 · Status · Aberto                                                                        | Pronto no front · L03 |
| [1484:77346](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-77346) | DD02 · Vínculos · Aberto                                                                      | Pronto no front · L03 |
| [1484:77353](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-77353) | DD03 · Ordenação · Aberto                                                                     | Pronto no front · L03 |
| [1484:77384](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-77384) | EC03.1 · Motor ativo em hover · Pausar · Editar · Entrar                                      | Pronto no front · L02 |
| [1484:77407](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-77407) | F02 · Criar e abrir lógica · Fluxos principais                                                | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:77408](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-77408) | LG04 · SP · Criar nova lógica · SUBPÁGINA · DESIGN GLASS                                      | Pronto no front · L01 |
| [1484:78227](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-78227) | LG05 · PB · Lógica aberta · TELA BASE · DESIGN GLASS                                          | Pronto no front · L01 |
| [1484:79229](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79229) | EC01 · Identidade configurada · ícone Distribuição + azul                                     | Pronto no front · L04 |
| [1484:79361](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79361) | EC02.1 · Preview · Alpha-2 Institucional                                                      | Pronto no front · L04 |
| [1484:79457](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79457) | EC02.2 · Preview · Delta-Green                                                                | Pronto no front · L04 |
| [1484:79553](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79553) | EC02.3 · Preview · Atlas-Orange                                                               | Pronto no front · L04 |
| [1484:79652](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79652) | EC03 · Frequência · data e hora preenchidas                                                   | Pronto no front · L04 |
| [1484:79712](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79712) | EC04.1 · Probabilidade · 50/50 · soma válida                                                  | Pronto no front · L03 |
| [1484:79755](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79755) | EC04.2 · Probabilidade · 60/50 · soma 110% inválida                                           | Pronto no front · L03 |
| [1484:79802](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79802) | EC05.1 · Zona de amortecimento · desativada                                                   | Pronto no front · L03 |
| [1484:79819](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79819) | EC05.2 · Zona de amortecimento · ativada + tabela                                             | Pronto no front · L03 |
| [1484:79883](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79883) | EC06 · Limites operacionais · regra contornada                                                | Pronto no front · L03 |
| [1484:79941](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79941) | EC07 · Fechamento soberano · separador                                                        | Pronto no front · L04 |
| [1484:79981](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79981) | F03 · Edição da lógica · Simulações + validação                                               | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:79982](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-79982) | LG06 · PE · Modo de edição · Simulação abaixo · TELA BASE DE EDIÇÃO · DESIGN GLASS            | Pronto no front · L01 |
| [1484:82147](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-82147) | LG07 · EC · Simulação ao lado · PAINEL DE ESTADOS DO COMPONENTE · DESIGN GLASS                | Pronto no front · L01 |
| [1484:83473](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-83473) | LG08 · MD · Validação da lógica · MODAL ISOLADO · DESIGN GLASS                                | Pronto no front · L03 |
| [1484:83539](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-83539) | F04 · Estados complementares do motor · Histórico completo + configuração minimizada          | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:83540](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-83540) | LG09 · SP · Histórico completo do motor · SUBPÁGINA · DESIGN GLASS                            | Pronto no front · L03 |
| [1484:85344](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-85344) | LG11 · EC · Configuração do motor minimizada · PAINEL DE ESTADOS DO COMPONENTE · DESIGN GLASS | Pronto no front · L03 |
| [1484:85374](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-85374) | F01 · Extrato + Solicitações + Nova transação                                                 | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:85378](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-85378) | P01 · V01 · Transações · Extrato global + Solicitações                                        | Pronto no front · T03 |
| [1484:86271](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86271) | MD01 · Nova transação · Seleção de tipo                                                       | Pronto no front · T01 |
| [1484:86319](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86319) | MD02 · Nova transação · Depósito                                                              | Pronto no front · T01 |
| [1484:86383](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86383) | MD03 · Nova transação · Saque                                                                 | Pronto no front · T01 |
| [1484:86476](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86476) | MD04 · Nova transação · Transferência                                                         | Pronto no front · T01 |
| [1484:86593](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86593) | MD06 · Solicitação pendente · Detalhes + ações disponíveis                                    | Pronto no front · T02 |
| [1484:86740](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86740) | EC01 · Painel de estados do componente · Solicitação pendente                                 | Implementado · revalidar · T03 |
| [1484:86742](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86742) | E03 · Painel de estados do componente · Validar                                               | Pronto no front · T03 |
| [1484:86762](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86762) | E04 · Painel de estados do componente · Aprovar                                               | Pronto no front · T02 |
| [1484:86782](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86782) | E05 · Painel de estados do componente · Rejeitar                                              | Pronto no front · T02 |
| [1484:86802](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86802) | E06 · Painel de estados do componente · Executar operação                                     | Pronto no front · T02 |
| [1484:86822](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86822) | E07 · Painel de estados do componente · Solicitar correção                                    | Pronto no front · T03 |
| [1484:86842](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86842) | E08 · Painel de estados do componente · Anexar documento                                      | Pronto no front · T03 |
| [1484:86864](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86864) | E09 · Painel de estados do componente · Ver comprovante                                       | Pronto no front · T03 |
| [1484:86887](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86887) | E10 · Painel de estados do componente · Adicionar observação                                  | Pronto no front · T03 |
| [1484:86903](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86903) | A01 · clique                                                                                  | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:86906](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86906) | A01 · escolher tipo                                                                           | Agregador/conexão — fora do percentual; ver estados filhos |
| [2224:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2224-281)     | A02 · abrir detalhe · saída do P01                                                            | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:86909](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86909) | A02 · abrir detalhe                                                                           | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:86912](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86912) | A02 · ação interna → EC01                                                                     | Agregador/conexão — fora do percentual; ver estados filhos |
| [2027:301](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2027-301)     | MD04.1 · Nova transação · Transferência · Moeda aberta (todas as moedas)                      | Pronto no front · T01 |
| [2152:329](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2152-329)     | MD04.2 · Nova transação · Transferência · Para outro cliente                                  | Pronto no front · T02 |
| [2153:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2153-281)     | MD07 · Confirmar com senha · Executar, aprovar, reprovar ou cancelar transação                | Pronto no front · T02 |
| [2160:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2160-281)     | MD06.1 · Depósito processado · Detalhes + Corrigir                                            | Pronto no front · T02 |
| [2161:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2161-281)     | P01.1 · EC · Extrato · Depósito corrigido                                                     | Pronto no front · T02 |
| [2179:281](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2179-281)     | MD08 · Corrigir depósito · Dados certos e motivo (depois MD07 · senha)                        | Pronto no front · T02 |
| [2179:355](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2179-355)     | MD06.2 · Solicitação pendente · Editar dados                                                  | Pronto no front · T02 |
| [2187:404](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2187-404)     | MD06.3 · Transação corrigida · Detalhes com a transação original                              | Pronto no front · T02 |
| [2282:289](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2282-289)     | E11 · Painel de estados do componente · Cancelar                                              | Pronto no front · T02 |
| [1484:86915](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86915) | F02 · Carteiras · Cards ↔ Lista                                                               | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:86920](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86920) | V02 · Carteira Total · Cards                                                                  | Pronto no front · T03 |
| [1484:87711](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-87711) | V05 · Carteira de Depósito · Lista                                                            | Pronto no front · T03 |
| [1484:88127](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-88127) | V06 · Carteira de Patrimônio · Cards                                                          | Pronto no front · T03 |
| [1484:88727](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-88727) | V07 · Carteira de Patrimônio · Lista                                                          | Pronto no front · T03 |
| [1484:89118](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-89118) | A03 · Cards ↔ Lista · Carteira Total                                                          | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:89121](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-89121) | A04 · Cards ↔ Lista · Carteira de Depósito                                                    | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:89124](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-89124) | A05 · Cards ↔ Lista · Carteira de Patrimônio                                                  | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:89127](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-89127) | V03 · Carteira Total · Lista                                                                  | Pronto no front · T03 |
| [1484:89697](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-89697) | V04 · Carteira de Depósito · Cards                                                            | Pronto no front · T03 |
| [1484:89694](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-89694) | F03 · Carteiras Strategy (contratos vinculados) · Cards + Lista + expansão                    | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:90218](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-90218) | V09 · Carteira Strategy · Lista · Recolhido                                                   | Pronto no front · T03 |
| [1484:90787](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-90787) | V08 · Carteira Strategy · Cards · Recolhido                                                   | Pronto no front · T03 |
| [1484:91469](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-91469) | E01 · Carteira Strategy · Cards · Expandido                                                   | Pronto no front · T03 |
| [1484:92301](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-92301) | A06 · Cards · Recolher ↔ Expandir                                                             | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:92532](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-92532) | F01 · Operações de crédito · Lista / Cards / Kanban                                           | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:92533](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-92533) | CR01 · PB · Operações de crédito · Lista · TELA BASE · DESIGN GLASS                           | Pronto no front · R01 |
| [1484:92907](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-92907) | CR02 · SP · Operações de crédito · Cards · SUBPÁGINA · DESIGN GLASS                           | Pronto no front · R01 |
| [1484:93351](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-93351) | CR03 · SP · Operações de crédito · Kanban · SUBPÁGINA · DESIGN GLASS                          | Pronto no front · R01 |
| [1484:93771](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-93771) | EC01 · Painel de estados do componente · Visualização Lista / Cards / Kanban                  | Pronto no front · R01 |
| [1484:93774](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-93774) | EC01.1 · Lista selecionada                                                                    | Pronto no front · R01 |
| [1484:93795](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-93795) | EC01.2 · Cards selecionado                                                                    | Pronto no front · R01 |
| [1484:93816](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-93816) | EC01.3 · Kanban selecionado                                                                   | Pronto no front · R01 |
| [1484:93837](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-93837) | F02 · Nova operação · Etapas + detalhes                                                       | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:93838](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-93838) | CR04 · MD · Nova operação · Seleção do tipo · ESTADO · DESIGN GLASS                           | Pronto no front · R01 |
| [1484:93952](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-93952) | CR05 · MD · Nova operação · Seleção do cliente · ESTADO · DESIGN GLASS                        | Pronto no front · R01 |
| [1484:94059](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-94059) | CR06 · MD · Detalhes da operação · MODAL FIXO · DESIGN GLASS                                  | Pronto no front · R03 |
| [1484:94631](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-94631) | EC02 · Painel de estados do componente · Nova operação                                        | Pronto no front · R01 |
| [1484:94636](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-94636) | EC02.S01 · Etapa padrão                                                                       | Pronto no front · R01 |
| [1484:94638](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-94638) | EC02.S02 · Etapa atual                                                                        | Pronto no front · R01 |
| [1484:94643](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-94643) | EC02.S03 · Tipo de operação                                                                   | Pronto no front · R01 |
| [1484:94653](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-94653) | EC02.S04 · Cliente selecionável                                                               | Pronto no front · R01 |
| [1484:94673](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-94673) | EC02 · CONEXÃO · Fluxo → estados                                                              | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:94676](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-94676) | F03 · Parceiros de crédito · Lista, criação e detalhes                                        | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:94677](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-94677) | CR07 · PB · Parceiros de crédito · Lista · TELA BASE · DESIGN GLASS                           | Pronto no front · R01 |
| [1484:95173](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95173) | CR08 · MD · Novo parceiro · Etapa 1 · ESTADO · DESIGN GLASS                                   | Pronto no front · R02 |
| [1484:95475](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95475) | CR09 · MD · Novo parceiro · Etapa 2 · ESTADO · DESIGN GLASS                                   | Pronto no front · R02 |
| [1484:95847](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95847) | CR10 · MD · Detalhes do parceiro · MODAL FIXO · DESIGN GLASS                                  | Pronto no front · R01 |
| [1484:95957](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95957) | EC03 · Painel de estados do componente · Parceiros                                            | Pronto no front · R01 |
| [1484:95962](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95962) | EC03.S01 · Aba selecionada                                                                    | Pronto no front · R01 |
| [1484:95964](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95964) | EC03.S02 · Aba padrão                                                                         | Pronto no front · R01 |
| [1484:95970](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95970) | EC03.S03 · Status aceito                                                                      | Pronto no front · R01 |
| [1484:95972](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95972) | EC03.S04 · Status em análise                                                                  | Pronto no front · R01 |
| [1484:95974](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95974) | EC03.S05 · Status não aceito                                                                  | Pronto no front · R01 |
| [1484:95984](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95984) | EC03.S08 · Linha de opção                                                                     | Pronto no front · R01 |
| [1484:95999](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-95999) | EC03 · CONEXÃO · Fluxo → estados                                                              | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:96066](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-96066) | F01 · Comunicação · Conteúdos / Redatores                                                     | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:96067](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-96067) | CO01 · PB · Comunicação · Conteúdos · TELA BASE · DESIGN GLASS                                | Pronto no front · M01 |
| [1484:96418](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-96418) | CO02 · SP · Comunicação · Redatores · ESTADO BASE · DESIGN GLASS                              | Pronto no front · M02 |
| [1484:96662](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-96662) | EC01 · Painel de estados do componente · Comunicação                                          | Pronto no front · M04 |
| [1484:96691](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-96691) | F02 · Modais acionados · Tipo / Redator / Prévia                                              | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:96692](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-96692) | CO03 · MD · Criar conteúdo · Escolher tipo · MODAL FIXO · DESIGN GLASS                        | Pronto no front · M02 |
| [1484:96758](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-96758) | CO07 · MD · Criar novo redator · MODAL FIXO · ALTURA NATURAL · DESIGN GLASS                   | Pronto no front · M02 |
| [1484:96838](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-96838) | CO08 · MD · Prévia · Visualização do cliente · MODAL FIXO · DESIGN GLASS                      | Pronto no front · M01 |
| [1484:96881](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-96881) | F03 · Editores de conteúdo · Insight / Comunicado / Relatório                                 | Agregador/conexão — fora do percentual; ver estados filhos |
| [1484:96882](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-96882) | CO04 · SP · Criar Insight · EDITOR BASE · DESIGN GLASS                                        | Pronto no front · M03 |
| [1484:97193](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-97193) | CO05 · SP · Criar Comunicado Oficial · VARIAÇÃO EDITORIAL · DESIGN GLASS                      | Pronto no front · M03 |
| [1484:97530](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-97530) | CO06 · SP · Criar Relatório · EDITOR ESPECÍFICO · DESIGN GLASS                                | Pronto no front · M03 |
| [1484:97906](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-97906) | EC02 · Painel de estados do componente · Editor                                               | Pronto no front · M03 |
| [2255:282](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2255-282)     | F01 · Configurações › Auditoria · Consulta geral                                              | Agregador/conexão — fora do percentual; ver estados filhos |
| [2255:283](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=2255-283)     | AU01 · SP · Configurações › Auditoria · Consulta geral                                        | Pronto no front · M04 |

### Área do Cliente

| Frame                                                                              | Desenho                                                                      | Situação nesta revisão |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------- |
| [1:28279](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-28279)     | [UI] FLUXO CARTEIRA - SAQUE - Passo 1                                        | Pronto no front · P01 |
| [251:28194](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=251-28194) | [UI] FLUXO CARTEIRA - SAQUE - Passo 1 · Conta bancária aberta                | Pronto no front · P01 |
| [1:28349](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-28349)     | [UI] FLUXO CARTEIRA - SAQUE - Passo 3                                        | Pronto no front · P01 |
| [1:28421](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-28421)     | [UI] FLUXO CARTEIRA - SAQUE - Sucesso                                        | Pronto no front · P01 |
| [1:28491](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-28491)     | [UI] FLUXO CARTEIRA - SAQUE - Passo 2                                        | Pronto no front · P01 |
| [1:29678](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-29678)     | [UI] HOME - VERSÃO PADRÃO                                                    | Pronto no front · P02 |
| [1:31985](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-31985)     | [UI] HOME - CONTA NOVA - Sem depósito                                        | Pronto no front · P03 |
| [1:32335](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-32335)     | [EC] HOME · Conta nova · Estados do gráfico e do período                     | Pronto no front · P03 |
| [1:32479](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-32479)     | [UI] CONTRATOS - GERAL                                                       | Pronto no front · P04 |
| [1:34294](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-34294)     | [UI] CONTRATOS - OFERTA_CONTRATO - 1                                         | Pronto no front · P05 |
| [1:36148](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-36148)     | [UI] CONTRATOS - OFERTA_CONTRATO - 2                                         | Pronto no front · P05 |
| [1:37994](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-37994)     | [UI] CONTRATOS - OFERTA_CONTRATO - 3                                         | Pronto no front · P05 |
| [1:39818](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-39818)     | [UI] CONTRATOS - OFERTA_CONTRATO - 4                                         | Pronto no front · P05 |
| [1:41796](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-41796)     | [UI] CONTRATOS - OFERTA_CONTRATO - 5A                                        | Pronto no front · P05 |
| [1:43678](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-43678)     | [UI] CONTRATOS - OFERTA_CONTRATO - 5A                                        | Pronto no front · P05 |
| [1:45691](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-45691)     | [UI] CONTRATOS - PAG ESPECIFICA                                              | Pronto no front · P04 |
| [1:46764](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-46764)     | [UI] CONTRATOS - PAG ESPECIFICA                                              | Pronto no front · P04 |
| [1:48631](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-48631)     | [UI] CONTRATOS - PAG ESPECIFICA                                              | Pronto no front · P04 |
| [1:50141](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-50141)     | [UI] CONTRATOS - PAG ESPECIFICA                                              | Pronto no front · P04 |
| [211:28821](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=211-28821) | [EC] CONTRATOS - PAG ESPECIFICA · Operações · sem registro                   | Pronto no front · P04 |
| [1:50557](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-50557)     | [UI] ALAVANCAGEM                                                             | Pronto no front · P06 |
| [1:50683](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-50683)     | [UI] ALAVANCAGEM - BLOQUEADO                                                 | Pronto no front · P06 |
| [1:50860](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-50860)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:50960](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-50960)     | [UI] ALAVANCAGEM - PÁG ALAVANCAGEM - GARANTIA IMÓVEL                         | Pronto no front · P06 |
| [1:51347](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-51347)     | [UI] ALAVANCAGEM - PÁG ALAVANCAGEM - GARANTIA AUTOMÓVEL                      | Pronto no front · P06 |
| [1:51728](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-51728)     | [UI] ALAVANCAGEM - PÁG ALAVANCAGEM - CONSÓRCIO AUTOMÓVEL                     | Pronto no front · P06 |
| [1:52034](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-52034)     | [UI] ALAVANCAGEM - PÁG ALAVANCAGEM - COLATERAL                               | Pronto no front · P06 |
| [1:52217](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-52217)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:52330](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-52330)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:52424](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-52424)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:52520](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-52520)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:52616](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-52616)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:52719](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-52719)     | OFERTAS CRÉDITO PRÉ APROVADO                                                 | Pronto no front · P06 |
| [1:52928](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-52928)     | OFERTAS CRÉDITO PRÉ APROVADO                                                 | Pronto no front · P06 |
| [1:53140](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-53140)     | OFERTAS FINAIS CRÉDITO                                                       | Pronto no front · P06 |
| [1:53312](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-53312)     | OFERTAS FINAIS CRÉDITO                                                       | Pronto no front · P06 |
| [1:53568](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-53568)     | OFERTAS FINAIS CRÉDITO                                                       | Pronto no front · P06 |
| [1:53739](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-53739)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:53839](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-53839)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:53960](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-53960)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:54054](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-54054)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:54146](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-54146)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:54266](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-54266)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:54430](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-54430)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:54617](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-54617)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Implementado · revalidar · P06 |
| [1:54810](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-54810)     | OFERTAS CONSÓRCIO - LISTA                                                    | Pronto no front · P06 |
| [1:55081](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-55081)     | OFERTAS CONSÓRCIO - CARDS                                                    | Pronto no front · P06 |
| [1:55357](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-55357)     | [UI] FLUXO - SOLICITAR CONSÓRCIO                                             | Pronto no front · P06 |
| [1:55448](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-55448)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:55539](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-55539)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:55637](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-55637)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:55709](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-55709)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:55832](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-55832)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:55919](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-55919)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:56020](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-56020)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:56115](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-56115)     | [UI] FLUXO - SOLICITAR EMPRÉSTIMO -                                          | Pronto no front · P06 |
| [1:56231](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-56231)     | [UI] ALAVANCAGEM - MINHAS ALAVANCAGENS - STATUS ATIVAS                       | Pronto no front · P06 |
| [1:57431](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-57431)     | [UI] ALAVANCAGEM - MINHAS ALAVANCAGENS - STATUS ATIVAS                       | Pronto no front · P06 |
| [1:58679](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-58679)     | [UI] ALAVANCAGEM - MINHAS ALAVANCAGENS - STATUS ATIVAS                       | Pronto no front · P06 |
| [1:59912](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-59912)     | [UI] ALAVANCAGEM - MINHAS ALAVANCAGENS - STATUS ATIVAS                       | Pronto no front · P06 |
| [1:61125](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-61125)     | [UI] ALAVANCAGEM - MINHAS ALAVANCAGENS - STATUS EM ANÁLISE                   | Pronto no front · P06 |
| [1:62011](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-62011)     | [UI] ALAVANCAGEM - MINHAS ALAVANCAGENS - STATUS QUITADOS                     | Pronto no front · P06 |
| [1:64153](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-64153)     | [UI] COMUNICAÇÃO (List View)                                                 | Pronto no front · P07 |
| [1:64344](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-64344)     | [UI] COMUNICAÇÃO (Card View)                                                 | Pronto no front · P07 |
| [1:64591](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-64591)     | [UI] COMUNICAÇÃO - COMUNICADO S.A - PÁG ESPECIFICA                           | Pronto no front · P07 |
| [1:64751](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-64751)     | [UI] COMUNICAÇÃO - INSIGHTS - PÁG ESPECIFICA                                 | Pronto no front · P07 |
| [1:65313](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-65313)     | [UI] COMUNICAÇÃO - RELATÓRIOS - PAG ESPECIFICA                               | Pronto no front · P07 |
| [1:65403](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-65403)     | [UI] COMUNICAÇÃO - RELATÓRIOS - PAG ESPECIFICA                               | Pronto no front · P07 |
| [1:65504](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-65504)     | [UI] COMUNICAÇÃO - RELATÓRIOS - PAG ESPECIFICA - relatório 2 pags folheado   | Pronto no front · P07 |
| [10:26031](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=10-26031)   | [UI] COMUNICAÇÃO - Sem conteúdo                                              | Pronto no front · P08 |
| [208:27698](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=208-27698) | [UI] COMUNICAÇÃO - BLOQUEADO (Nível 2)                                       | Pronto no front · P08 |
| [1:65981](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-65981)     | [UI] PERFIL - Dados Pessoais - Red Blue                                      | Pronto no front · P09 |
| [1:66213](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-66213)     | [UI] PERFIL - Dados Pessoais - Red Blue                                      | Pronto no front · P09 |
| [1:66443](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-66443)     | [UI] PERFIL - Contas Bancárias - Red Blue                                    | Pronto no front · P10 |
| [1:66549](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-66549)     | [UI] PERFIL - Patrimônios - Red Blue                                         | Pronto no front · P11 |
| [1:66813](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-66813)     | [UI] PERFIL - Patrimônios - Red Blue                                         | Pronto no front · P11 |
| [1:67143](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-67143)     | [UI] PERFIL - Contas Bancárias - Red Blue                                    | Pronto no front · P10 |
| [1:67249](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-67249)     | [UI] PERFIL - Documentação - Red Blue                                        | Pronto no front · P09 |
| [1:67951](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-67951)     | [UI] PERFIL - Contratos e Termos - Red Blue                                  | Pronto no front · P10 |
| [1:68090](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-68090)     | [UI] PERFIL - Pág Resumo - Dados Pessoais                                    | Pronto no front · P10 |
| [1:68461](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-68461)     | [UI] HOME - VERSÃO PADRÃO                                                    | Pronto no front · P12 |
| [1:68794](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-68794)     | [UI] HOME - VERSÃO PADRÃO                                                    | Pronto no front · P12 |
| [1:69127](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-69127)     | [UI] CONTRATOS - GERAL                                                       | Pronto no front · P04 |
| [1:70897](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-70897)     | [UI] CONTRATOS - GERAL                                                       | Pronto no front · P04 |
| [1:72668](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-72668)     | [UI] ALAVANCAGEM                                                             | Pronto no front · P06 |
| [1:72787](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-72787)     | [UI] ALAVANCAGEM                                                             | Pronto no front · P06 |
| [1:72906](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-72906)     | [UI] COMUNICAÇÃO (List View)                                                 | Pronto no front · P12 |
| [1:73097](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-73097)     | [UI] COMUNICAÇÃO (List View)                                                 | Pronto no front · P12 |
| [1:73288](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-73288)     | [UI] PERFIL - Pág Resumo - Dados Pessoais                                    | Pronto no front · P12 |
| [1:73602](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-73602)     | [UI] PERFIL - Pág Resumo - Dados Pessoais                                    | Pronto no front · P12 |
| [163:27273](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=163-27273) | [UI] PERFIL - Pág Resumo - Dados Pessoais · Moeda Primária aberta (dropdown) | Pronto no front · P10 |
| [4:25438](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=4-25438)     | [UI] LOGIN                                                                   | Pronto no front · P13 |
| [4:25513](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=4-25513)     | [UI] CADASTRO - 1 Criar conta                                                | Pronto no front · P13 |
| [4:25620](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=4-25620)     | [UI] CADASTRO - 2 Confirmar e-mail e celular                                 | Pronto no front · P13 |
| [6:25562](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=6-25562)     | [UI] CADASTRO - 3 Dados pessoais                                             | Pronto no front · P13 |
| [9:25789](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=9-25789)     | [UI] CADASTRO - 4 Atividade trabalhista                                      | Pronto no front · P13 |
| [9:25883](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=9-25883)     | [UI] CADASTRO - 6 Contatos de confiança                                      | Pronto no front · P13 |
| [9:25964](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=9-25964)     | [UI] CADASTRO - 7 Revisão e envio                                            | Pronto no front · P13 |
| [9:26067](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=9-26067)     | [UI] CADASTRO - Enviado para análise                                         | Pronto no front · P13 |
| [9:26096](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=9-26096)     | [UI] PERFIL - Dados Pessoais - Pendente                                      | Pronto no front · P13 |
| [6:25690](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=6-25690)     | [UI] CADASTRO - 5 Documento e endereço - Brasil                              | Pronto no front · P13 |
| [37:27142](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=37-27142)   | [UI] CADASTRO - 5 Documento e endereço - Estados Unidos e Canadá             | Pronto no front · P14 |
| [37:27262](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=37-27262)   | [UI] CADASTRO - 5 Documento e endereço - América do Sul (Argentina)          | Pronto no front · P14 |
| [37:27382](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=37-27382)   | [UI] CADASTRO - 5 Documento e endereço - Japão                               | Pronto no front · P14 |
| [37:27502](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=37-27502)   | [UI] CADASTRO - 5 Documento e endereço - China                               | Pronto no front · P14 |
| [37:27622](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=37-27622)   | [UI] CADASTRO - 5 Documento e endereço - Europa (Portugal)                   | Pronto no front · P14 |
| [37:27742](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=37-27742)   | [UI] CADASTRO - 5 Documento e endereço - África (África do Sul)              | Pronto no front · P14 |
| [37:27862](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=37-27862)   | [UI] CADASTRO - 5 Documento e endereço - Austrália                           | Pronto no front · P14 |
| [121:27090](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=121-27090) | [EC] CADASTRO - 1 Criar conta · E-mail já confirmado (aviso abaixo do campo) | Pronto no front · P13 |

## Evidência desta rodada

- Captura do CT10 no Admin publicado: `C:/Users/jlbnu/.codex/visualizations/2026/11/13/01a1d51a-ae33-79d1-87aa-854dbd4884dc/admin-ct10-publicado.jpg`.
- Validações do motor também rejeitam índice inicial infinito e datas inexistentes; nenhum cálculo de prévia assume dados operacionais do servidor.
- `git diff --check` dos arquivos desta revisão aprovado. O snapshot Swagger preexistente contém whitespace e não foi incluído nos commits.

## Evidências anteriores

- [Revisão consolidada anterior](QA-2026-11-12-REVISAO-CONSOLIDADA-FRONT.md).
- [CT04/CT07](QA-2026-11-13-CONTRATOS-CT04-CT07.md).
- [Pendências de backend anteriores](PENDENCIAS-BACKEND-QA.md): retestar antes de considerar resolvidas.

## Fechamento das publicações desta rodada

- Código publicado: c32f5a5 (Contratos), 1b3ccf6 e 5f47719 (estados de Lógicas). Deploys concluídos com sucesso.
- Checks finais: lint, build e 285 testes locais passaram. Oito desses testes pertencem ao estudo de preferências preexistente, que não foi incluído nos commits; os 277 testes versionados também passaram.
- Contraste publicado: cabeçalhos e células das tabelas de aportes/alterações confirmados brancos; screenshot desktop admin-contratos-contraste-publicado.jpg e screenshot mobile admin-historico-contraste-publicado.jpg.
- Lógicas publicado: 22 indicadores no Motor; comparação em Tabela retorna estado próprio indisponível, sem colunas do Motor; tabelas Atual/Simulada mantêm 22 indicadores; Cancelar encerra a edição sem escrita. Screenshot admin-logicas-simulacao-publicada.jpg.
- Capturas em C:/Users/jlbnu/.codex/visualizations/2026/11/13/01a1d51a-ae33-79d1-87aa-854dbd4884dc/.
- Sessão exclusiva usada pelos scripts de teste encerrada pela API (204); arquivo temporário de credenciais removido. Sessões do usuário no navegador preservadas.
- A entrega ampla de todos os frames NÃO está concluída. Os itens abertos na seção Ainda é trabalho de frontend continuam abertos; o limite de consultas do Figma impediu concluir a obtenção dos desenhos restantes. Não encaminhar essas lacunas como falhas do backend.

### Reteste acompanhado em andamento — transferência imediata e celular

Usuário executou a transferência de R$ 1,00 de Depósito para Strategy no cadastro Éric Vicente. Referência REQ-2026-B9C5BAE8: Processada, sem ações de aprovação; Depósito 50.000 → 49.999 BRL, Strategy parado 0 → 1 BRL, capital em contrato 0,10 BRL preservado. [Evidência](evidence/qa-2026-11-19-backend-alignment/assisted/immediate-result.json).

Conectada confirmação de celular à pendência documental; corrigida entrada com espaços com máscara brasileira e normalização para API, mantendo códigos somente em memória. 14 testes direcionados aprovados. Confirmação real e retorno/cancelamento aguardam participação do usuário. Nenhum novo estado promovido como homologado; PDF aguarda resultados acompanhados.
## Reteste acompanhado - resultado atualizado em 19/11/2026

PRs #244 e #245 mergeados e publicados conforme confirmação repassada pelo usuário. Frontends ainda locais; não houve deploy nesta rodada.

- REQ-2026-B9C5BAE8: Depósito → Strategy, BRL 1,00, Processada/concluída. Depósito 49.999,00 e Strategy 1,00 parado após operação.
- REQ-2026-2E9FF17C: retorno BRL 1,00 criado Iniciada (19/11 16:08), prazo 19/12 16:08; cancelado às 16:17 após confirmação do usuário. Auditoria Initiated → Canceled e motivo preservados.
- Portal após cancelamento: Strategy disponível BRL 1,00. Disponibilidade durante Iniciada não foi aferida; não declarar a reserva numérica homologada. Processamento automático depende de massa vencida.
- Nível 1 permanece 2/3. Máscara de celular corrigida, digitação sequencial e limite conferidos. Solicitação de código retornou erro. Texto antigo atribuía todo 503 a armazenamento; corrigido para indisponibilidade genérica quando não há código storage. Causa do serviço ainda não determinada; não incluída como bug específico de storage/SMS.
- Portal mostra confirmação de transferência desabilitada; consulta de disponibilidade não equivale a escrita homologada no portal.
- Evidências: `docs/evidence/qa-2026-11-19-backend-alignment/assisted/final-result.json`. Documento atualizado em `output/pdf/Revisao-Eric-PR244-PR245.pdf`.
### Diagnóstico do celular - 19/11/2026, 16:29 BRT

Atualiza a causa antes desconhecida do bloqueio: POST `/api/v1/users/me/phone-verification/request` retornou HTTP **503** com **`phone_delivery.failed`**. Falha de entrega reportada pela API; fornecedor/configuração/causa interna ainda dependem dos logs do backend. Nível 1 segue 2/3, sem aprovação integrada. [Evidência com requestId e correlationId, sem dados pessoais](evidence/qa-2026-11-19-backend-alignment/assisted/phone-delivery-error.json). Nenhum frame promovido com base nesta falha.
### Reteste Nível 1 - 21/11/2026

Envio recuperado: HTTP 200, accepted=true. Usuário confirmou código e a API respondeu HTTP 200, succeeded=true às 16:14:14 BRT. Após reload, GET /api/v1/client/profile/summary respondeu level=0, phoneVerified=false, profileCompleted=true e emailConfirmed=true às 16:14:51 BRT. Nível 1 permanece bloqueado por divergência integrada; não é falta de merge/publicação dos PRs #244/#245. [Respostas sanitizadas e IDs](evidence/qa-2026-11-21-phone-retest/results.json).

Frontend corrigido: accepted/succeeded precisam ser true; falso/ausente não é sucesso. Descrição estática alterada para Cadastro, e-mail e celular, evitando confundir requisito com nível alcançado. 10 testes direcionados e lint aprovados. Não houve alteração manual do nível. O contador passa a requisitos de Nível 2 quando level=1; não exigir permanência de 3/3 no card após evolução.
## Publicação e conferência dos itens do Éric — 21/11/2026

Índice atual: [matriz dos 28 itens, publicação, reteste e capturas](QA-2026-11-21-ITENS-ERIC-PUBLICACAO.md). Esta revisão prevalece sobre afirmações genéricas anteriores de conclusão dos blocos 131–164.

Admin 05db743 e Portal e6d18e7 publicados com pipelines concluídos. Os PRs backend #244/#245 não aguardam mais merge/publicação segundo confirmação recebida. Reteste publicado revelou ajustes nos itens 131, 135, 142, 143–144, 149–163; cenários restantes do 134 e dados das operações de 145/147 continuam explícitos na matriz. O 132 é condicional à existência de uma única página de configurações.

Panorama recalculado: 279 telas/estados; 246 prontos no frontend, 14 aguardando revalidação e 19 precisando implementação/ajustes. Implementação existente: 260/279 (93,2%), não homologação concluída. A redução resulta da conferência mais precisa dos critérios enviados pelo Éric; não de remoção de funcionalidades.

Comunicação ao designer revisada a pedido do usuário: usar somente output/pdf/Eric-Acrescimos-para-o-Figma.pdf (2 páginas: confirmação do celular e campo Moeda no formulário bancário). A matriz técnica permanece interna; não integra o documento para Éric. Não foram alterados estados de implementação nesta revisão documental.

### Entrega após implementação — 21/11/2026

A matriz [itens do Éric](QA-2026-11-21-ITENS-ERIC-PUBLICACAO.md) foi atualizada após publicação do Admin 276fea9 e portal 87a765f. Panorama vigente: 279 estados; 249 prontos no frontend, 27 em revalidação e 3 em implementação/ajustes; implementação existente 98,9%. O registro anterior de 19 ajustes foi superado por esta implementação. Permanecem explícitos saque/senha, Nível 1, inclusão operacional de participante, importações/exportações e cenários sem dados; não é homologação integral.

### Revisão visual de 25/11 — lote de 14

12 estados revalidados visualmente; EC01 vazio e documentos de imóvel com referências conflitantes permanecem em revalidação. Cadastro e empréstimos por etapas preservados. [Evidências e limites da revisão](QA-2026-11-25-REVALIDACAO-18.md#resultado-da-revisão-visual-dos-14--2511). Correções publicadas em 25/11; Home zerada, Contratos e LG07 conferidos no ambiente. Comunicação/Empréstimos limitados pelos níveis 2/3. Aprovação visual não encerra integração HTTP.


### Marco4 — gráficos e papéis · 15/12/2026

Integrados os gráficos por contrato da Home/listagem e a leitura de papéis na ficha do motor, mantendo as composições existentes. Testes/limites/publicação e pendências reais em [MARCO-4-CHECKLIST.md](MARCO-4-CHECKLIST.md). O inventário visual não mede a conclusão HTTP do Marco4.
