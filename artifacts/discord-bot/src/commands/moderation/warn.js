import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { sendModLog } from '../../utils/logger.js';
import { warnings } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('warn')
  .setDescription('تحذير مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addStringOption(o => o.setName('السبب').setDescription('سبب التحذير').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const reason = interaction.options.getString('السبب');

  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });

  const key = `${interaction.guild.id}-${target.id}`;
  if (!warnings.has(key)) warnings.set(key, []);
  const userWarnings = warnings.get(key);
  userWarnings.push({ reason, moderator: interaction.user.tag, date: new Date().toISOString(), id: Date.now() });

  await sendModLog(interaction.client, '⚠️ تحذير', interaction.user, target.user, reason, { 'عدد التحذيرات': userWarnings.length });
  await interaction.reply({ embeds: [successEmbed('تم التحذير', `تم تحذير ${target.user.tag}\n**السبب:** ${reason}\n**إجمالي التحذيرات:** ${userWarnings.length}`)] });
}
