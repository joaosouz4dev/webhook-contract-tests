# webhook-contract-tests

Exemplo mínimo de testes de contrato para webhooks, em Node.js (ESM).

Repositório de apoio ao artigo [Testes de contrato para webhooks e APIs](https://joaovictorsouza.dev/blog/testes-contrato-webhooks-apis).

## Problema

Quando um serviço externo te envia um webhook (WhatsApp Cloud API, Stripe, GitHub, etc.), o payload é um contrato implícito. Você assume que a estrutura vem sempre do mesmo jeito, mas o provedor pode mudar campos, renomear chaves ou alterar tipos sem te avisar com antecedência. Isso é o chamado "drift" de API: o contrato muda e o seu código quebra em produção.

O mesmo vale para APIs externas que você consome: a resposta de hoje pode não ser a resposta de amanhã.

Testes de contrato resolvem isso validando o formato esperado do payload contra um schema. Se o provedor mudar a estrutura, o teste falha no CI antes do deploy, e não em produção com o cliente já afetado.

## Schema validation

Aqui usamos [zod](https://zod.dev/) para descrever o contrato do webhook do WhatsApp Cloud API. O schema descreve exatamente os campos esperados e seus tipos.

A validação é feita por `safeParse`, que não lança exceção: ela retorna um resultado com `success` e, em caso de erro, a lista de problemas encontrados. A função `validateWebhook(payload)` em `src/validate.js` encapsula isso e devolve `{ ok, errors }`.

Quando um payload válido chega, `ok` é `true`. Quando algo foge do contrato (campo faltando, tipo errado, literal divergente), `ok` é `false` e `errors` traz o detalhamento.

## Como rodar

Requisitos: Node.js 18+ (usa o runner nativo `node --test`).

```bash
npm install
npm test
```

Os testes em `test/contract.test.js` cobrem pelo menos dois casos: um payload válido que passa na validação e um payload inválido que falha com erros. Rode esse mesmo comando no CI, antes do deploy, para detectar drift cedo.

## Nota do artigo

Este repositório é um recorte didático. Em um projeto real você versionaria os schemas junto do código, validaria todos os webhooks recebidos na borda da aplicação e trataria a falha de contrato como um alerta acionável, e não apenas como um teste vermelho. A ideia central permanece: transforme o contrato implícito em um contrato explícito e verificável.

Leia o artigo completo em [joaovictorsouza.dev/blog/testes-contrato-webhooks-apis](https://joaovictorsouza.dev/blog/testes-contrato-webhooks-apis).
