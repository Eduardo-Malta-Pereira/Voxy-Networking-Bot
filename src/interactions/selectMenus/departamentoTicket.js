const { ChannelType, PermissionFlagsBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const { createEmbed } = require('../../utils/branding');

const DEPARTMENTS = {
    suporte: {
        pt: 'Descreva seu problema, informe seu Nickname in-game e envie prints se necessário.',
        en: 'Describe your issue, provide your in-game Nickname, and send screenshots if necessary.'
    },
    loja: {
        pt: 'Informe seu Nickname, o ID da transação e qual produto foi adquirido.',
        en: 'Provide your Nickname, the transaction ID, and which product was purchased.'
    },
    denuncia: {
        pt: 'Informe o Nickname do infrator, a regra violada e anexe as provas (prints ou vídeos).',
        en: 'Provide the offender\'s Nickname, the broken rule, and attach evidence (screenshots or videos).'
    },
    revisao: {
        pt: 'Informe seu Nickname, quem aplicou a punição e explique por que sua punição deve ser removida.',
        en: 'Provide your Nickname, who applied the punishment, and explain why your punishment should be removed.'
    }
};

const DEFAULT_DESCRIPTION = {
    pt: 'Descreva seu problema com o máximo de detalhes.',
    en: 'Please describe your issue with as much detail as possible.'
};

const WARNING_PT = '\n\n⚠️ **ATENÇÃO:** Aguarde a resposta do suporte. Forçar ou apressar o atendimento resultará no encerramento do ticket e possíveis punições.';
const WARNING_EN = '\n⚠️ **WARNING:** Please wait for the support team to reply. Forcing or rushing the assistance will result in the ticket being closed and possible punishments.';

const STAFF_PERMISSIONS = [
    PermissionFlagsBits.ViewChannel,
    PermissionFlagsBits.SendMessages,
    PermissionFlagsBits.ReadMessageHistory,
    PermissionFlagsBits.ManageMessages
];

const USER_PERMISSIONS = [
    PermissionFlagsBits.ViewChannel,
    PermissionFlagsBits.SendMessages,
    PermissionFlagsBits.ReadMessageHistory,
    PermissionFlagsBits.AttachFiles
];

const ephemeral = (content) => ({ content, flags: MessageFlags.Ephemeral });

function ticketOwnerTopic(userId) {
    return `ticket:${userId}`;
}

function channelSlug(user) {
    const slug = user.username.toLowerCase().replace(/[^a-z0-9_-]/g, '');
    return slug || user.id;
}

module.exports = {
    customId: 'selecionar_departamento_ticket',
    async execute(interaction, client) {
        const { tickets, roles } = client.config;

        if (!tickets.categoryId || !roles.staff.length) {
            return interaction.reply(ephemeral('O sistema de tickets não está configurado. | The ticket system is not configured.'));
        }

        const department = interaction.values[0];
        const topic = ticketOwnerTopic(interaction.user.id);
        const existingChannel = interaction.guild.channels.cache.find(
            channel => channel.parentId === tickets.categoryId && channel.topic === topic
        );

        if (existingChannel) {
            return interaction.reply(ephemeral(`Você já possui um ticket aberto em ${existingChannel}. | You already have an open ticket.`));
        }

        const permissionOverwrites = [
            { id: interaction.guild.id, deny: [PermissionFlagsBits.ViewChannel] },
            { id: interaction.user.id, allow: USER_PERMISSIONS },
            ...roles.staff.map(roleId => ({ id: roleId, allow: STAFF_PERMISSIONS }))
        ];

        try {
            const ticketChannel = await interaction.guild.channels.create({
                name: `ticket-${department}-${channelSlug(interaction.user)}`.slice(0, 100),
                type: ChannelType.GuildText,
                parent: tickets.categoryId,
                topic,
                permissionOverwrites
            });

            const description = DEPARTMENTS[department] ?? DEFAULT_DESCRIPTION;
            const embed = createEmbed(client, { guild: interaction.guild })
                .setTitle(`🎫 Atendimento: ${department.toUpperCase()}`)
                .setDescription(`Olá ${interaction.user}, a equipe da **${client.config.branding.name}** logo irá ajudá-lo.\n\n🇧🇷 ${description.pt}${WARNING_PT}\n\n🇺🇸 ${description.en}${WARNING_EN}`)
                .setTimestamp();

            const closeButton = new ButtonBuilder()
                .setCustomId('fechar_ticket')
                .setLabel('Fechar Ticket / Close Ticket')
                .setEmoji('🔒')
                .setStyle(ButtonStyle.Danger);

            const pingRole = roles.ticketPing ? ` <@&${roles.ticketPing}>` : '';

            await ticketChannel.send({
                content: `${interaction.user}${pingRole}`,
                embeds: [embed],
                components: [new ActionRowBuilder().addComponents(closeButton)]
            });
            await interaction.reply(ephemeral(`Seu ticket foi criado: ${ticketChannel} | Your ticket has been created.`));
        } catch (error) {
            console.error(error);
            await interaction.reply(ephemeral('Erro ao criar o ticket. | Error creating the ticket.'));
        }
    }
};
