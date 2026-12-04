## Reteste posterior — aprovação concluída

[RG fictício aprovado e edição cadastral liberada](QA-2026-12-04-APROVACAO-CADASTRO.md). Substitui o estado pendente/UnderReview abaixo; conteúdo anterior preservado como evidência da etapa de envio.

# Cadastro do novo alias — teste publicado — 04/12/2026

[Evidências sanitizadas](evidence/qa-2026-12-04-full-registration/results.json).

Conta fictícia `qa-duplo-04`, em https://hml.strategyanalytics.com.br/. O cadastro chegou ao envio final, com consentimentos autorizados expressamente pelo usuário. API confirmou `UnderReview`, `profileEditingLocked=true`, e-mail/celular verificados, perfil/preferências completos e nível 1. Nenhum campo, ação ou layout foi acrescentado.

| Cenário | Resultado |
| --- | --- |
| Criação e confirmação dupla | Conta criada pela API e códigos de e-mail/SMS confirmados na rodada anterior. Não foram repetidas criação pela UI pública nem entrega dos códigos neste teste. |
| Etapa 3 — Dados pessoais | Nome, nascimento, gênero, estado civil, nascimento/nacionalidade salvos; avanço para etapa 4. |
| Etapa 4 — Profissional, financeiro e PEP | Ocupação, empregador, rendas individual/familiar, patrimônio zero e PEP Não salvos. Consultas independentes confirmaram profissão e rendas 5.000/8.000. |
| Etapa 5 — Documento e endereço | Endereço fictício, número 100, filiação ausente, metadados de RG e PDF fictício enviados; avanço para etapa 6. Sem 403 documental após pré-requisitos completos. |
| Retomada dos documentos | Editar Endereço pela revisão reabriu etapa 5 com número 100, metadados e arquivo já enviado; Continuar retornou à revisão. Overview final: um documento pendente, sem duplicação nesse retorno. |
| Etapa 6 — Contatos de confiança | Declaração Não possuo contato de confiança persistiu na API e apareceu na revisão. |
| Retomada após sair e entrar | Logout pela configuração, novo login sem next e retorno à etapa 7; revisão e consentimentos ainda não assinalados preservados. |
| Etapa 7 — Termos e envio | Termos de Uso e Política de Privacidade 1.0 abertos; aceite autorizado registrado para ambos, declaração confirmada e envio concluído. Cookies/marketing seguem Pending, sem aceite facultativo. |
| Pós-envio | Tela Cadastro enviado para análise confirmada. Perfil completo exibe aviso de análise e cinco botões Editar desabilitados, coerentes com o bloqueio da API. |
| Home | Acesso pela ação existente da tela de enviado; quatro valores R$ 0,00, sem PreferencesRequired. Comunicação exige nível 2; Empréstimos exige nível 3. |

## Preparação da massa e limites

Esta conta havia sido criada diretamente pela API, sem escolha de residência na etapa 1 nem checkpoint local. O primeiro login abriu a Home com PreferencesRequired. O nome inicial continha dígitos e foi recusado por `customers.name_invalid_characters`; o nome legal foi corrigido para um nome fictício com letras, pela rota existente do Admin. Não é falha nova da API.

A residência também estava ausente na massa: a etapa 5 informou que o país precisava estar definido, antes de enviar endereço/arquivo. Foi definido Brasil pelo PATCH existente de preferências; a API confirmou BRL/USD automáticos. Os dados e documentos foram preenchidos e enviados pelo navegador depois dessa preparação. Portanto, o resultado comprova o percurso publicado das etapas 3–7, retomada e envio, mas não uma nova criação integral das etapas 1–7 exclusivamente pela UI pública.

Nenhum bloqueio HTTP permaneceu no percurso depois de corrigida a massa. `DocumentLevelInsufficient` permanece no status com nível 1 e documento pendente: não bloqueou envio nem Home e não é erro deste cadastro. Aprovação, reprovação e desbloqueio pós-análise não foram executados nesta rodada; o documento fica pendente para análise administrativa.

Sem mudança de produto ou novo deploy: teste feito na release Cliente `4d5e890` já publicada. Não foi promovida homologação global nem reexecutada toda a suíte por alteração somente documental.

## Panorama

292 telas/estados: 291 prontos no frontend, 1 aguardando revalidação do designer e 0 ajustes de implementação identificados. Implementação existente 100%; prontos 99,7%. A pendência visual do frame 1:54617 e as 13 superfícies sem referência vinculada permanecem separadas; este teste não as encerra.
