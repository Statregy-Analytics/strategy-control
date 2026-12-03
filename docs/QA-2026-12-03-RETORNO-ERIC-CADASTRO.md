# Retorno do Éric — Área do Cliente — 03/12/2026

## Escopo desta entrega

Correção funcional do item 7/sessão, sem alteração visual: quando uma requisição protegida volta a receber 401 após a renovação única, a sessão inválida é encerrada e o cliente retorna ao login. A etapa do cadastro é preservada em `next`; credenciais e valores dos formulários não são incluídos na URL. Consultas de identidade e acesso têm timeout de 15 segundos para não prender a verificação de login indefinidamente.

Não foi provado que esse caminho causou o incidente da conta do QA. A retomada completa dessa conta, com os dados já gravados e os botões Voltar/Continuar, ainda precisa de reprodução integrada. O login publicado e seu aviso de sessão expirada foram observados, sem encerrar sessões do usuário ou usar as credenciais preenchidas automaticamente pelo navegador.

## Separação do retorno completo

| Item | Responsabilidade e situação nesta rodada |
| --- | --- |
| 5 — Empréstimos na Home | Front: bloqueio por nível, destino do botão e ocultação da seção para nível 3 sem empréstimos. Há trabalho local em andamento, não incluído nesta publicação de sessão. |
| 6 — Comunicações na Home | Front: estados bloqueado, vazio e lista, sem expor erro técnico de nível como estado final. Trabalho local preservado; não aprovado por esta correção. |
| 7 — Etapa 5/país e 403 | Investigar separadamente a resolução do país e a resposta de acesso. Uma falha de leitura não prova ausência de país; não classificado como erro exclusivo do backend sem reteste. |
| 7 — Sessão antiga | Caminho de 401 após refresh corrigido e coberto por regressão. Ainda falta reprodução integrada da conta que originou o relato. |
| 7 — Região do servidor/banco | Infraestrutura/backend: proposta de migração, custo e indisponibilidade. Sem alteração de infraestrutura pelo front. |
| 8 — Celular | Front: dimensão, seletor de país, máscara e estados do código; backend: investigar SMS indisponível reportado. Alterações locais preexistentes não incluídas nesta publicação. |
| 29 — PEP | Front: exemplos, rótulos, campos e botões conforme os estados indicados. Trabalho local preservado; não aprovado nesta rodada. |
| Dívidas Creditas/Itaú | Estudo separado de integração com credores. Jaquiel deve verificar quais dados e operações são disponibilizados oficialmente, autorização por cliente, atualização, contratos e custo. Não presumir viabilidade, tempo real ou disponibilidade de boletos. Não criar tela/campo por essa pergunta. |

## Verificações

