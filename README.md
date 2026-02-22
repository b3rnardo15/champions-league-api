# API da Champions League com Node.js e Express

Este projeto é uma API completa e eficiente para gerenciar dados da UEFA Champions League, incluindo equipes, jogadores e partidas.

## Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript.
- **Express**: Framework web rápido e minimalista para Node.js.
- **CORS**: Middleware para habilitar requisições de diferentes origens.
- **Zod**: Biblioteca para validação de esquemas e tipos de dados.

## Estrutura do Projeto

```text
champions-league-api/
├── src/
│   ├── controllers/
│   │   └── championsController.js  # Lógica de controle e validação
│   ├── data/
│   │   └── champions.js           # Dados iniciais da API
│   ├── routes/
│   │   └── championsRoutes.js     # Definição das rotas da API
│   └── server.js                  # Configuração e inicialização do servidor
├── package.json                   # Dependências e scripts do projeto
└── README.md                      # Documentação do projeto
```

## Como Executar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor:
   ```bash
   npm start
   ```

O servidor estará rodando em `http://localhost:3000`.

## Endpoints da API

### Equipes (`/api/teams`)

- `GET /api/teams`: Lista todas as equipes.
- `GET /api/teams/:id`: Obtém detalhes de uma equipe específica.
- `POST /api/teams`: Cria uma nova equipe.
  - Corpo da requisição: `{ "name": "Nome da Equipe", "country": "País", "stadium": "Estádio" }`

### Jogadores (`/api/players`)

- `GET /api/players`: Lista todos os jogadores.
- `GET /api/players/:id`: Obtém detalhes de um jogador específico.
- `POST /api/players`: Cria um novo jogador.
  - Corpo da requisição: `{ "name": "Nome do Jogador", "teamId": 1, "position": "Posição", "nationality": "Nacionalidade" }`

### Partidas (`/api/matches`)

- `GET /api/matches`: Lista todas as partidas.
- `GET /api/matches/:id`: Obtém detalhes de uma partida específica.
- `POST /api/matches`: Cria uma nova partida.
  - Corpo da requisição: `{ "homeTeamId": 1, "awayTeamId": 2, "score": "3-3", "date": "2024-04-09", "stage": "Quarter-finals" }`

## Exemplo de Requisição POST (Equipe)

```json
{
  "name": "Borussia Dortmund",
  "country": "Germany",
  "stadium": "Signal Iduna Park"
}
```
