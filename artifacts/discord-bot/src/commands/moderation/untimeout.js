import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { sendModLog } from '../../utils/logger.js';

export const data = new SlashCommandBuilder()
  .setName('untimeout')
  .setDescription('رفع الكتم المؤقت عن مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addStringOption(o => o.setName('السبب').setDescription('السبب'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';

  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });
  if (!target.isCommunicationDisabled()) return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذا المستخدم غير مكتوم.')], ephemeral: true });

  await target.timeout(null, reason);
  await sendModLog(interaction.client, '🔊 رفع كتم', interaction.user, target.user, reason);
  await interaction.reply({ embeds: [successEmbed('تم رفع الكتم', `تم رفع الكتم عن ${target.user.tag}.\n**السبب:** ${reason}`)] });
}
