# Cadastro — celular e retorno à etapa 1 — 05/12/2026

[Evidências sanitizadas](evidence/qa-2026-12-05-registration-phone/results.json).

## Diagnóstico dos prints

- Número nacional sem + e código do país é recusado pela regra internacional existente. O formato internacional do primeiro print é válido na biblioteca usada, independentemente do país de residência escolhido.
- Reproduzido erro de frontend: após enviar telefone inválido, corrigir o valor mantinha a mensagem vermelha antiga até submeter novamente. A captura com +55 pode corresponder a esse estado; não prova recusa do número válido pela API.
- O toast genérico de criação vem do tratamento de falha HTTP. Não foi possível determinar a resposta histórica desse caso a partir da imagem. Não reproduzido com o destinatário autorizado; não foi classificado como novo bug do backend.
- Novo relato do usuário reproduzido: Voltar da confirmação recriava o formulário vazio. Corrigida retenção dos campos da etapa 1 em memória durante navegação na mesma aba; senha e confirmação limpas na desmontagem. Não grava dados/credenciais em localStorage/sessionStorage e não promete retomada após recarga completa ou fechamento da aba.

## Testes reais publicados

| Cenário | Resultado |
| --- | --- |
| Destinatário autorizado | Número do usuário terminado em 5387, formato internacional com +55, aceito pelo formulário. Não foi enviado SMS ao número do print. |
| Criação pela UI pública | Novo alias qa-celular-05 criado com nome fictício, Brasil e aceite específico autorizado pelo usuário. Avançou para Confirmar e-mail e celular. |
| Entrega dos códigos | Usuário confirmou recebimento de e-mail e SMS e forneceu ambos. Nenhum código reproduzido no relatório. |
| Confirmação | Após o retorno manual à etapa 1 e perda do contexto anterior, foi reutilizada a tela pública Confirmar e-mail e celular existente, informando o e-mail e os dois códigos. Passou, sem recriar conta ou solicitar códigos novos. |
| Login | Login autorizado avançou para etapa 3. GET onboarding/status confirmou emailConfirmed=true e phoneVerified=true. Perfil permanece incompleto, país ainda não definido na API e nível 0; não foi testado envio final de cadastro nesta rodada. |
| Correção publicada | Telefone sem código de país → erro; corrigir para formato internacional removeu o erro imediatamente, sem submeter. Erros dos outros campos continuaram independentes. |
| Retorno publicado | Formulário preenchido → Já tenho conta → redirecionamento pela sessão autenticada à etapa 3 → voltar pela navegação da aba: nome, e-mail, celular e Brasil preenchidos, conferidos visualmente; senha/confirmar vazios. Não foi repetido um novo cadastro para esse reteste. Desmontagem/remontagem equivalente à volta da etapa 2 também coberta pelo teste do componente. |

## Código e publicação

- Revalida somente erros já apresentados enquanto o usuário corrige o formulário; não acusa campos ainda intocados.
- Estado em memória compartilhado da etapa 1 para evitar perda dos dados ao voltar. Sem novos campos, botões ou alterações de layout.
- Diagnóstico de falha da etapa 1 reutiliza allowlist de status, código e IDs de requisição/correlação. Não registra corpo, e-mail, telefone, senha, código de confirmação nem mensagem livre da API. Isso permite investigar o próximo erro genérico sem expor os dados enviados.
- Dependências de tradução atualizadas de 11.4.16 para 11.4.25 dentro da mesma major para passar pela auditoria de segurança; nenhuma proteção desativada.
- Commit Cliente b594192. [CI aprovada](https://github.com/WillTbn/Strategy-analytics-v2/actions/runs/47527938003): instalação, auditoria, lint, 611 testes, build, upload e ativação. Checks locais também aprovados; diff dos arquivos alterados limpo. PRODUCT.md e documentação anterior preservados.
- HTML local/servidor/público idêntico, SHA256 `75365d4baec2e00ea897c05744ec8d45a58fac414174047cad3cec4384654fbe`.

Sem bloqueio HTTP novo demonstrado. Não afirmar que o erro histórico do Éric foi causado por SMS, país ou telefone ocupado: faltam status/código/requestId daquela tentativa. Homologação usa destinatário de SMS autorizado pelo usuário. As etapas posteriores ao login e demais países não foram concluídos neste lote.

Panorama preservado: 292 telas/estados, 291 prontos no frontend, 1 aguardando designer, 0 ajustes conhecidos após estas correções. Implementação existente 100%; prontos 99,7%; não é homologação integral. Nenhuma nova superfície sem referência foi criada.
