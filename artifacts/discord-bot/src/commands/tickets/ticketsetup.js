import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('ticketsetup')
  .setDescription('إعداد نظام التذاكر')
  .addChannelOption(o => o.setName('قناة_السجل').setDescription('قناة سجل التذاكر').setRequired(true))
  .addChannelOption(o => o.setName('الفئة').setDescription('فئة التذاكر'))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const logChannel = interaction.options.getChannel('قناة_السجل');
  const category = interaction.options.getChannel('الفئة');
  config.ticketLogChannel = logChannel.id;
  if (category) config.ticketCategory = category.id;
  await interaction.reply({ embeds: [successEmbed('تم الإعداد', `تم إعداد نظام التذاكر.\nقناة السجل: ${logChannel}${category ? `\nالفئة: ${category}` : ''}`)] });
}
