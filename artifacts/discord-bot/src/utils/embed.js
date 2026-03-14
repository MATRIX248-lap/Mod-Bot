import { EmbedBuilder } from 'discord.js';
import config from '../config/config.js';

export function successEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(config.colors.success)
    .setTitle(`${config.emojis.success} ${title}`)
    .setDescription(description)
    .setTimestamp();
}

export function errorEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(config.colors.error)
    .setTitle(`${config.emojis.error} ${title}`)
    .setDescription(description)
    .setTimestamp();
}

export function infoEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`${config.emojis.info} ${title}`)
    .setDescription(description)
    .setTimestamp();
}

export function warningEmbed(title, description) {
  return new EmbedBuilder()
    .setColor(config.colors.warning)
    .setTitle(`${config.emojis.warning} ${title}`)
    .setDescription(description)
    .setTimestamp();
}

export function modLogEmbed(action, moderator, target, reason, extra = {}) {
  const embed = new EmbedBuilder()
    .setColor(config.colors.modlog)
    .setTitle(`📋 سجل الإشراف - ${action}`)
    .addFields(
      { name: '👤 المستخدم', value: `${target.tag || target} (${target.id || 'غير معروف'})`, inline: true },
      { name: '🛡️ المشرف', value: `${moderator.tag} (${moderator.id})`, inline: true },
      { name: '📝 السبب', value: reason || 'لم يتم تحديد السبب', inline: false }
    )
    .setTimestamp();

  for (const [key, value] of Object.entries(extra)) {
    embed.addFields({ name: key, value: String(value), inline: true });
  }

  return embed;
}
