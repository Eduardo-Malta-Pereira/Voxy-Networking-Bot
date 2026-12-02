const { Events } = require('discord.js');
const statusPanel = require('../services/statusPanel');

module.exports = {
    name: Events.ClientReady,
    once: true,
    execute(readyClient, client) {
        console.log(`${client.config.branding.name} Bot online como ${readyClient.user.tag}`);
        statusPanel.start(client);
    },
};
