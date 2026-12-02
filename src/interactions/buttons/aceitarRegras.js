const { MessageFlags } = require('discord.js');

const ephemeral = (content) => ({ content, flags: MessageFlags.Ephemeral });

module.exports = {
    customId: 'aceitar_regras',
    async execute(interaction, client) {
        const roleId = client.config.roles.rules;
        const role = roleId && interaction.guild.roles.cache.get(roleId);

        if (!role) {
            return interaction.reply(ephemeral('O cargo não foi encontrado. | The role was not found.'));
        }

        if (interaction.member.roles.cache.has(role.id)) {
            return interaction.reply(ephemeral('Você já aceitou as regras e possui o cargo! | You have already accepted the rules and have the role!'));
        }

        try {
            await interaction.member.roles.add(role);
            await interaction.reply(ephemeral('Regras aceitas! Você recebeu o cargo. | Rules accepted! You received the role.'));
        } catch (error) {
            console.error(error);
            await interaction.reply(ephemeral('Erro ao atribuir o cargo. Verifique a hierarquia de cargos do bot. | Error assigning the role. Check the bot role hierarchy.'));
        }
    }
};
