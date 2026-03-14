import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('uptime')
  .setDescription('وقت تشغيل البوت');

export async function execute(interaction) {
  const uptime = interaction.client.uptime;
  const d = Math.floor(uptime / 86400000);
  const h = Math.floor((uptime % 86400000) / 3600000);
  const m = Math.floor((uptime % 3600000) / 60000);
  const s = Math.floor((uptime % 60000) / 1000);
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle('⏱️ وقت التشغيل')
    .setDescription(`**${d}** أيام، **${h}** ساعات، **${m}** دقائق، **${s}** ثوانٍ`)
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
