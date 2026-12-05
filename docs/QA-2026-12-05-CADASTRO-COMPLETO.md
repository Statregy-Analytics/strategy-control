# Cadastro completo — qa-celular-05 — 05/12/2026

[Evidências sanitizadas](evidence/qa-2026-12-05-full-registration/results.json).

**Estado atual após reteste posterior: RG aprovado e cadastro Approved, com profileEditingLocked=false.** [Aprovação e edição persistente comprovadas](QA-2026-12-05-APROVACAO-RG.md). Os resultados UnderReview/bloqueio abaixo registram o estado imediatamente após o envio; permanecem como histórico da transição. Aceites1.0 Accepted e declaração preservados. Nenhum bloqueio remanescente no percurso testado.

## Resultado por etapa

| Etapa/cenário | Resultado |
| --- | --- |
| 1–2 — criação e confirmação | Criação pela UI pública, número autorizado e dois códigos reais confirmados na rodada anterior. Nome fictício apenas com letras; não foi recriada a conta. |
| 3 — Dados pessoais | Nascimento fictício, gênero, estado civil, nacionalidade, país/cidade de nascimento salvos pelo front. |
| 4 — Atividade e PEP | Ocupação e empregador fictícios, rendas 5.000/8.000, bens zero e PEP Não salvos; consultas reais confirmaram os valores. |
| 5 — Endereço/documento | RG/PDF fictício, CPF sintético, filiação ausente e endereço fictício com número 105 salvos. Overview: um documento pendente. |
| Recuperação de residência | Reproduzida ausência do país após recuperação da confirmação. Brasil novamente selecionado na etapa 1 existente, sem Criar conta. Front recuperou a escolha após recarga e fez PATCH das preferências ao continuar a etapa 5. API confirmou país BR, moedas automáticas BRL/USD, perfil/preferências completos e nível 1. Não houve preparação externa por API/Admin. |
| Recarga direta da etapa 5 | Reproduzido TypeError uploadMode com draft indefinido. Inicialização corrigida; versão publicada reabriu o formulário com Voltar, sem exceção na abertura. |
| 6 — Contatos | Declaração Não possuo contato de confiança salva e restaurada na revisão. |
| Retomada dos documentos | Editar Endereço pela revisão restaurou número 105 e Arquivo enviado. Continuar voltou à revisão sem novo arquivo; contagem final permanece um documento. |
| Logout/login | Saída pelo Perfil Resumido e login sem next retornaram à etapa 7, com os dados preenchidos e os dois aceites desmarcados. |
| 7 — Revisão e envio | Aceites 1.0 e declaração confirmados após autorização; Enviar cadastro passou. Tela Cadastro enviado para análise e API UnderReview confirmados. |
| Home após envio | A ação existente abriu a Home com quatro valores R$ 0,00, Comunicação bloqueada até nível 2 e Empréstimos até nível 3. Sem PreferencesRequired. |
| Bloqueio no Cliente | Perfil exibiu aviso de análise e cinco botões Editar desabilitados. |
| Bloqueio no servidor | PATCH com a mesma data de nascimento fictícia foi recusado409 onboarding.profile_locked_under_review; nenhuma alteração feita. |

## Correções publicadas

1. **Escolha de residência:** checkpoint mínimo por conta em sessionStorage da aba, com escolha e validade de 24 horas. Não contém senha, código, token, CPF ou documento; chave vinculada ao e-mail normalizado. Recuperação exige correspondência com o contato principal autenticado. Não usa país de nascimento nem presume Brasil para gravação. O país existente na API tem prioridade e o checkpoint é removido quando o país está gravado. Opções regionais sem país específico continuam sem conversão presumida.
2. **Gravação:** etapas 3–5 recuperam a escolha antes das demais escritas, enviam apenas countryId pelo serviço existente, consultam novamente o perfil e preservam moedas/fuso/tema. A API preenche BRL/USD automaticamente. Erros continuam independentes; nenhum campo/ação novo foi adicionado.
3. **Inicialização documental:** recarga com país ausente inicializa o draft da variação exibida em vez de montar o componente com undefined. A apresentação padrão não é usada para inventar countryId; upload continua protegido até existir país.

Os demais campos da etapa 1 permanecem apenas em memória, conforme a entrega b594192. Só o checkpoint mínimo de residência passou a sobreviver à recarga da aba; isso não promete persistência de todos os campos ou arquivos ainda não enviados.

## Qualidade e publicação

Commits Cliente67a7903 e74dd5b1 em main. [CI final aprovada](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/47529557777): instalação, auditoria, lint,615 testes, build, upload e ativação.35 testes focados também passaram. Fontes alterados com diff-check limpo. Mudanças externas em PRODUCT.md e docs/MILESTONE-3-INTEGRATION.md preservadas.

Release `/data/strategy-v2/releases/74dd5b11ef1a6ec8ad14a662b92f67c3cf112d1b`. SHA256 do HTML local/servidor/público idêntico: `737b1f3091ca5cef16d0f79435c7b32e3e8ef338c4309e8b6168bd0842b60a97`.

Sem bloqueio HTTP novo após as correções. O 403 documental anterior a completar endereço/perfil faz parte da pré-condição e não foi mascarado como sucesso. Envio final, tela enviada, bloqueio pós-envio no Cliente/servidor e Home após submissão passaram para este alias Brasil. RG permanece pendente: aprovação/reprovação administrativa não executadas neste lote. Cookies e marketing continuam Pending, sem aceite facultativo. Não equivale à aprovação cadastral pelo Admin nem a teste de todos os países.

Encerramento do envio: nenhum código ou layout adicional foi alterado; teste feito na publicação74dd5b1 existente. Não houve novo deploy nem repetição de615 testes/lint/build por alteração somente documental. Evidências anteriores de qualidade/publicação permanecem vinculadas acima.

Panorama preservado:292 telas/estados,291 prontos no frontend,1 aguardando designer,0 ajustes de implementação identificados após as correções. Implementação existente100%, prontos99,7%; não é homologação integral.
