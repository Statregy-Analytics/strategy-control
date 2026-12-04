# Éric — correções frontend de 04/12/2026

Escopo: itens 6, 7, 63, 113, 115, 149, 151 e 156 do anexo recebido. Referências recuperadas diretamente do Figma. Sem novos campos ou ações além dos desenhos. [Evidências e limites](evidence/qa-2026-12-04-eric/results.json).

## Entrega e testes

| Item | Implementação e verificação | Limite integrado |
| --- | --- | --- |
| 6 | Comunicados abaixo do nível2 com fundo desfocado, card de bloqueio, Voltar e Desbloquear→Documentação. Referência208:27698; teste local e no publicado. | Nenhuma consulta de comunicados é feita enquanto o nível não autoriza. |
| 7 | Celular obrigatório ao lado do e-mail, validação internacional, dois códigos, destinos mascarados, reenvio de1min, erro recuperável e limpeza em saída. Desktop e390px; confirmação controlada e regressões automatizadas. | API não aceita celular na criação nem solicita SMS sem sessão. Hoje SMS vem após confirmar e-mail/autenticar; simultaneidade anônima e persistência inicial dependem do backend. Não houve novo SMS real neste lote. |
| 63 | Cliente detalhado, todas as contas ativas com moeda, incompatibilidade bloqueia envio, PDF/PNG/JPEG com seleção/visualizar/trocar, erro8px abaixo do último campo. Fluxos controlados. | Catálogo sem tipo Comprovante Bancário; role do anexo transacional indefinido. Upload bancário real não concluído. Conteúdo PDF renderizado e reaberto no modal existente; teste publicado concluído no complemento abaixo. |
| 113 | Horizonte, Grafite e Aurora, fundos reutilizados nos dois apps, nome dentro e seleção com borda/check. | API ainda cataloga Light/Dark/System. Não houve conversão indevida; escolhas sem suporte ficam indisponíveis e não são gravadas falsamente. |
| 115 | Modal500px glass, título20px, moeda primeiro, controles/máscaras conforme referência. Teste de abertura e digitação controlada. | Sem nova escrita bancária neste lote; validação negativa do servidor não afirmada como aprovada. |
| 149 | Pendências vermelhas ao criar/amarelas no rascunho, indicação por campo/card, confirmação de universo/documentos opcionais, seleção de arquivo antes do contrato, tipos e visualizar/trocar/remover reutilizados. | Arquivo fica explicitamente preparado localmente e é enviado pela rota existente após obter ID do rascunho. Não simula upload antes de existir contrato. |
| 151 | Moeda e capital com44px e mesmos limites verticais, medidos no navegador. | Sem bloqueio visual restante identificado. |
| 156 | Toolbar10px/ícones16px/gaps8px,12 mercados e contagem de bolsas, filtro/ordenação/deduplicação no componente. Seleção e callback controlado testados. | API só lista B3; não aceita composição do conjunto/último uso. Criação ampliada não habilitada em produção sem contrato HTTP. |

### Contrato fictício com API real

Criado contrato `7b006bca-3079-4cbf-ab03-1d0916f9e910`, identificado como FICTÍCIO SEM VALIDADE, capital R$1, origem CONTRACT_VALUE, sem universo de ativos e sem documentos. Rascunho201. Primeira finalização400 `contract.strategic_composition_required`; preenchidos os três percentuais existentes100/0/0, salvamento200 e finalização200, estado Created. Carteiras idênticas antes/depois; nenhuma operação de débito. O front agora associa esse retorno à composição e ao card correto. **A criação sem os dois grupos opcionais passou; não é bloqueio geral do backend.**

A ordem de upload depois do ID e antes da finalização, falha recuperável e repetição com o mesmo rascunho estão cobertas por teste automatizado. Upload real de documentos contratuais não foi repetido nesse contrato. Hotfix da composição retestado no navegador publicado; correções adicionais e resultados no complemento abaixo.

## Publicação

- Admin: commits788d1f9 e86eadf7, branch `codex/qa-eric-2026-12-04`; build validado publicado manualmente na base de runtime anterior, preservando alterações externas. Release inicial `qa-20261204-eric-86eadf7`, substituída no reteste por `qa-20261204-eric-34d5542`. HTML local, servidor e público com SHA256 idêntico; rollback anterior preservado.
- Cliente: commitf652777, [CI aprovada](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/47322767027); HTML público/servidor/build idênticos.
- Admin507 testes e Cliente605 testes, lint/build e auditoria de segurança aprovados. Auditoria permaneceu ativa. Diff dos arquivos desta entrega limpo; whitespace preexistente do Swagger/PRODUCT preservado.

