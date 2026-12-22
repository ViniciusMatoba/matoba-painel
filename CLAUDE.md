# CLAUDE.md — Matoba Painel

Painel que resume os apps Matoba (React + Vite + Firebase, PWA). Comunicação sempre em pt-BR.
Endereço previsto: https://viniciusmatoba.github.io/matoba-painel/

## Versão: obrigatório a cada mudança

Bloco novo no topo de `CHANGELOG` em `src/version.js` e a mesma versão no `package.json`.
patch = correção; minor = função nova; major = mudança grande ou incompatível.

## Lançar (só com o OK do usuário)

    npm run release -- "Título"
    npm run release -- "Título" --dry-run   # só verifica

`npm run dev:demo` (porta 5182, dados fictícios) · `npm run dev` (5183, com login) · `npm test`

## Como funciona

- O painel SÓ LÊ `painel/{uid}/apps/{app}`. Quem grava é cada app:
  Finanças: `../matobafinancias-main/src/utils/resumoCentral.js`; Fit: `../matoba-fit/src/resumo.js`.
- Não recalcular aqui regra de saldo/orçamento: mudar no app de origem.
- App novo no painel = ele grava o próprio resumo e ganha um cartão em `src/Painel.jsx`.
- Regras do banco ficam só no Finanças (`firestore.rules`). Não criar `firebase.json` aqui.
- Instalação (`src/Instalar.jsx`) e atualização automática (`src/atualizacao.js`) iguais às do Fit: mudar
  nos dois. Não deixar o service worker em espera.
