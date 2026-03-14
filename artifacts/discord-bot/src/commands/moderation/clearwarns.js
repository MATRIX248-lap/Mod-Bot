import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { warnings } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('clearwarns')
  .setDescription('مسح جميع تحذيرات مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });

  const key = `${interaction.guild.id}-${target.id}`;
  warnings.delete(key);
  await interaction.reply({ embeds: [successEmbed('تم المسح', `تم مسح جميع تحذيرات ${target.user.tag}.`)] });
}
