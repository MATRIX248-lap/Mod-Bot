import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('membercount')
  .setDescription('عرض عدد أعضاء السيرفر');

export async function execute(interaction) {
  const guild = interaction.guild;
  const members = guild.members.cache;
  const bots = members.filter(m => m.user.bot).size;
  const humans = members.filter(m => !m.user.bot).size;

  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`👥 أعضاء ${guild.name}`)
    .addFields(
      { name: 'إجمالي الأعضاء', value: `${guild.memberCount}`, inline: true },
      { name: 'البشر', value: `${humans}`, inline: true },
      { name: 'البوتات', value: `${bots}`, inline: true },
    )
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
