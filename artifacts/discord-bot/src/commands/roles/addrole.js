import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('addrole')
  .setDescription('إضافة رتبة لمستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addRoleOption(o => o.setName('الرتبة').setDescription('الرتبة').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const role = interaction.options.getRole('الرتبة');
  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });
  if (role.position >= interaction.guild.members.me.roles.highest.position)
    return interaction.reply({ embeds: [errorEmbed('خطأ', 'الرتبة أعلى من رتبة البوت.')], ephemeral: true });
  try {
    await target.roles.add(role);
    await interaction.reply({ embeds: [successEmbed('تمت الإضافة', `تمت إضافة رتبة **${role.name}** لـ ${target.user.tag}.`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر إضافة الرتبة.')], ephemeral: true });
  }
}
