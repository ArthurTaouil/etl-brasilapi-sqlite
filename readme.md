# ETL BrasilAPI + SQLite

Pipeline simples em Node.js que consome feriados nacionais da [BrasilAPI](https://brasilapi.com.br/), trata os dados e persiste em um banco SQLite local para consultas agregadas.

## Estrutura do Projeto

- `index.js` — Orquestra o fluxo completo (Extract → Transform → Load/Query).
- `extract.js` — Busca os dados brutos na API via `fetch` (`async/await`).
- `transform.js` — Valida, filtra e padroniza os campos com `.filter()` e `.map()`.
- `database.js` — Cria a tabela no SQLite, insere os registros com *prepared statements* e executa consultas SQL (`GROUP BY`, `WHERE`).

## Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior)

## Como rodar

1. Instale as dependências:
   ```bash
   npm install