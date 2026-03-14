import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { sendModLog } from '../../utils/logger.js';

export const data = new SlashCommandBuilder()
  .setName('unmute')
  .setDescription('رفع الكتم عن مستخدم (رتبة الكتم)')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addStringOption(o => o.setName('السبب').setDescription('السبب'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';
  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });

  const muteRole = interaction.guild.roles.cache.find(r => r.name === 'Muted' || r.name === 'مكتوم');
  if (!muteRole || !target.roles.cache.has(muteRole.id))
    return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذا المستخدم غير مكتوم.')], ephemeral: true });

  await target.roles.remove(muteRole, reason);
  await sendModLog(interaction.client, '🔊 رفع كتم', interaction.user, target.user, reason);
  await interaction.reply({ embeds: [successEmbed('تم رفع الكتم', `تم رفع الكتم عن ${target.user.tag}.\n**السبب:** ${reason}`)] });
}
