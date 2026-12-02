const { SlashCommandBuilder, ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');
const { createEmbed, applyImages } = require('../../utils/branding');

const PANEL_DESCRIPTION = [
    'Selecione o departamento adequado abaixo para abrir seu ticket.',
    'Select the appropriate department below to open your ticket.',
    '',
    '**⏰ Horário de Atendimento | Business Hours:**',
    '> Segunda a Sexta / Monday to Friday',
    '> `09:00 - 12:00` | `14:00 - 18:00` (BRT)',
    '*Tickets abertos aos sábados, domingos e feriados poderão ser respondidos, mas sem garantia de prazo.*',
    '*Tickets opened on weekends and holidays may be answered, but with no time guarantee.*',
    '',
    '**⚠️ Escopo de Suporte | Support Scope:**',
    '> Oferecemos suporte apenas para contas **Originais (Premium)** ou contas **Piratas (Cracked) com VIP ativo**.',
    '> *We only provide support for Premium (Original) accounts or Cracked accounts with an active VIP.*'
].join('\n');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('painelticket')
        .setDescription('Envia o painel de atendimento (Tickets).')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

    async execute(interaction, client) {
        const embed = createEmbed(client, { guild: interaction.guild })
            .setTitle('🎫 Central de Atendimento | Support Center')
            .setDescription(PANEL_DESCRIPTION);

        applyImages(embed, client, { thumbnail: 'logo', image: 'ticketBanner' });

        const select = new StringSelectMenuBuilder()
            .setCustomId('selecionar_departamento_ticket')
            .setPlaceholder('Selecione uma opção / Select an option...')
            .addOptions(
                new StringSelectMenuOptionBuilder()
                    .setLabel('Suporte Geral | General Support')
                    .setDescription('Dúvidas in-game, problemas gerais e auxílio.')
                    .setValue('suporte')
                    .setEmoji('❓'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('Loja e VIP | Store & Billing')
                    .setDescription('Dúvidas sobre compras, ativação de VIP e pagamentos.')
                    .setValue('loja')
                    .setEmoji('🛒'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('Denúncias | Player Reports')
                    .setDescription('Denunciar jogadores por uso de hack, toxicidade, etc.')
                    .setValue('denuncia')
                    .setEmoji('🚨'),
                new StringSelectMenuOptionBuilder()
                    .setLabel('Revisão de Punição | Ban Appeal')
                    .setDescription('Contestar um banimento ou mute no servidor.')
                    .setValue('revisao')
                    .setEmoji('⚖️')
            );

        await interaction.reply({ content: 'Painel enviado com sucesso!', flags: MessageFlags.Ephemeral });
        await interaction.channel.send({
            embeds: [embed],
            components: [new ActionRowBuilder().addComponents(select)]
        });
    }
};
