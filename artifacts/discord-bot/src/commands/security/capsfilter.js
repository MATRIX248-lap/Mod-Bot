import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('capsfilter')
  .setDescription('تفعيل/تعطيل فلتر الحروف الكبيرة')
  .addStringOption(o => o.setName('الحالة').setDescription('on أو off').setRequired(true).addChoices({ name: 'تشغيل', value: 'on' }, { name: 'إيقاف', value: 'off' }))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const state = interaction.options.getString('الحالة') === 'on';
  config.capsfilter.enabled = state;
  await interaction.reply({ embeds: [successEmbed('فلتر الحروف الكبيرة', `تم **${state ? 'تفعيل' : 'تعطيل'}** فلتر الحروف الكبيرة.`)] });
}