## Dependências reais do backend

1. Celular no cadastro inicial, SMS antes de sessão e verificação conjunta exigida pelo servidor. Front não envia campo inexistente.
2. Catálogo/persistência das paletas Horizonte/Grafite/Aurora, sem mapear Light/Dark/System para fundos.
3. Tipo correto Comprovante Bancário e definição de role no vínculo de anexo transacional; não usar tipo de renda/residência no lugar.
4. Catálogo completo dos12 mercados e contrato de conjuntos com composição, contagem/último uso e identidade sem duplicatas.
5. Upload remoto anterior à existência do contrato só se a API fornecer fluxo específico. A preparação local com envio após rascunho está implementada.
6. Histórico separado: `customers.single_primary_contact` pós-SMS foi comprovado em03/12; não retestado em04/12. Não considerado corrigido por esta entrega.

Validação negativa de banco no servidor ainda precisa teste integrado; ausência de teste não foi registrada como bug de API. Obrigatoriedade da composição estratégica vem da API e foi atendida usando campos existentes.

## Designer e progresso

EC01 `1484:86740` foi excluído do denominador: é moldura agrupadora, conforme esclarecimento do Éric. MD06 segue contado. Entraram14 estados independentes fornecidos neste retorno; notas/títulos e o frame2095:281 já inventariado não foram duplicados.

**292 telas/estados:291 prontos no frontend;1 em revalidação por designer;0 ajustes de implementação identificados. Implementação existente100%; prontos99,7%.** Isso não significa homologação integrada100%. Estado restante `1:54617`: imagem/grupos de documentos de imóvel divergentes da tela já aprovada; preservada até decisão visual. [Inventário sem referência vinculada](FRONTEND-SEM-REFERENCIA-FIGMA.json):13 superfícies legadas/auxiliares para avaliação, fora do percentual Figma; nenhuma nova tela sem referência criada neste lote.

O checklist único é o índice atual; registros anteriores são históricos e não sobrepõem os resultados e limites desta seção.


## Complemento — testes finais no navegador publicado

**Os dois limites de navegador desta entrega estão encerrados.** Publicado commit34d5542 após507 testes, lint, build e auditoria aprovados. HTML público/build/servidor com SHA256 `87e852db2d5152c0ff2375f4f4875be1677196c56285d54b4a38339436ef7540`.

- [x] PDF: reproduzida ausência de abertura com popup/blob; corrigida a mesma ação Visualizar reutilizando PdfPreview e TitleCard em modal. PDF fictício renderizou Página1de1 e texto integral visível, com screenshot inspecionado. Fechar/reabrir passou e console sem erros/avisos. Sem novos campos ou ações de negócio.
- [x] Arquivo contratual preparado localmente: mesmo PDF renderizado em Visualizar antes de existir contrato; arquivo local removido ao final, sem upload remoto ou outro contrato criado por esse cenário.
- [x] Composição: reproduzida recusa real da API, modal opcional sobreposto e banner técnico persistente. Corrigido fechamento da confirmação ao terminar tentativa e removida mensagem técnica duplicada quando há orientação por campo.
- [x] Versão publicada: composição vazia→recusa da API→modal fechado, banner/card/campos corretos, texto em português. Preencher100/0/0 removeu erro e mensagem técnica; salvamento do mesmo rascunho passou com Contrato salvo.

Massa criada: rascunho fictício `1efb58cd-70c0-4681-81e0-21f5a5ef9bca`, valor atribuído de R$1, cliente QA PEP familiar. Permaneceu rascunho com composição100/0/0, sem finalização bem-sucedida ou movimentação financeira neste reteste. Não altera o resultado do contrato criado na rodada anterior.

Sem pendência de navegador restante para estes dois cenários. Upload bancário na API, SMS inicial, paletas e mercados continuam com os limites próprios descritos acima. O visualizador é reutilização da ação existente, não nova tela independente no inventário. Panorama preservado:292/291/1/0;100% de implementação existente,99,7% prontos; sem declaração de homologação integrada100%.
