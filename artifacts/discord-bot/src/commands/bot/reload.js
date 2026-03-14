import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('reload')
  .setDescription('إعادة تحميل الأوامر')
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  await interaction.reply({ embeds: [successEmbed('إعادة التحميل', 'يرجى إعادة تشغيل البوت لإعادة تحميل الأوامر.')] });
}
