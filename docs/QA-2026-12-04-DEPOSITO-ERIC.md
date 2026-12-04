# Depósito do Éric, documentos e moeda — reteste de 04/12/2026

[Evidências sanitizadas](evidence/qa-2026-12-04-deposit-retest/results.json). Ambientes publicados e backend de homologação; valores/arquivos fictícios. Substitui, para estes cenários, os bloqueios de moeda das duas contas antigas do Éric e definição de role.

| Cenário | Resultado comprovado |
| --- | --- |
| Contas do Éric | As duas contas ativas retornaram currencyId preenchido e currencyIsoCode BRL. |
| Depósito com comprovante pelo Admin | REQ-2026-B2E1ACAD, R$ 0,01: PDF fictício enviado e vinculado na criação; PendingValidation. |
| Validação pelo front | Validada com a confirmação administrativa existente. |
| Separação de responsabilidades | Criador não recebe Approve/Execute. Tentativa controlada respondeu 409 transaction.segregation_of_duties. Não é bug de botão nem pendência do backend. |
| Aprovação e execução pelo front | Segundo administrador autorizado entrou, aprovou e executou com senha. Tela Processada, API Completed, uma execução. |
| Crédito | Ledger com débito/crédito de R$ 0,01 e saldo Free/BRL do cliente acrescido exatamente de R$ 0,01. Não houve repetição da execução. |
| Vínculo avulso pelo modal publicado | REQ-2026-9544121A: criado AwaitingReceipt; upload pelo modal Anexar Documento e vínculo Receipt mudaram para PendingValidation. Toast Comprovante anexado e ação Validar disponíveis. |
| Papéis por API real | SupportingDocument e execution_proof aceitos com arquivos distintos; mantiveram AwaitingReceipt. Receipt aceito e mudou para PendingValidation. Roles normalizados nas consultas. Sem seletor de papel novo no layout. |
| Validação sem Receipt | 409 transaction.receipt_required, mesmo existindo SupportingDocument. |
| Entradas inválidas | Role inválido, documentId ausente e descrição acima de 500 retornaram seus três códigos 400. Documento já vinculado retornou 409 already_linked; transação cancelada retornou 409 transaction.closed. Não reutilizar o mesmo documentId para simular três documentos diferentes. |
| Moeda divergente | USD na conta BRL retornou 409 transaction.bank_account_currency_mismatch; nenhuma solicitação criada por essa tentativa. No formulário publicado, contas são filtradas pela moeda escolhida. |
| Edição bancária no publicado | Alterado somente o tipo da BRB, salvo, reaberto com BRL preservado, e restaurado Conta corrente. GET final confirmou os dois currencyId BRL intactos. |
| Limpeza | Três solicitações auxiliares de vínculo canceladas com motivo, sem execução nem impacto no saldo. O depósito concluído de R$ 0,01 permanece no histórico e no saldo fictício, sem apagar registros. |

## Correções de frontend

O modal de vínculo ainda lançava indisponível sem chamar a API. Agora reutiliza o upload de comprovante, vincula com Receipt, limita a descrição existente a 500 caracteres e atualiza detalhe/listas após sucesso. Falhas preservam arquivo/descrição e usam mensagens dos códigos da API. Nenhum campo, ação ou seletor de role novo.

Na edição bancária embutida, a regra retornava o UUID da conta ao Quasar, que o tratava como mensagem de erro e impedia o PATCH. Corrigida para retornar booleano. O payload completo existente mantém currencyId obtido no detalhe; isso passou em teste do componente e reteste real no publicado. Valores bancários não foram substituídos por máscaras.

## Publicação e checks

Commits 930bad2 (correções), 5f7a2c9 (dependências dos testes) e 5539450 (cross-spawn 7.1.2 no lockfile). Branch codex/qa-eric-2026-12-04 enviada ao remoto. Release isolada `qa-20261204-deposit-5539450`, sem incorporar alterações locais externas.

494 testes da fonte limpa aprovaram, além de lint, build e auditoria. Os 19 testes focados aprovaram. A auditoria inicialmente bloqueou cross-spawn; o lockfile foi atualizado, mantendo a política ativa: zero altas/críticas e nenhuma vulnerabilidade bloqueante. O código de produto da revisão 5539450 é idêntico ao build validado de 5f7a2c9; somente o lockfile mudou, fixando a mesma versão 7.1.2 já instalada/usada nos checks.

SHA256 do HTML local, da release e público idêntico: `57a949d972a8941f1e6630ffa9a065dd2ccdcd058109221c53d02e3265aed9ca`. Reteste de vínculo e edição bancária realizado depois da publicação; aprovação/execução também na versão publicada.

## Pendências e limites

Nenhum bloqueio permanece nos três fluxos solicitados. Não é necessário pedir ao backend outra alteração de role ou das duas moedas do Éric. Outras contas antigas sem moeda não foram corrigidas: exigem decisão do valor correto e envio do corpo completo com currencyId. O front não presume BRL.

Não foram retestados todos os clientes, todos os papéis em cada status, documentos de outro proprietário ou saques/transferências neste lote. As verificações HTTP extras de roles foram feitas pela API; não há seletor extra no Figma/produto. Não declarar homologação global por esse reteste.

Panorama: 292 telas/estados, 291 prontos no frontend, 1 aguardando designer, 0 ajustes de implementação identificados. Implementação existente 100%; prontos 99,7%. Frame 1:54617 e 13 superfícies sem referência continuam separados.
