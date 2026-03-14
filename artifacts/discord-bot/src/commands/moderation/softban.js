import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { sendModLog } from '../../utils/logger.js';

export const data = new SlashCommandBuilder()
  .setName('softban')
  .setDescription('سوفت بان: حظر ثم رفع فوري (لحذف الرسائل)')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addStringOption(o => o.setName('السبب').setDescription('السبب'))
  .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';

  if (!target?.bannable) return interaction.reply({ embeds: [errorEmbed('خطأ', 'لا يمكن تنفيذ العملية على هذا المستخدم.')], ephemeral: true });

  await target.ban({ deleteMessageDays: 7, reason });
  await interaction.guild.members.unban(target.id, 'سوفت بان - رفع تلقائي');
  await sendModLog(interaction.client, '🔨 سوفت بان', interaction.user, target.user, reason);
  await interaction.reply({ embeds: [successEmbed('تم السوفت بان', `تم طرد ${target.user.tag} وحذف رسائله من آخر 7 أيام.\n**السبب:** ${reason}`)] });
}
