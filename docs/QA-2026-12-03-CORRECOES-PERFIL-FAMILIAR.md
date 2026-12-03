# Correções e reteste do perfil PEP familiar — 03/12/2026

Correções publicadas no Admin e na Área do Cliente, reutilizando os controles e o layout existentes. Substitui o diagnóstico anterior quanto aos itens F1, F2, F3 e F5. Não certifica toda a aplicação ou a análise documental/compliance.

## Checklist desta rodada

- [x] **F1 — Admin:** contatos Archived não aparecem nem preenchem o editor. A substituição da coleção envia somente contatos ativos, evitando reativar telefones históricos ao alterar outro contato. Reabertura publicada: Celular e Telefone secundário “Não informado”.
- [x] **F2 — Cliente:** telefone secundário histórico removido da exibição e da composição do formulário/payload. Após recarregar o perfil publicado, os dois telefones permanecem “Não informado”.
- [x] **F3 — Relógio:** lê `timeZoneId` da API ao abrir; preferência explícita ganha do dispositivo. Null usa o fuso atual do aparelho. Atualizações confirmadas nas preferências atualizam o relógio sem recarga. Teste publicado: UTC 16:50; seleção de Brasília pelo cliente mudou para 13:51 na mesma página. Após restauração de automático, relógio 13:52 no aparelho consultado. O relógio usa fallback válido se receber identificador inválido; não salva fuso por efeito colateral.
- [x] **F5 — Campos pessoais:** gênero, estado civil, nacionalidades, país/cidade de nascimento e nomes dos pais editáveis no Admin existente. Consulta normaliza objetos de país para IDs, grava no PATCH existente, preserva a declaração PEP e limpa nomes com string vazia. CPF e metadados documentais mantiveram o comportamento anterior.
- [x] País e nacionalidades usam os catálogos reais; até três nacionalidades distintas, sem novos campos.
- [x] Salvar desabilitado sem mudanças; descarte limpo não escreve; campos e aparência revisados no navegador. Verificação de overflow horizontal negativa.
- [x] Dados pessoais originais e fuso automático restaurados; conferência independente nas APIs após o reteste. Telefones fictícios históricos continuam arquivados; nenhum contato ativo extra.
- [x] Auditoria de segurança mantida. A vulnerabilidade crítica transitiva de cross-spawn foi corrigida atualizando de 7.0.6 para 7.1.0 no lock do Admin.

## Reteste dos sete campos no publicado

| Campo | Exercício pelo formulário Admin | Persistência / Cliente |
| --- | --- | --- |
| Cidade de nascimento | Salvar individualmente e reabrir | Confirmada nas APIs e no perfil |
| Nome da mãe | Salvar individualmente e reabrir | Confirmada nas APIs e no perfil; limpeza também confirmada |
| Nome do pai | Salvar individualmente e reabrir | Confirmada nas APIs e no perfil; limpeza também confirmada |
| Gênero | Selecionar Outro e salvar | Confirmada nas APIs e no perfil |
| Estado civil | Selecionar Casado(a) e salvar | Confirmada nas APIs e no perfil |
| País de nascimento | Selecionar Austrália e salvar | Confirmada nas duas APIs; sem novo campo de leitura no Cliente |
| Nacionalidades | Acrescentar Austrália e salvar | Duas nacionalidades nas APIs e Brazil, Australia no Cliente (idioma en-US) |

A declaração de familiar PEP e seus detalhes permaneceram iguais ao original. Não foi efetuada análise/aprovação de compliance. O perfil desta conta está em análise e corretamente mantém o botão Editar do Cliente bloqueado; não foi aprovada documentação para contornar isso. Os cenários de montagem de payload do Cliente foram cobertos por testes automatizados, sem alegar gravação pelo editor bloqueado.

## Ainda dependem de decisão/contrato

- [ ] **F4 — Tema:** Light/Dark/System da API não define correspondência com Azul e vermelho, Cinza e preto e Aurora. Paleta atual preservada; não houve conversão inventada. Definir a correspondência/contrato antes da integração visual.
- [ ] **País:** mudança do país no endereço e país das preferências têm fontes distintas. Definir sincronização/regra de residência. Não é falha de gravação do endereço.
- [ ] **Nome de usuário:** sessão existente em `/auth/me` conserva o nome antigo até novo login. Confirmar atualização de projeção/claims ou estratégia de renovação. Não há nome fictício sendo acrescentado no front para mascarar a resposta.
- [ ] **Fuso automático:** API aceita string vazia para limpar; corpo do Admin já normaliza null para string vazia. Não foi acrescentada opção/ação de limpeza fora do desenho ao seletor que hoje não a oferece.

Metadados documentais, preferência de contato readonly e análise completa de compliance continuam com os limites registrados no [diagnóstico](QA-2026-12-03-EDICAO-PERFIL-FAMILIAR.md); não foram promovidos a aprovados nesta entrega.

## Publicação e verificações

Cliente: commit `abab0d2ac2b912702413d15d65bd85656309cf82`, [CI concluída](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/47156460850). Admin: release `qa-20261203-pep-9aacc06a`, ativada de forma atômica após testes/lint/build/auditoria; HTML público conferido por SHA256. Release anterior mantida para rollback.

O Admin possui base manual publicada com alterações anteriores ainda no worktree. Para preservar essa base e não publicar/reverter trabalho não relacionado via main, o patch desta tarefa foi registrado isoladamente na branch [codex/pep-profile-persistence](https://github.com/Statregy-Analytics/strategy-control/tree/codex/pep-profile-persistence), commit `9aacc06a0d50049348e81c223e563dd04cbd572a`. A publicação foi feita com o build validado da base atual mais este patch. A branch é registro do patch, não uma declaração de reconciliação de toda a base manual com main.

500 testes Admin e 596 Cliente aprovados; lint, build e auditoria aprovados nos dois projetos. Avisos de chunks grandes não impediram build. Correção compatível no guarda DEV das rotas locais permitiu rodar a suíte do Admin em Node sem mudar rotas de produção. Diff check dos arquivos desta entrega aprovado; whitespace anterior no snapshot Swagger permanece fora do escopo.

Detector visual executado: avisos consultivos em estilos preexistentes, sem CSS ou paleta novos nesta tarefa. As correções mantêm os componentes de formulário e o desenho existentes.

[Resultados sanitizados, reteste e restauração](evidence/qa-2026-12-03-profile-corrections/results.json).

## Panorama atualizado

279 telas/estados: **275 prontos**, **4 em revalidação**, **0 com implementação/ajustes pendentes no inventário**. Implementação existente: **100%**; prontos: **98,6%**. Essa contagem não encerra decisões de produto, dependências HTTP ou homologação integrada. Os dois estados reabertos no diagnóstico voltaram a prontos após as correções e evidências desta rodada.

Smoke repetido na revisão final (proteção para respostas nulas): contatos históricos ausentes nas duas telas, editor habilitado, Salvar desabilitado sem mudanças e descarte sem escrita. HTML público dos dois ambientes coincide com o build validado da revisão final.
