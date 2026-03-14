import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';
import os from 'os';

export const data = new SlashCommandBuilder()
  .setName('stats')
  .setDescription('إحصائيات البوت والخادم');

export async function execute(interaction) {
  const memUsed = process.memoryUsage().heapUsed / 1024 / 1024;
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle('📊 إحصائيات البوت')
    .addFields(
      { name: 'السيرفرات', value: `${interaction.client.guilds.cache.size}`, inline: true },
      { name: 'الأعضاء', value: `${interaction.client.guilds.cache.reduce((a, g) => a + g.memberCount, 0)}`, inline: true },
      { name: 'الذاكرة المستخدمة', value: `${memUsed.toFixed(2)} MB`, inline: true },
      { name: 'نظام التشغيل', value: os.platform(), inline: true },
      { name: 'Node.js', value: process.version, inline: true },
    )
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
