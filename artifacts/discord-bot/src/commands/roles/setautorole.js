import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('setautorole')
  .setDescription('تعيين الرتبة التلقائية للأعضاء الجدد')
  .addRoleOption(o => o.setName('الرتبة').setDescription('الرتبة التلقائية').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const role = interaction.options.getRole('الرتبة');
  config.autoRoleId = role.id;
  await interaction.reply({ embeds: [successEmbed('تم التعيين', `تم تعيين ${role} كرتبة تلقائية للأعضاء الجدد.`)] });
}
