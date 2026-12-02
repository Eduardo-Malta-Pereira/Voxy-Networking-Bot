const { Events } = require('discord.js');
const { createEmbed, applyImages } = require('../utils/branding');

module.exports = {
    name: Events.GuildMemberAdd,
    async execute(member, client) {
        const { channels, branding } = client.config;
        const channel = channels.welcome && member.guild.channels.cache.get(channels.welcome);

        if (!channel) return;

        const memberCount = member.guild.memberCount;
        const mention = (id, fallback) => (id ? `<#${id}>` : fallback);

        const embed = createEmbed(client, { guild: member.guild })
            .setTitle('🎉 Bem-vindo(a)! | Welcome!')
            .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
            .setDescription(`Olá ${member}, seja muito bem-vindo(a) à **${branding.name}**!\nVocê é o nosso membro de número **#${memberCount}**.\n\nHello ${member}, welcome to **${branding.name}**!\nYou are our member number **#${memberCount}**.`)
            .addFields({
                name: '📌 Canais Importantes | Important Channels',
                value: [
                    `> ${mention(channels.rules, '#regras')}: Leia as regras para liberar seu acesso. | Read the rules to unlock your access.`,
                    `> ${mention(channels.welcome, '#boas-vindas')}: É onde estamos agora! | This is where we are now!`,
                    `> ${mention(channels.status, '#status')}: Acompanhe o status dos nossos servidores. | Check the status of our servers.`
                ].join('\n')
            })
            .setTimestamp();

        applyImages(embed, client, { image: 'welcomeBanner' });

        try {
            await channel.send({ embeds: [embed] });
        } catch (error) {
            console.error(error);
        }
    }
};
