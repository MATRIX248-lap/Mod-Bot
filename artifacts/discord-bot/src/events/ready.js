import { EmbedBuilder } from 'discord.js';

export const name = 'clientReady';
export const once = true;

export async function execute(client) {
  console.log(`✅ البوت جاهز! تم تسجيل الدخول كـ ${client.user.tag}`);
  client.user.setActivity('يحمي السيرفر 🛡️', { type: 3 });
}
