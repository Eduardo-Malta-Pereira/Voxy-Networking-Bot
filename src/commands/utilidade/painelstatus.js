const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');
const statusPanel = require('../../services/statusPanel');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('painelstatus')
        .setDescription('Envia o painel de status dos servidores, atualizado automaticamente.')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

    async execute(interaction, client) {
        if (!client.config.status.servers.length) {
            return interaction.reply({
                content: 'Nenhum servidor configurado em `status.servers`. | No server configured in `status.servers`.',
                flags: MessageFlags.Ephemeral
            });
        }

        await interaction.deferReply({ flags: MessageFlags.Ephemeral });
        await statusPanel.publish(client, interaction.channel);
        await interaction.editReply('Painel enviado com sucesso!');
    }
};
