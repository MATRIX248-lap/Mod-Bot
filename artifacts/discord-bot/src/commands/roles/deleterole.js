import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('deleterole')
  .setDescription('حذف رتبة')
  .addRoleOption(o => o.setName('الرتبة').setDescription('الرتبة').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles);

export async function execute(interaction) {
  const role = interaction.options.getRole('الرتبة');
  if (role.position >= interaction.guild.members.me.roles.highest.position)
    return interaction.reply({ embeds: [errorEmbed('خطأ', 'الرتبة أعلى من رتبة البوت.')], ephemeral: true });
  try {
    const name = role.name;
    await role.delete();
    await interaction.reply({ embeds: [successEmbed('تم الحذف', `تم حذف الرتبة **${name}**.`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر حذف الرتبة.')], ephemeral: true });
  }
}
