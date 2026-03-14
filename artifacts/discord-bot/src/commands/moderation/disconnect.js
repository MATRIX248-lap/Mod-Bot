import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('disconnect')
  .setDescription('فصل مستخدم من القناة الصوتية')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.MoveMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  if (!target?.voice?.channel) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم ليس في قناة صوتية.')], ephemeral: true });
  try {
    await target.voice.disconnect();
    await interaction.reply({ embeds: [successEmbed('تم الفصل', `تم فصل ${target.user.tag} من القناة الصوتية.`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر فصل المستخدم.')], ephemeral: true });
  }
}
