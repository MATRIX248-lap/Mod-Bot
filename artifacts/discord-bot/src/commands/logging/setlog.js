import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('setlog')
  .setDescription('تعيين قناة السجلات الرئيسية')
  .addChannelOption(o => o.setName('القناة').setDescription('قناة السجلات').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const channel = interaction.options.getChannel('القناة');
  config.modLogChannel = channel.id;
  await interaction.reply({ embeds: [successEmbed('تم التعيين', `تم تعيين ${channel} كقناة للسجلات الرئيسية.`)] });
}
