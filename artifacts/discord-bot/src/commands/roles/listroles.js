import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('listroles')
  .setDescription('عرض قائمة رتب السيرفر');

export async function execute(interaction) {
  const roles = interaction.guild.roles.cache
    .filter(r => r.id !== interaction.guild.id)
    .sort((a, b) => b.position - a.position)
    .map(r => `${r} (${r.members.size} عضو)`)
    .slice(0, 25);

  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`🏷️ رتب سيرفر ${interaction.guild.name}`)
    .setDescription(roles.join('\n') || 'لا توجد رتب.')
    .setFooter({ text: `إجمالي الرتب: ${interaction.guild.roles.cache.size - 1}` })
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
