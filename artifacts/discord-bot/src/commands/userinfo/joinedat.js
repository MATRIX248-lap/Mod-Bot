import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('joinedat')
  .setDescription('متى انضم مستخدم للسيرفر؟')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم'));

export async function execute(interaction) {
  const member = interaction.options.getMember('المستخدم') || interaction.member;
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setDescription(`📅 **${member.user.tag}** انضم في <t:${Math.floor(member.joinedTimestamp / 1000)}:F> (<t:${Math.floor(member.joinedTimestamp / 1000)}:R>)`)
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
