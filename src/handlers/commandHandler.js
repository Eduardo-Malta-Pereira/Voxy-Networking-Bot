const fs = require('node:fs');
const path = require('node:path');
const { REST, Routes } = require('discord.js');

const commandsDir = path.join(__dirname, '..', 'commands');

module.exports = async (client) => {
    const commands = [];

    for (const folder of fs.readdirSync(commandsDir)) {
        const folderPath = path.join(commandsDir, folder);
        const files = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));

        for (const file of files) {
            const command = require(path.join(folderPath, file));
            const { name } = command.data;

            if (client.commands.has(name)) {
                throw new Error(`Comando duplicado "${name}" em ${folder}/${file}.`);
            }

            client.commands.set(name, command);
            commands.push(command.data.toJSON());
        }
    }

    const rest = new REST({ version: '10' }).setToken(client.config.token);

    try {
        await rest.put(
            Routes.applicationGuildCommands(client.config.clientId, client.config.guildId),
            { body: commands }
        );
    } catch (error) {
        console.error('Falha ao registrar os comandos:', error);
    }
};
