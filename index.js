const { Client, GatewayIntentBits, Collection } = require('discord.js');
const config = require('./src/config');
const loadCommands = require('./src/handlers/commandHandler');
const loadEvents = require('./src/handlers/eventHandler');
const loadInteractions = require('./src/handlers/interactionHandler');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages
    ]
});

client.commands = new Collection();
client.config = config;

async function main() {
    loadEvents(client);
    loadInteractions(client);
    await loadCommands(client);
    await client.login(config.token);
}

main().catch(error => {
    console.error(error);
    process.exit(1);
});
