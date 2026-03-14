import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { sendModLog } from '../../utils/logger.js';

export const data = new SlashCommandBuilder()
  .setName('tempban')
  .setDescription('حظر مؤقت لمستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addIntegerOption(o => o.setName('المدة').setDescription('المدة بالدقائق').setRequired(true).setMinValue(1))
  .addStringOption(o => o.setName('السبب').setDescription('السبب'))
  .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const minutes = interaction.options.getInteger('المدة');
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';

  if (!target?.bannable) return interaction.reply({ embeds: [errorEmbed('خطأ', 'لا يمكن حظر هذا المستخدم.')], ephemeral: true });

  await target.ban({ deleteMessageDays: 0, reason });
  await sendModLog(interaction.client, '⏱️ حظر مؤقت', interaction.user, target.user, reason, { 'المدة': `${minutes} دقيقة` });
  await interaction.reply({ embeds: [successEmbed('تم الحظر المؤقت', `تم حظر ${target.user.tag} لمدة **${minutes}** دقيقة.\n**السبب:** ${reason}`)] });

  setTimeout(async () => {
    try {
      await interaction.guild.members.unban(target.id, 'انتهاء مدة الحظر المؤقت');
    } catch {}
  }, minutes * 60 * 1000);
}
