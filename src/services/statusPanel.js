const { RESTJSONErrorCodes } = require('discord.js');
const minecraft = require('minecraft-server-util');
const { createEmbed, applyImages } = require('../utils/branding');
const state = require('../utils/state');

const STATE_KEY = 'statusPanel';
const QUERY_TIMEOUT_MS = 5000;
const DEFAULT_PORT = 25565;
const GONE_ERRORS = [RESTJSONErrorCodes.UnknownMessage, RESTJSONErrorCodes.UnknownChannel];

let timer = null;
let refreshing = false;

async function queryServer(server) {
    try {
        const result = await minecraft.status(server.host, server.port ?? DEFAULT_PORT, { timeout: QUERY_TIMEOUT_MS });
        return {
            ...server,
            online: true,
            players: result.players.online,
            maxPlayers: result.players.max,
            version: result.version.name
        };
    } catch {
        return { ...server, online: false };
    }
}

function describe(result) {
    if (!result.online) return 'Offline';
    return `Jogadores | Players: **${result.players}/${result.maxPlayers}**\nVersão | Version: \`${result.version}\``;
}

async function buildEmbed(client, guild) {
    const { servers, intervalSeconds } = client.config.status;
    const results = await Promise.all(servers.map(queryServer));

    const embed = createEmbed(client, { guild })
        .setTitle('📊 Status dos Servidores | Server Status')
        .setDescription(`Atualizado automaticamente a cada ${intervalSeconds}s.\nAutomatically updated every ${intervalSeconds}s.`)
        .addFields(results.map(result => ({
            name: `${result.online ? '🟢' : '🔴'} ${result.name}`,
            value: describe(result)
        })))
        .setTimestamp();

    return applyImages(embed, client, { thumbnail: 'logo' });
}

async function refresh(client) {
    const saved = state.get(STATE_KEY);
    if (!saved || refreshing) return;

    refreshing = true;
    try {
        const channel = await client.channels.fetch(saved.channelId);
        const message = await channel.messages.fetch(saved.messageId);
        await message.edit({ embeds: [await buildEmbed(client, channel.guild)] });
    } catch (error) {
        if (GONE_ERRORS.includes(error.code)) {
            state.remove(STATE_KEY);
            stop();
        } else {
            console.error('Falha ao atualizar o painel de status:', error);
        }
    } finally {
        refreshing = false;
    }
}

function stop() {
    if (timer) clearInterval(timer);
    timer = null;
}

function start(client, { immediate = true } = {}) {
    stop();
    if (!state.get(STATE_KEY) || !client.config.status.servers.length) return;

    if (immediate) refresh(client);
    timer = setInterval(() => refresh(client), client.config.status.intervalSeconds * 1000);
}

async function publish(client, channel) {
    const message = await channel.send({ embeds: [await buildEmbed(client, channel.guild)] });
    state.set(STATE_KEY, { channelId: channel.id, messageId: message.id });
    start(client, { immediate: false });
    return message;
}

module.exports = { start, stop, publish };
