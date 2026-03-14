import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { sendModLog } from '../../utils/logger.js';

export const data = new SlashCommandBuilder()
  .setName('timeout')
  .setDescription('كتم مستخدم مؤقتاً')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addIntegerOption(o => o.setName('المدة').setDescription('المدة بالدقائق').setRequired(true).setMinValue(1).setMaxValue(40320))
  .addStringOption(o => o.setName('السبب').setDescription('السبب'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const minutes = interaction.options.getInteger('المدة');
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';

  if (!target?.moderatable) return interaction.reply({ embeds: [errorEmbed('خطأ', 'لا يمكن كتم هذا المستخدم.')], ephemeral: true });

  const ms = minutes * 60 * 1000;
  await target.timeout(ms, reason);
  await sendModLog(interaction.client, '⏱️ كتم مؤقت', interaction.user, target.user, reason, { 'المدة': `${minutes} دقيقة` });
  await interaction.reply({ embeds: [successEmbed('تم الكتم المؤقت', `تم كتم ${target.user.tag} لمدة **${minutes}** دقيقة.\n**السبب:** ${reason}`)] });
}
