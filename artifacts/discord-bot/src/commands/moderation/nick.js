import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('nick')
  .setDescription('تغيير اسم مستخدم في السيرفر')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addStringOption(o => o.setName('الاسم').setDescription('الاسم الجديد').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageNicknames);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const nick = interaction.options.getString('الاسم');
  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });
  try {
    await target.setNickname(nick);
    await interaction.reply({ embeds: [successEmbed('تم التغيير', `تم تغيير اسم ${target.user.tag} إلى **${nick}**.`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر تغيير الاسم.')], ephemeral: true });
  }
}
