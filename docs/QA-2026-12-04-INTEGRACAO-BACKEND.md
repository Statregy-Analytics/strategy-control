## Reteste posterior — depósito e roles encerrados

[Depósito do Éric concluído e documentos retestados](QA-2026-12-04-DEPOSITO-ERIC.md). Substitui as pendências de depósito/contas do Éric e valores de role abaixo. Outras contas antigas sem moeda continuam fora deste reteste.

## Reteste posterior do cadastro

[Cadastro do novo alias concluído até análise](QA-2026-12-04-CADASTRO-COMPLETO.md). Substitui a pendência de conclusão das etapas 3–7 e nível final abaixo para essa massa; não transforma a criação anterior via API em criação pela UI pública.

# Integração da devolutiva do backend — 04/12/2026

[Resultados sanitizados](evidence/qa-2026-12-04-backend-update/results.json). Esta seção substitui, para os cenários retestados, as dependências de cadastro/temas/arquivos/mercados descritas na primeira rodada de04/12. Não altera a aprovação das telas do cliente nem adiciona campos ou ações de negócio.

| Entrega | Frontend e resultado | Limites |
| --- | --- | --- |
| Cadastro com celular | phoneNumber enviado no registro. code e phoneCode confirmados juntos em auth/email/confirm, sem autenticar entre os dois códigos. Reenvio único dos dois canais; contador usa retryAfterSeconds da API. Confirmação legada reutiliza o componente aprovado de dois códigos. | Conta fictícia nova criada pela API sem aceite de termos; confirmação real pelo navegador local9010 contra homologação passou com códigos do usuário. emailConfirmed=true e phoneVerified=true em onboarding/status e summary. Cadastro completo/nível final não retestado. |
| Arquivos antes de salvar | Modal envia apenas file para staged-files; stagedFileId entra em files do POST/PUT de rascunho. Visualizar, trocar/remover e idempotência preservados. | HTTP201 no estágio e no rascunho; arquivo anexado. Navegador publicado enviou e vinculou outro PDF ao mesmo rascunho; não criou outro contrato. |
| Pendências | GET pending-items alimenta aviso amarelo e orientação por card/campo, com mensagens locais seguras. Aviso dos opcionais acompanha a contagem atual dos arquivos/ativos; missingOptional fica disponível no recurso consultado. | Corrigida limpeza indiscriminada das pendências: alterar conjunto não apaga erro da composição. Hotfix publicado e retestado. Rascunho salva com pendências. |
| Conjuntos |12 mercados/bolsas da API, criação com regionIds, contagens e datas reais, aplicar com marketSetId. |201 para combinação nova;200 para mesma combinação invertida, mesmo ID e nome preservado. Navegador confirmou conjunto único,2 mercados/5 bolsas e salvamento no rascunho. Ativos aguardam planilhas de cada bolsa. |
| Comprovante | Resolução por código COMPROVANTE_BANCARIO, sem substituir tipo por renda/residência. PDF/PNG/JPEG e visualizador existentes. | Upload fictício real201 e ID retornado. Depósito completo não enviado: as duas contas antigas ativas do Éric têm moeda nula. |
| Perfil e sessão | PATCH do perfil com Email e MobilePhone principais juntos passou200. Alteração do nome de login pelo Admin apareceu em auth/me com o mesmo token; valor restaurado. | Nome legal do cliente e nome de login continuam distintos; não foram convertidos entre si. E-mail de login não foi trocado neste teste. |
| Banco | Agência4 dígitos, conta numérica, dígito opcional número/X e limite conjunto13. Mensagens dos novos códigos da API traduzidas. Corrigido também o serviço do cliente que descartava currencyId antes do HTTP; ausência do campo não limpa uma moeda existente. | Navegador publicado rejeitou3 dígitos/14 caracteres; aceitou formatos sem dígito e com X sem gravar. Dois testes do serviço real de payload impedem regressão da moeda e envio indevido de titularidade. |
| Temas | Catálogo real Horizonte/Grafite/Aurora habilita a composição existente nos dois projetos. Sem conversão Light/Dark/System. | Os três valores foram salvos/consultados200 pela API e o original restaurado. No portal publicado, Grafite persistiu após reload; Horizonte original restaurado. |

## Publicação e qualidade

Admin:903097e +11ac6d0 na branch codex/qa-eric-2026-12-04; release manual `qa-20261204-api-11ac6d0`, preservando base anterior e alterações externas.510 testes, lint, build e auditoria aprovados. HTML do build/servidor/público idêntico.

Cliente:1388343 (confirmação conjunta),0b8de46 (validações bancárias),4d5e890 (moeda no payload).607 testes, lint/build e auditoria aprovados localmente. [CI da versão final](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/47368274499): aprovada,607 testes/lint/build/auditoria. Build local, servidor e HTML público com SHA256 idêntico `c1db97168ec27155f14aa4df8818fc6eff66741764dfb5520734bf5e6b11abfb`. Nenhuma proteção de auditoria foi desativada.

Porta local: processo antigo do Admin estava ouvindo8080 sem responder. Reiniciado somente esse processo; `http://localhost:8080/` respondeu200.8081 livre e9010 preservada. A distribuição Ubuntu não foi reiniciada.

## O que permanece separado

- **Dados controlados:** as duas contas ativas antigas do Éric retornam currencyId/currencyIsoCode nulos. É necessário definir a moeda correta desses registros para completar o depósito por elas; o front não presume BRL. Não foi registrado como bug de consulta/mapeamento.
- **Dados do backend:** conjuntos não trazem ativos até carregar as planilhas das bolsas. Criar, reutilizar e aplicar o conjunto já está integrado.
- **Contrato HTTP anterior, não retestado:** role do vínculo avulso de documento de transação segue sem valores especificados no Swagger. É fluxo separado do comprovante do depósito, cujo upload201 passou; não declarar indisponibilidade da API por falta desse reteste.
- **Designer:** frame1:54617 dos documentos de imóvel; manter tela aprovada até resolver imagem/grupos.
- **Sem homologação integral nesta rodada:** conclusão das sete etapas/Nível1 final do novo alias, criação bancária com moeda conhecida, depósito completo e409 do servidor para moeda divergente. Testes de formato/controle e upload isolado não equivalem a esses cenários concluídos.

## Panorama

292 telas/estados:291 prontos no frontend,1 em revalidação por designer,0 ajustes de implementação identificados. Implementação existente100%; prontos99,7%. Não é homologação integrada100%.13 superfícies sem referência vinculada continuam no registro para avaliação de Éric; nenhuma nova tela independente sem referência foi criada.


Encerramento: Admin11ac6d0 e Cliente4d5e890 publicados e conferidos. Os testes de formulário bancário foram realizados no publicado0b8de46; a última correção4d5e890 é do transporte currencyId, validada pelos2 testes do serviço real e pelo hash publicado. Não foi criada conta bancária nem concluído depósito para tentar contornar os dados legados sem moeda. O bloqueio customers.single_primary_contact de03/12 foi encerrado pelo PATCH200 com os dois contatos principais neste reteste.
