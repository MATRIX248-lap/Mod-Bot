import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('deletemessage')
  .setDescription('حذف رسالة محددة')
  .addStringOption(o => o.setName('معرف_الرسالة').setDescription('ID الرسالة').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);

export async function execute(interaction) {
  const msgId = interaction.options.getString('معرف_الرسالة');
  try {
    const msg = await interaction.channel.messages.fetch(msgId);
    await msg.delete();
    await interaction.reply({ embeds: [successEmbed('تم الحذف', 'تم حذف الرسالة.')], ephemeral: true });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر حذف الرسالة.')], ephemeral: true });
  }
}
