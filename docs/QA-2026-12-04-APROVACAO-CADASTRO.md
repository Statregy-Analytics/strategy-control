# Aprovação documental e desbloqueio — qa-duplo-04 — 04/12/2026

[Evidências sanitizadas](evidence/qa-2026-12-04-document-approval/results.json). Teste executado nos dois aplicativos publicados, com o RG/PDF fictício do cadastro anterior. Nenhum documento pessoal real usado.

| Cenário | Resultado |
| --- | --- |
| Admin: ficha do alias | Cliente Teste Cadastro Duplo localizado; um documento pendente antes da análise. |
| Admin: aprovar | Ação Aprovar executada no RG existente. Contagem atualizada para 1 Aprovado e 0 Pendentes. |
| API documental | Overview confirma RG Approved, um documento aprovado, nenhum pendente/rejeitado. |
| API onboarding | submission.status=Approved e profileEditingLocked=false. Perfil e preferências continuam completos; e-mail/celular verificados. |
| Área do Cliente: perfil | Após login e consulta do perfil publicado, aviso de análise não aparece. Editar habilitado em Dados Básicos, Localização, Atividade Trabalhista e Contatos de Confiança. |
| Edição e persistência | Localização abriu como formulário. Salvar inicialmente desabilitado; alteração fictícia do complemento habilitou Salvar. Valor salvo apareceu após recarregar a página. |
| Restauração | Complemento original restaurado pela mesma UI; GET do perfil confirmou line2 original. |
| Documento aprovado | Editar documental permanece desabilitado; a API permite apenas Download para o RG aprovado. Comportamento distinto do bloqueio cadastral, coerente com allowedActions. |

Nenhuma falha de frontend ou bloqueio HTTP encontrado neste percurso. Não houve mudança no código, layout, campos ou ações, nem necessidade de novo deploy. Teste na publicação existente; não foi necessário repetir lint/build/suíte por alteração somente de documentação.

Nível permanece 1 e primaryBlockingCode=DocumentLevelInsufficient para funcionalidades de nível superior. A aprovação de um RG não equivale aos cinco documentos exigidos para nível 2; isso não impediu a liberação cadastral. Não alterar essa regra para simular nível superior.

Limites: a sessão anterior do Cliente não estava disponível no início desta rodada; liberação verificada após novo login e consultas reais, sem afirmar atualização automática de uma aba já aberta. Foi testado salvamento de Localização; não foi repetida edição de todos os campos das demais seções, nem reprovação/reenvio neste lote.

Panorama preservado: 292 telas/estados, 291 prontos no frontend, 1 aguardando revalidação do designer e 0 ajustes de implementação identificados. Implementação existente 100%, prontos 99,7%, sem declarar homologação global.
