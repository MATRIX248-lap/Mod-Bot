import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('editmessage')
  .setDescription('تعديل رسالة أرسلها البوت')
  .addStringOption(o => o.setName('معرف_الرسالة').setDescription('ID الرسالة').setRequired(true))
  .addStringOption(o => o.setName('النص_الجديد').setDescription('النص الجديد').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);

export async function execute(interaction) {
  const msgId = interaction.options.getString('معرف_الرسالة');
  const newContent = interaction.options.getString('النص_الجديد');
  try {
    const msg = await interaction.channel.messages.fetch(msgId);
    if (msg.author.id !== interaction.client.user.id)
      return interaction.reply({ embeds: [errorEmbed('خطأ', 'يمكنني فقط تعديل رسائل البوت.')], ephemeral: true });
    await msg.edit(newContent);
    await interaction.reply({ embeds: [successEmbed('تم التعديل', 'تم تعديل الرسالة.')], ephemeral: true });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر تعديل الرسالة.')], ephemeral: true });
  }
}
