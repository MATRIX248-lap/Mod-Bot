import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('autorole')
  .setDescription('عرض الرتبة التلقائية الحالية')
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles);

export async function execute(interaction) {
  const roleId = config.autoRoleId;
  if (!roleId) return interaction.reply({ embeds: [successEmbed('الرتبة التلقائية', 'لا توجد رتبة تلقائية مضبوطة. استخدم `/setautorole` لضبطها.')] });
  const role = interaction.guild.roles.cache.get(roleId);
  await interaction.reply({ embeds: [successEmbed('الرتبة التلقائية', `الرتبة التلقائية الحالية: ${role ? role.toString() : 'غير موجودة'}`)] });
}
