# Revalidação dos três estados finais — 03/12/2026

Comparação com referências recuperadas novamente no Figma e teste da versão pública. Nenhum campo ou ação adicional criado; telas da Área do Cliente já aprovadas foram preservadas.

| Estado | Resultado | Próximo responsável |
| --- | --- | --- |
| [Login 4:25438](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=4-25438) | Revalidação do login concluída. Saída, login e retomada da etapa 6 testados no publicado; Voltar abre etapa 5 com endereço e evidência documental preservados. | Backend para o erro de salvamento abaixo, separado do layout/login. |
| [EC01 1484:86740](https://www.figma.com/design/i2jizg7UtPyg3KjAOvuFtI?node-id=1484-86740) | A referência atual contém apenas título e contorno vazio. Não é possível certificar a solicitação pendente com esse desenho. | Designer: completar ou indicar o componente aprovado. |
| [Documentos do empréstimo 1:54617](https://www.figma.com/design/BaDXlWpxbIoY4azOaQnXgv?node-id=1-54617) | O desenho traz título de imóvel, ilustração de carro e seis grupos. Tela existente aprovada usa casa e oito grupos. Não alterada sem definição. | Designer: conciliar ilustração/grupos com a tela aprovada. Backend: integração de simulação/envio continua separada. |

## Bloqueio real encontrado na API

Após a confirmação do SMS da conta fictícia QA PEP não, `GET /client/profile` retorna Email e MobilePhone ativos, ambos `isPrimary=true` e verificados. Ao preservar esses contatos no `PATCH /client/profile`, a API responde **400 `customers.single_primary_contact`**. O erro impede Continuar da etapa 5 após a retomada. O front mantém os dados, mostra falha de salvamento e permite nova tentativa; não é tela vazia nem sessão travada.

Solicitação ao backend: compatibilizar a validação de contatos principais com o estado devolvido pelo próprio perfil e gerado pela confirmação de telefone, ou documentar a regra de preservação. Não desmarcar silenciosamente o telefone confirmado no front.

RequestId: `01a23d132db27789a4d316bc87e19b52`. CorrelationId: `01a23d132db2788cac91790543be256d`. Nenhum telefone, senha, token ou documento integral exportado.

## Testes e limites

- [x] Referências dos três frames recuperadas novamente, incluindo screenshots.
- [x] Login publicado comparado com o desenho; saída e novo login executados.
- [x] Retomada na etapa 6 e retorno à etapa 5, com endereço preenchido e aviso de arquivos já enviados.
- [x] Falha ao Continuar reproduzida e diagnosticada com código, rota e identificadores sanitizados.
- [x] 33 regressões automatizadas de autenticação, 401, refresh recusado, retomada, isolamento e documentos aprovadas.
- [ ] Sessão histórica exata da conta original do QA: não reproduzida sem credenciais; não confundir os casos controlados com passagem real de tempo.
- [ ] EC01 e divergência do frame de empréstimo: dependem do designer.
- [ ] Avanço integrado pós-SMS: depende do backend.

Lint e build do Admin e do Portal aprovados; diff dos arquivos desta entrega sem erros. HTML público e release ativa conferidos por SHA256 idêntico (`505593ef…39b2fb3`), no runtime `3d3209b9`. A aplicação já publicada foi testada. Não houve alteração de runtime neste lote; não foi feito redeploy artificial. A publicação deste lote é documental. Evidências: [resultados sanitizados](evidence/qa-2026-12-03-last-three/results.json).

Panorama: **279 telas/estados**, **277 prontos**, **2 em revalidação bloqueada por desenho**, **0 ajustes de implementação identificados neste inventário**. Implementação existente **100%**; prontidão/revalidação concluída **99,3%**. Não representa homologação integrada concluída.
