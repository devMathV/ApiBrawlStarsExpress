# Brawl Stars API 🎮

Uma API REST simples com informações de Brawlers do jogo Brawl Stars.

## 📋 Estrutura dos Dados

```json
{
  "name": "string",
  "trio": "string",
  "class": "string",
  "rarity": "string",
  "statistics": {
    "movementSpeed": "string",
    "hp": "number",
    "attack": {
      "damage": "string",
      "range": "string",
      "reloadSpeed": "string"
    },
    "super": {
      "damage": "string | null",
      "range": "string | null",
      "damageReduction": "string | null",
      "duration": "string | null"
    }
  }
}
```

## 🚀 Endpoints

### Brawlers

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/brawlers/list` | Lista todos os Brawlers |
| `GET` | `/api/brawlers/{name}` | Busca um Brawler pelo nome |
| `POST` | `/api/brawlers` | Adiciona um novo Brawler |
| `PATCH` | `/api/brawlers/{name}` | Atualiza um Brawler existente |
| `DELETE` | `/api/brawlers/{name}` | Remove um Brawler |

### Trios

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/trios/list` | Lista todos os trios disponíveis |

## 📦 Brawlers Disponíveis

- **Wild West**: Colt, Shelly, Spike
- **Biodome**: Sprout, Bea, Rosa
- **Mystic Wanderers**: Sandy, Tara, Gene

## 🛠️ Tecnologias

- Node.js
- Express
- TypeScript
- JSON (database)

## ⚙️ Instalação

```bash
# Clone o repositório
git clone [seu-repositorio]

# Instale as dependências
npm install

# Execute em desenvolvimento
npm run start:dev

# Execute com hot-reload
npm run start:watch
```

## 📁 Estrutura do Projeto

```
src/
├── controllers/
│   ├── brawlers-controller.ts
│   └── trios-controller.ts
├── data/
│   └── trios.json
├── models/
│   ├── brawler-model.ts
│   ├── http-response-model.ts
│   ├── statistics-model.ts
│   └── trio-model.ts
├── repositories/
│   ├── brawlers-repository.ts
│   └── trios-repository.ts
├── routes/
│   └── routes.ts
├── services/
│   ├── brawlers-service.ts
│   └── trios-service.ts
├── utils/
│   └── http-helper.ts
├── app.ts
└── server.ts
```

## 💻 Exemplos de Uso

```bash
# Buscar um Brawler
GET /api/brawlers/Colt

# Listar todos os Brawlers
GET /api/brawlers/list

# Listar todos os trios
GET /api/trios/list

# Adicionar novo Brawler
POST /api/brawlers
{
  "name": "BrawlerName",
  "hp": 6000,
  "trio": "TrioName",
  "movementSpeed": "Normal",
  "class": "Class",
  "rarity": "Rarity",
  "attack": {
    "damage": "1000",
    "range": "Long",
    "reloadSpeed": "Normal"
  },
  "super": {
    "damage": "2000",
    "range": "Long",
    "damageReduction": null,
    "duration": null
  }
}
```