[Evidências e limites](evidence/qa-2026-12-03-registration-session/results.json). A suíte isolada com a correção de sessão passou em 572 testes, incluindo 19 direcionados a sessão/retomada; lint/build aprovados. A primeira tentativa de deploy foi bloqueada pela auditoria, por `cross-spawn` vulnerável. Foi preparada atualização restrita do lockfile, sem desativar ou afrouxar a auditoria: [aviso oficial](https://github.com/advisories/GHSA-ghv9-86vm-4v8m).

Alterações de outros trabalhos foram preservadas no worktree. O checklist único local recebe o índice desta entrega; o relatório e as evidências próprios são separados das revisões documentais anteriores ainda não commitadas.

Panorama do inventário atual: 279 estados; 276 prontos, 3 em revalidação, nenhum exigindo implementação nova registrada. Implementação existente 100%; pronto 98,9%. Essa contagem de telas existentes não certifica ausência de bugs ou homologação integrada do retorno novo do QA. O Login foi recolocado em revalidação por faltar reprodução integral do cenário relatado.

## Publicação bloqueada, versão atual preservada

A instalação limpa com `cross-spawn` 7.1.2 passou: 572 testes, lint, build e auditoria (0 altos/críticos). A [segunda execução](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/47130806794) confirmou esses checks, mas falhou no Upload release: `mkdir .../releases/ef9c3b5...: Permission denied`. A ativação não ocorreu; não afirmar que a correção de sessão está em homologação.

Inspeção somente leitura confirmou que a versão atual é a release manual `qa-20261127-backend-1501c6a4cf23`, documentada na evidência de 27/11. Permissões, proprietários e symlink não foram alterados. Antes de ativar um build da branch, reconciliar a fonte dessa release com as alterações locais já existentes, para preservar as correções publicadas. Depois, reparar a permissão restrita do deploy e reexecutar a publicação, sem desativar a auditoria.

O usuário não sabe qual e-mail originou o relato do QA. O cenário exato continua explicitamente sem reprodução, sem bloquear a correção e os testes automatizados já concluídos.

## Complemento — bloqueio da etapa 5 reproduzido com três contas fictícias

Sem a senha da conta original, o usuário autorizou três aliases de teste e forneceu os códigos de confirmação. As contas Não PEP, PEP titular e Familiar PEP foram criadas e confirmadas. Perfil pessoal/profissional/financeiro e PEP gravados pelas integrações existentes, com dados fictícios. A consulta documental respondeu 403 ProfileIncomplete antes do endereço nas três, e 200 depois do endereço fictício nas três, preservando a resposta PEP. O endereço criado no teste foi resetado sob guarda exata para restaurar o cenário inicial.

A mesma tela vazia do relato foi reproduzida em HML no navegador com a conta Não PEP. A causa controlada é do fluxo de front: ele exigia a consulta documental antes de exibir o endereço necessário para liberar essa consulta. Não registrar esse 403 esperado como novo defeito de API nem afirmar que a própria declaração PEP impede o avanço.

A correção no worktree permite renderizar o formulário somente nessa condição estruturada e confere o overview após salvar o endereço, antes de upload/reuso. Nos demais erros, mantém bloqueio com Voltar disponível e mensagem sem culpar o país por qualquer falha. As três contas abriram a etapa 5 corrigida no navegador local e voltaram à etapa 4 com as respostas e detalhes PEP preservados. Na conta Não PEP também foram conferidos Continuar da etapa 4 e validação impeditiva quando faltam arquivos.

588 testes, lint, build e diff dos arquivos afetados aprovados. Sem upload, envio final ou aceite de termos. Sessão envelhecida real e demais países não foram validados. Fonte ajustada localmente, patch específico em evidências; sem publicação pelo bloqueio descrito acima e sem incorporar alterações locais alheias num commit de código. [Resultados e capturas](evidence/qa-2026-12-03-pep-registration/results.json).

Panorama após registrar a revalidação do frame Brasil: **279 estados, 275 prontos, 4 em revalidação e 0 em implementação nova registrada; implementação existente 100%, prontos 98,6%**. Não equivale à correção/homologação de todos os apontamentos recentes.

## Atualização final — publicação concluída em 03/12/2026

O bloqueio de deploy descrito acima foi resolvido. Reparado acesso do grupo deploy somente na pasta de releases, sem operação recursiva. Os 792 arquivos da base recompilada foram comparados por caminho e SHA256 e eram idênticos à release manual anterior. Essa base de código foi reconciliada no Git sem perder alterações publicadas; commit da correção: `01139a40579d46601f6fb3db798c76773059d9e7`.

[CI concluída com sucesso](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/47136619093): instalação limpa, auditoria ativa, 588 testes, lint, build, upload e ativação. Symlink e HTML público conferidos com o hash do build validado. Release anterior preservada.

Reteste publicado nas três contas PEP: formulário de etapa5 disponível; Voltar retorna à etapa4 com seleção e dados de PEP restaurados. Na Não PEP, Continuar da etapa4 voltou à etapa5 e, após Sair e novo login em `/login` sem `next`, o cadastro retomou automaticamente etapa5 com os botões disponíveis. Sem envio de arquivos, envio final ou aceite de termos. A sessão envelhecida da conta original e todos os países continuam fora desta validação.

[Proveniência, capturas e limites finais](evidence/qa-2026-12-03-portal-deploy/results.json). Panorama mantido: 279 estados, 275 prontos, 4 em revalidação, 0 itens de implementação nova registrados; implementação existente 100%, prontos 98,6%. Esses números não significam que todos os novos apontamentos do QA foram homologados.

## Feedback de espera do cadastro — publicado em 03/12/2026

A pedido do usuário, adicionado o carregamento existente do Quasar durante consultas, gravações e transições do cadastro. Mensagens por operação (Carregando cadastro, Carregando seus dados, Salvando seus dados, confirmação/abertura da conta), sem novos campos ou ações. Escopo restrito ao cadastro; grupos e tokens independentes impedem um callback antigo de fechar a espera de outra operação. Finally/desmontagem liberam o feedback após erro ou saída.

Commit `75eb45f1fbc6a20a9fe12970da6f50c6c46df09e`. [CI e publicação concluídas](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/47140694483), com 594 testes, lint/build e auditoria aprovados. HTML público, servidor e build com o mesmo hash. Reteste publicado em aba própria: Voltar da etapa6 exibiu overlay durante a espera; etapa5 abriu e o overlay saiu, com botão Voltar habilitado. Aba original do usuário não foi recarregada nem alterada, para preservar seu preenchimento.

[Evidências e limites](evidence/qa-2026-12-03-registration-loading/results.json). Sem reenviar arquivos, criar outra conta ou aceitar termos nesta rodada. Status do inventário mantidos: 279 estados; 275 prontos, 4 em revalidação e 0 sem implementação registrada. Implementação existente 100%, sem homologação integral concluída.
