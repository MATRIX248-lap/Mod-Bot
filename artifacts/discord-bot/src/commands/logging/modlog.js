import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('modlog')
  .setDescription('تعيين قناة سجل الإشراف')
  .addChannelOption(o => o.setName('القناة').setDescription('القناة').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const channel = interaction.options.getChannel('القناة');
  config.modLogChannel = channel.id;
  await interaction.reply({ embeds: [successEmbed('تم التعيين', `تم تعيين ${channel} كقناة سجل الإشراف.`)] });
}
