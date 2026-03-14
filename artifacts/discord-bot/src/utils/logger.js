import config from '../config/config.js';
import { modLogEmbed } from './embed.js';

export async function sendModLog(client, action, moderator, target, reason, extra = {}) {
  const channelId = config.modLogChannel;
  if (!channelId) return;

  try {
    const channel = await client.channels.fetch(channelId);
    if (!channel) return;
    const embed = modLogEmbed(action, moderator, target, reason, extra);
    await channel.send({ embeds: [embed] });
  } catch (e) {
    console.error('خطأ في إرسال سجل الإشراف:', e.message);
  }
}

export async function sendLog(client, channelKey, embed) {
  const channelId = config[channelKey];
  if (!channelId) return;
  try {
    const channel = await client.channels.fetch(channelId);
    if (!channel) return;
    await channel.send({ embeds: [embed] });
  } catch (e) {
    console.error(`خطأ في إرسال السجل (${channelKey}):`, e.message);
  }
}
