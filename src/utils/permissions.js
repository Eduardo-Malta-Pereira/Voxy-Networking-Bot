const { PermissionFlagsBits } = require('discord.js');

function isStaff(member, config) {
    if (member.permissions.has(PermissionFlagsBits.Administrator)) return true;
    return config.roles.staff.some(roleId => member.roles.cache.has(roleId));
}

module.exports = { isStaff };
