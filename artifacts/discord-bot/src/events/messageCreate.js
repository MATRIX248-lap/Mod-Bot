import config from '../config/config.js';
import { spamTracker } from '../utils/store.js';
import { EmbedBuilder } from 'discord.js';

const URL_REGEX = /https?:\/\/[^\s]+/gi;
const INVITE_REGEX = /discord\.gg\/[^\s]+|discord\.com\/invite\/[^\s]+/gi;

export const name = 'messageCreate';
export const once = false;

export async function execute(message) {
  if (message.author.bot) return;
  if (!message.guild) return;
  if (message.member?.permissions.has('Administrator')) return;

  if (config.antilink.enabled && URL_REGEX.test(message.content)) {
    await message.delete().catch(() => {});
    return message.channel.send({ embeds: [new EmbedBuilder().setColor(0xED4245).setDescription(`⚠️ ${message.author} لا يُسمح بإرسال الروابط في هذا السيرفر.`)] });
  }

  if (config.antiinvite.enabled && INVITE_REGEX.test(message.content)) {
    await message.delete().catch(() => {});
    return message.channel.send({ embeds: [new EmbedBuilder().setColor(0xED4245).setDescription(`⚠️ ${message.author} لا يُسمح بإرسال دعوات ديسكورد.`)] });
  }

  if (config.capsfilter.enabled) {
    const letters = message.content.replace(/[^a-zA-Z]/g, '');
    if (letters.length > 8) {
      const upper = letters.replace(/[^A-Z]/g, '').length;
      if ((upper / letters.length) * 100 >= config.capsfilter.percent) {
        await message.delete().catch(() => {});
        return message.channel.send({ embeds: [new EmbedBuilder().setColor(0xFEE75C).setDescription(`⚠️ ${message.author} الرجاء عدم استخدام الحروف الكبيرة بشكل مفرط.`)] });
      }
    }
  }

  if (config.antispam.enabled) {
    const key = `${message.guild.id}-${message.author.id}`;
    const now = Date.now();
    if (!spamTracker.has(key)) spamTracker.set(key, []);
    const timestamps = spamTracker.get(key).filter(t => now - t < config.antispam.interval);
    timestamps.push(now);
    spamTracker.set(key, timestamps);
    if (timestamps.length > config.antispam.maxMessages) {
      try {
        await message.member.timeout(60000, 'سبام');
        await message.channel.send({ embeds: [new EmbedBuilder().setColor(0xED4245).setDescription(`🔇 تم كتم ${message.author} بسبب السبام.`)] });
      } catch {}
      spamTracker.delete(key);
    }
  }
}
