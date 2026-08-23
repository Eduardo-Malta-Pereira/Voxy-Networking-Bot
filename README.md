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
| **Tickets** | Abertura, gerenciamento e fechamento de tickets via painel de botões |
| **Transcrições** | Salva o histórico do ticket em HTML com `discord-html-transcripts` |
| **Painel de status** | Exibe o status do servidor em tempo real |
| **Regras** | Painel interativo de regras com confirmação por botão |
| **Boas-vindas** | Mensagem automática ao novo membro entrar no servidor |

---

## Estrutura

```
src/
├── commands/utilidade/
│   ├── painelstatus.js
│   ├── painelticket.js
│   └── regras.js
├── events/
│   ├── guildMemberAdd.js
│   ├── interactionCreate.js
│   └── ready.js
└── handlers/
    ├── commandHandler.js
    └── eventHandler.js
```

---

## Configuração

**1. Instale as dependências**

```bash
npm install
```

**2. Configure o .env**

```env
DISCORD_TOKEN=seu_token
CLIENT_ID=id_do_bot
GUILD_ID=id_do_servidor
```

**3. Inicie o bot**

```bash
node index.js
```
