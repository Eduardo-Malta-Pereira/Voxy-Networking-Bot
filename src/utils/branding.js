const { EmbedBuilder } = require('discord.js');

function createEmbed(client, { guild, secondary = false } = {}) {
    const { branding } = client.config;
    return new EmbedBuilder()
        .setColor(secondary ? branding.colorSecondary : branding.color)
        .setFooter({ text: branding.name, iconURL: guild?.iconURL() ?? undefined });
}

function applyImages(embed, client, { thumbnail, image } = {}) {
    const { images } = client.config.branding;
    if (thumbnail && images[thumbnail]) embed.setThumbnail(images[thumbnail]);
    if (image && images[image]) embed.setImage(images[image]);
    return embed;
}

module.exports = { createEmbed, applyImages };
