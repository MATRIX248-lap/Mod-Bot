import { PermissionFlagsBits } from 'discord.js';
import { errorEmbed } from './embed.js';

export function hasPermission(member, permission) {
  return member.permissions.has(permission) || member.permissions.has(PermissionFlagsBits.Administrator);
}

export function checkPermissions(interaction, requiredPermissions) {
  for (const perm of requiredPermissions) {
    if (!hasPermission(interaction.member, perm)) {
      return false;
    }
  }
  return true;
}

export async function replyNoPermission(interaction) {
  const embed = errorEmbed('لا توجد صلاحيات', 'ليس لديك الصلاحيات اللازمة لاستخدام هذا الأمر.');
  return interaction.reply({ embeds: [embed], ephemeral: true });
}

export async function replyBotNoPermission(interaction) {
  const embed = errorEmbed('صلاحيات البوت', 'ليس لدى البوت الصلاحيات اللازمة لتنفيذ هذا الأمر.');
  return interaction.reply({ embeds: [embed], ephemeral: true });
}
