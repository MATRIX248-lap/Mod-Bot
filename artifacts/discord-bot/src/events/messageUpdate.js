import { EmbedBuilder } from 'discord.js';
import { sendLog } from '../utils/logger.js';

export const name = 'messageUpdate';
export const once = false;

export async function execute(oldMessage, newMessage) {
  if (!newMessage.guild || newMessage.author?.bot) return;
  if (oldMessage.content === newMessage.content) return;
  const embed = new EmbedBuilder()
    .setColor(0xFEE75C)
    .setTitle('✏️ رسالة معدلة')
    .addFields(
      { name: 'المستخدم', value: newMessage.author?.tag || 'غير معروف', inline: true },
      { name: 'القناة', value: `${newMessage.channel}`, inline: true },
      { name: 'قبل', value: oldMessage.content?.slice(0, 500) || '*لا يوجد*', inline: false },
      { name: 'بعد', value: newMessage.content?.slice(0, 500) || '*لا يوجد*', inline: false },
    )
    .setTimestamp();
  await sendLog(newMessage.client, 'messageLogChannel', embed);
}
