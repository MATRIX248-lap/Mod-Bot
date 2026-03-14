import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('clear')
  .setDescription('مسح رسائل من القناة')
  .addIntegerOption(o => o.setName('العدد').setDescription('عدد الرسائل (1-100)').setRequired(true).setMinValue(1).setMaxValue(100))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);

export async function execute(interaction) {
  const amount = interaction.options.getInteger('العدد');
  try {
    const deleted = await interaction.channel.bulkDelete(amount, true);
    await interaction.reply({ embeds: [successEmbed('تم المسح', `تم مسح **${deleted.size}** رسالة.`)], ephemeral: true });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر مسح الرسائل. قد تكون قديمة جداً (أكثر من 14 يوم).')], ephemeral: true });
  }
}
