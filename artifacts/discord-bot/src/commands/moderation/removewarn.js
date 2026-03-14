import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { warnings } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('removewarn')
  .setDescription('حذف تحذير محدد من مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addIntegerOption(o => o.setName('رقم_التحذير').setDescription('رقم التحذير').setRequired(true).setMinValue(1))
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const num = interaction.options.getInteger('رقم_التحذير');
  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });

  const key = `${interaction.guild.id}-${target.id}`;
  const userWarnings = warnings.get(key) || [];
  if (num > userWarnings.length) return interaction.reply({ embeds: [errorEmbed('خطأ', `رقم التحذير غير صحيح. المستخدم لديه ${userWarnings.length} تحذيرات.`)], ephemeral: true });

  userWarnings.splice(num - 1, 1);
  warnings.set(key, userWarnings);
  await interaction.reply({ embeds: [successEmbed('تم الحذف', `تم حذف التحذير رقم ${num} من ${target.user.tag}.`)] });
}
