import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('restart')
  .setDescription('إعادة تشغيل البوت')
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  await interaction.reply({ embeds: [successEmbed('إعادة التشغيل', 'جارٍ إعادة تشغيل البوت...')] });
  setTimeout(() => process.exit(0), 2000);
}
