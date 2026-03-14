import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } from 'discord.js';
import { errorEmbed } from '../../utils/embed.js';
import { warnings } from '../../utils/store.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('warnings')
  .setDescription('عرض تحذيرات مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });

  const key = `${interaction.guild.id}-${target.id}`;
  const userWarnings = warnings.get(key) || [];

  const embed = new EmbedBuilder()
    .setColor(config.colors.warning)
    .setTitle(`⚠️ تحذيرات ${target.user.tag}`)
    .setDescription(userWarnings.length === 0 ? 'لا توجد تحذيرات.' : userWarnings.map((w, i) => `**${i + 1}.** ${w.reason}\n> المشرف: ${w.moderator} | التاريخ: ${new Date(w.date).toLocaleDateString('ar')}`).join('\n\n'))
    .setFooter({ text: `إجمالي التحذيرات: ${userWarnings.length}` })
    .setTimestamp();

  await interaction.reply({ embeds: [embed] });
}
