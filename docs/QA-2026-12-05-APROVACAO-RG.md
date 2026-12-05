# Aprovação de RG e edição do perfil — qa-celular-05 — 05/12/2026

[Evidências sanitizadas](evidence/qa-2026-12-05-rg-approval/results.json). Teste nos aplicativos publicados, com o RG/PDF explicitamente fictício do cadastro anterior. Nenhum documento real foi aprovado.

| Cenário | Resultado comprovado |
| --- | --- |
| Estado anterior | Cadastro UnderReview, edição bloqueada na UI e PATCH recusado409, conforme relatório do envio. Admin com 0 aprovados/1 pendente. |
| Aprovação no Admin | Ficha Teste Cadastro Celular; Aprovar executado no único RG pendente. Card atualizou para 1 aprovado/0 pendentes. |
| API | RG Approved; onboarding.submission.status=Approved e profileEditingLocked=false. E-mail/celular verificados, perfil/preferências completos, nível1. |
| Mesma sessão do Cliente | Após recarregar a aba do perfil que estava aberta antes da aprovação, aviso de análise saiu. Editar habilitado em Dados Básicos, Localização, Atividade Trabalhista e Contatos de Confiança. |
| Salvamento real | Localização abriu em edição; Salvar inicialmente desabilitado, habilitado após alterar somente Complemento. Salvamento passou e texto novo permaneceu após recarregar a página. |
| Restauração | Complemento original restaurado pela mesma UI. GET profile confirmou line2 original e número105 preservado. |
| Documento aprovado | Editar Documentos segue desabilitado; allowedActions do RG aprovado contém apenas Download. É proteção do documento aprovado, separada do bloqueio geral cadastral. |

Nenhuma falha de frontend ou bloqueio HTTP demonstrado neste fluxo. Nenhuma alteração de campos, ações, layout ou código foi necessária; portanto, sem novo deploy. Teste feito sobre Cliente74dd5b1 e Admin5539450 já publicados. Não foi repetida toda a suíte por mudança somente documental; checks anteriores continuam vinculados aos relatórios de publicação.

Não foi demonstrada atualização automática de uma aba sem consulta: a liberação foi conferida após recarregar a mesma sessão, sem novo login. Foi editado um campo de Localização; não declarar reteste campo a campo de todas as seções nem reprovação/reenvio neste lote. Nível1 é coerente com os dados da conta; aprovação de um RG não concede nível2.

Panorama preservado:292 telas/estados,291 prontos no frontend,1 aguardando designer,0 ajustes de implementação identificados. Implementação existente100%, prontos99,7%; não equivale à homologação global.
