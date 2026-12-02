const fs = require('node:fs');
const path = require('node:path');
require('dotenv').config({ quiet: true });

const configPath = path.join(__dirname, '..', 'config.json');
const fileConfig = fs.existsSync(configPath) ? JSON.parse(fs.readFileSync(configPath, 'utf8')) : {};

const defaults = {
    branding: {
        name: 'Voxy Networking',
        color: '#8A2BE1',
        colorSecondary: '#4C0082',
        images: {}
    },
    channels: {},
    roles: { staff: [] },
    tickets: {},
    status: { intervalSeconds: 60, servers: [] }
};

function section(name) {
    return { ...defaults[name], ...(fileConfig[name] ?? {}) };
}

const config = {
    token: process.env.DISCORD_TOKEN || fileConfig.token,
    clientId: process.env.CLIENT_ID || fileConfig.clientId,
    guildId: process.env.GUILD_ID || fileConfig.guildId,
    branding: section('branding'),
    channels: section('channels'),
    roles: section('roles'),
    tickets: section('tickets'),
    status: section('status')
};

config.branding.images = { ...defaults.branding.images, ...(fileConfig.branding?.images ?? {}) };
config.roles.rules = config.roles.rules || fileConfig.roleRegrasId || '';
config.status.intervalSeconds = Math.max(30, Number(config.status.intervalSeconds) || 60);

const missing = ['token', 'clientId', 'guildId'].filter(key => !config[key]);
if (missing.length) {
    throw new Error(`Configuração ausente: ${missing.join(', ')}. Defina no .env (veja .env.example).`);
}

module.exports = config;
