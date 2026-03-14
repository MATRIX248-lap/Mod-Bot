import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('antiinvite')
  .setDescription('تفعيل/تعطيل الحماية من دعوات الديسكورد')
  .addStringOption(o => o.setName('الحالة').setDescription('on أو off').setRequired(true).addChoices({ name: 'تشغيل', value: 'on' }, { name: 'إيقاف', value: 'off' }))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const state = interaction.options.getString('الحالة') === 'on';
  config.antiinvite.enabled = state;
  await interaction.reply({ embeds: [successEmbed('الحماية من الدعوات', `تم **${state ? 'تفعيل' : 'تعطيل'}** الحماية من دعوات ديسكورد.`)] });
}
