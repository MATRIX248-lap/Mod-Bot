import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('setstatus')
  .setDescription('تغيير حالة البوت')
  .addStringOption(o => o.setName('الحالة').setDescription('الحالة').setRequired(true)
    .addChoices(
      { name: 'متصل', value: 'online' },
      { name: 'غير متاح', value: 'idle' },
      { name: 'مشغول', value: 'dnd' },
      { name: 'غير مرئي', value: 'invisible' },
    ))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const status = interaction.options.getString('الحالة');
  await interaction.client.user.setStatus(status);
  const statusNames = { online: 'متصل', idle: 'غير متاح', dnd: 'مشغول', invisible: 'غير مرئي' };
  await interaction.reply({ embeds: [successEmbed('تم التغيير', `تم تغيير حالة البوت إلى: **${statusNames[status]}**`)] });
}
