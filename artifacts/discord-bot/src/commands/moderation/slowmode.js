import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('slowmode')
  .setDescription('تعيين وضع السلو مود في القناة')
  .addIntegerOption(o => o.setName('الثواني').setDescription('0 لإلغاء، حتى 21600 ثانية').setRequired(true).setMinValue(0).setMaxValue(21600))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction) {
  const seconds = interaction.options.getInteger('الثواني');
  try {
    await interaction.channel.setRateLimitPerUser(seconds);
    const msg = seconds === 0 ? 'تم إلغاء السلو مود.' : `تم تعيين السلو مود إلى **${seconds}** ثانية.`;
    await interaction.reply({ embeds: [successEmbed('السلو مود', msg)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر تعيين السلو مود.')], ephemeral: true });
  }
}
