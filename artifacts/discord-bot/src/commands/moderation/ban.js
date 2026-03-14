import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { sendModLog } from '../../utils/logger.js';

export const data = new SlashCommandBuilder()
  .setName('ban')
  .setDescription('حظر مستخدم من السيرفر')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم المراد حظره').setRequired(true))
  .addStringOption(o => o.setName('السبب').setDescription('سبب الحظر'))
  .addIntegerOption(o => o.setName('الرسائل').setDescription('حذف رسائل (بالأيام 0-7)').setMinValue(0).setMaxValue(7))
  .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';
  const days = interaction.options.getInteger('الرسائل') || 0;

  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود في السيرفر.')], ephemeral: true });
  if (!target.bannable) return interaction.reply({ embeds: [errorEmbed('خطأ', 'لا يمكن حظر هذا المستخدم.')], ephemeral: true });

  await target.ban({ deleteMessageDays: days, reason });
  await sendModLog(interaction.client, '🔨 حظر', interaction.user, target.user, reason);
  await interaction.reply({ embeds: [successEmbed('تم الحظر', `تم حظر ${target.user.tag}\n**السبب:** ${reason}`)] });
}
