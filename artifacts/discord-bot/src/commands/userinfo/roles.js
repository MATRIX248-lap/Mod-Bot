import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('roles')
  .setDescription('عرض رتب مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم'));

export async function execute(interaction) {
  const member = interaction.options.getMember('المستخدم') || interaction.member;
  const roles = member.roles.cache.filter(r => r.id !== interaction.guild.id).sort((a, b) => b.position - a.position).map(r => r.toString()).join(', ') || 'لا توجد رتب';
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`🏷️ رتب ${member.user.tag}`)
    .setDescription(roles.slice(0, 2000))
    .setFooter({ text: `إجمالي الرتب: ${member.roles.cache.size - 1}` })
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
