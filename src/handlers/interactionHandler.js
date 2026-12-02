const fs = require('node:fs');
const path = require('node:path');
const { Collection } = require('discord.js');

const interactionsDir = path.join(__dirname, '..', 'interactions');

function loadFolder(folder) {
    const handlers = new Collection();
    const folderPath = path.join(interactionsDir, folder);
    const files = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));

    for (const file of files) {
        const handler = require(path.join(folderPath, file));

        if (handlers.has(handler.customId)) {
            throw new Error(`customId duplicado "${handler.customId}" em ${folder}/${file}.`);
        }

        handlers.set(handler.customId, handler);
    }

    return handlers;
}

module.exports = (client) => {
    client.buttons = loadFolder('buttons');
    client.selectMenus = loadFolder('selectMenus');
};
