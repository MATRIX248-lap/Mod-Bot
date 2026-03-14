import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('resetnick')
  .setDescription('إعادة تعيين اسم مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageNicknames);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });
  try {
    await target.setNickname(null);
    await interaction.reply({ embeds: [successEmbed('تم الإعادة', `تم إعادة تعيين اسم ${target.user.tag}.`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر إعادة تعيين الاسم.')], ephemeral: true });
  }
}
