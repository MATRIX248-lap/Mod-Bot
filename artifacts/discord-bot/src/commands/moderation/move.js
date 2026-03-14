import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('move')
  .setDescription('نقل مستخدم إلى قناة صوتية')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addChannelOption(o => o.setName('القناة').setDescription('القناة الصوتية المستهدفة').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.MoveMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const channel = interaction.options.getChannel('القناة');
  if (!target?.voice?.channel) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم ليس في قناة صوتية.')], ephemeral: true });
  try {
    await target.voice.setChannel(channel);
    await interaction.reply({ embeds: [successEmbed('تم النقل', `تم نقل ${target.user.tag} إلى ${channel}.`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر نقل المستخدم.')], ephemeral: true });
  }
}
