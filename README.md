<div align="center">

# Voxy Networking Bot

**Bot oficial da Voxy Networking para Discord**

*Gerenciamento completo do servidor: sistema de tickets com transcrições HTML, painel de status, regras interativas e boas-vindas automáticas.*

[![discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?logo=discord&logoColor=white)](https://discord.js.org)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![License](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)

</div>

---

## Funcionalidades

| Módulo | Descrição |
|---|---|
| **Tickets** | Abertura por painel de seleção, um ticket por jogador, fechamento restrito à staff |
| **Transcrições** | Salva o histórico do ticket em HTML com `discord-html-transcripts` |
| **Painel de status** | `/painelstatus` publica uma mensagem com jogadores e versão de cada servidor, atualizada sozinha |
| **Regras** | Painel interativo de regras com confirmação por botão |
| **Boas-vindas** | Mensagem automática ao novo membro entrar no servidor |

---

## Estrutura

```
index.js
config.example.json
.env.example
src/
├── config.js
├── commands/utilidade/
│   ├── painelstatus.js
│   ├── painelticket.js
│   └── regras.js
├── events/
│   ├── guildMemberAdd.js
│   ├── interactionCreate.js
│   └── ready.js
├── handlers/
│   ├── commandHandler.js
│   ├── eventHandler.js
│   └── interactionHandler.js
├── interactions/
│   ├── buttons/
│   └── selectMenus/
├── services/
│   └── statusPanel.js
└── utils/
```

Para criar um botão ou menu novo, adicione um arquivo em `src/interactions/buttons` ou `src/interactions/selectMenus` exportando `customId` e `execute(interaction, client)`. Comandos ficam em `src/commands/<pasta>` e eventos em `src/events`.

---

## Configuração

**1. Instale as dependências**

```bash
npm install
```

**2. Segredos no `.env`** (copie de `.env.example`)

```env
DISCORD_TOKEN=seu_token
CLIENT_ID=id_do_bot
GUILD_ID=id_do_servidor
```

**3. Identidade e IDs no `config.json`** (copie de `config.example.json`)

| Chave | Uso |
|---|---|
| `branding` | Nome, cores e imagens (`logo`, `welcomeBanner`, `rulesBanner`, `ticketBanner`). Imagens vazias são ignoradas. |
| `channels` | IDs dos canais de boas-vindas, regras, status e transcrições |
| `roles` | `rules` (cargo dado ao aceitar), `ticketPing` (cargo marcado no ticket) e `staff` (cargos com acesso e permissão de fechar tickets) |
| `tickets.categoryId` | Categoria onde os tickets são criados |
| `status` | `intervalSeconds` (mínimo 30) e a lista `servers` com `name`, `host` e `port` |

Para trocar a identidade visual, edite só o bloco `branding` e rode `/painelticket`, `/regras` e `/painelstatus` de novo. Hospede as imagens em um endereço permanente: links de anexo do Discord expiram.

**4. Intents e permissões**

* Ligue **Server Members Intent** no Developer Portal (necessário para as boas-vindas).
* Para o texto das mensagens aparecer nas transcrições, pode ser necessário ligar também **Message Content Intent** e adicionar `GatewayIntentBits.MessageContent` em `index.js`.

**5. Inicie o bot**

```bash
npm start
```
