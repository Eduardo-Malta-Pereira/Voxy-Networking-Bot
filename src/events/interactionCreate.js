const { Events, MessageFlags } = require('discord.js');

function resolveHandler(interaction, client) {
    if (interaction.isChatInputCommand()) return client.commands.get(interaction.commandName);
    if (interaction.isButton()) return client.buttons.get(interaction.customId);
    if (interaction.isStringSelectMenu()) return client.selectMenus.get(interaction.customId);
    return null;
}

async function replyWithError(interaction) {
    const payload = {
        content: 'Houve um erro ao executar esta ação! | There was an error executing this action!',
        flags: MessageFlags.Ephemeral
    };

    try {
        if (interaction.deferred || interaction.replied) {
            await interaction.followUp(payload);
        } else {
            await interaction.reply(payload);
        }
    } catch (error) {
        console.error(error);
    }
}

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction, client) {
        const handler = resolveHandler(interaction, client);
        if (!handler) return;

        try {
            await handler.execute(interaction, client);
        } catch (error) {
            console.error(error);
            await replyWithError(interaction);
        }
    }
};
