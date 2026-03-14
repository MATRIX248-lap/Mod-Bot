import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('removerole')
  .setDescription('إزالة رتبة من مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addRoleOption(o => o.setName('الرتبة').setDescription('الرتبة').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const role = interaction.options.getRole('الرتبة');
  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });
  try {
    await target.roles.remove(role);
    await interaction.reply({ embeds: [successEmbed('تمت الإزالة', `تمت إزالة رتبة **${role.name}** من ${target.user.tag}.`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر إزالة الرتبة.')], ephemeral: true });
  }
}
