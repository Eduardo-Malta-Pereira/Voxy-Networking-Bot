const { MessageFlags } = require('discord.js');
const discordTranscripts = require('discord-html-transcripts');
const { createEmbed } = require('../../utils/branding');
const { isStaff } = require('../../utils/permissions');

const CLOSE_DELAY_MS = 5000;

module.exports = {
    customId: 'fechar_ticket',
    async execute(interaction, client) {
        if (!isStaff(interaction.member, client.config)) {
            return interaction.reply({
                content: 'Apenas a equipe pode fechar tickets. | Only the staff can close tickets.',
                flags: MessageFlags.Ephemeral
            });
        }

        await interaction.reply({ content: 'Gerando transcript e fechando ticket em 5 segundos... | Generating transcript and closing ticket in 5 seconds...' });

        const transcriptChannelId = client.config.channels.transcripts;
        const transcriptChannel = transcriptChannelId && interaction.guild.channels.cache.get(transcriptChannelId);

        if (transcriptChannel) {
            try {
                const attachment = await discordTranscripts.createTranscript(interaction.channel, {
                    limit: -1,
                    returnType: 'attachment',
                    filename: `${interaction.channel.name}.html`,
                    saveImages: true,
                    poweredBy: false
                });

                const embed = createEmbed(client, { guild: interaction.guild })
                    .setTitle('📄 Transcript de Ticket')
                    .addFields(
                        { name: 'Ticket', value: interaction.channel.name, inline: true },
                        { name: 'Fechado por | Closed by', value: `${interaction.user}`, inline: true }
                    )
                    .setTimestamp();

                await transcriptChannel.send({ embeds: [embed], files: [attachment] });
            } catch (error) {
                console.error(error);
            }
        }

        setTimeout(() => {
            interaction.channel.delete().catch(console.error);
        }, CLOSE_DELAY_MS);
    }
};
