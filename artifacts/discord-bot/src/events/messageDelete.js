import { EmbedBuilder } from 'discord.js';
import { sendLog } from '../utils/logger.js';

export const name = 'messageDelete';
export const once = false;

export async function execute(message) {
  if (!message.guild || message.author?.bot) return;
  const embed = new EmbedBuilder()
    .setColor(0xED4245)
    .setTitle('🗑️ رسالة محذوفة')
    .addFields(
      { name: 'المستخدم', value: message.author?.tag || 'غير معروف', inline: true },
      { name: 'القناة', value: `${message.channel}`, inline: true },
      { name: 'المحتوى', value: message.content?.slice(0, 1000) || '*لا يوجد محتوى*', inline: false },
    )
    .setTimestamp();
  await sendLog(message.client, 'messageLogChannel', embed);
}
