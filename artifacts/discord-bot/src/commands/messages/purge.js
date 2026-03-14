import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('purge')
  .setDescription('مسح رسائل مستخدم معين')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addIntegerOption(o => o.setName('العدد').setDescription('عدد الرسائل للفحص (1-100)').setMinValue(1).setMaxValue(100))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);

export async function execute(interaction) {
  const target = interaction.options.getUser('المستخدم');
  const amount = interaction.options.getInteger('العدد') || 50;
  try {
    const messages = await interaction.channel.messages.fetch({ limit: amount });
    const toDelete = messages.filter(m => m.author.id === target.id);
    const deleted = await interaction.channel.bulkDelete(toDelete, true);
    await interaction.reply({ embeds: [successEmbed('تم المسح', `تم مسح **${deleted.size}** رسالة لـ ${target.tag}.`)], ephemeral: true });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر مسح الرسائل.')], ephemeral: true });
  }
}
