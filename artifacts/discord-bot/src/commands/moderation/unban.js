import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { sendModLog } from '../../utils/logger.js';

export const data = new SlashCommandBuilder()
  .setName('unban')
  .setDescription('رفع الحظر عن مستخدم')
  .addStringOption(o => o.setName('معرف_المستخدم').setDescription('ID المستخدم المحظور').setRequired(true))
  .addStringOption(o => o.setName('السبب').setDescription('سبب رفع الحظر'))
  .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers);

export async function execute(interaction) {
  const userId = interaction.options.getString('معرف_المستخدم');
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';

  try {
    const ban = await interaction.guild.bans.fetch(userId);
    await interaction.guild.members.unban(userId, reason);
    await sendModLog(interaction.client, '✅ رفع حظر', interaction.user, ban.user, reason);
    await interaction.reply({ embeds: [successEmbed('تم رفع الحظر', `تم رفع الحظر عن ${ban.user.tag}\n**السبب:** ${reason}`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير محظور أو المعرف غير صحيح.')], ephemeral: true });
  }
}
