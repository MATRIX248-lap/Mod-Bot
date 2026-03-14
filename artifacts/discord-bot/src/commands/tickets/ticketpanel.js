import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, ButtonBuilder, ButtonStyle, ActionRowBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('ticketpanel')
  .setDescription('إرسال لوحة التذاكر')
  .addChannelOption(o => o.setName('القناة').setDescription('القناة'))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const channel = interaction.options.getChannel('القناة') || interaction.channel;
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle('🎫 نظام التذاكر')
    .setDescription('اضغط على الزر أدناه لفتح تذكرة دعم.')
    .setTimestamp();
  const btn = new ButtonBuilder().setCustomId('open_ticket').setLabel('افتح تذكرة').setStyle(ButtonStyle.Primary).setEmoji('🎫');
  const row = new ActionRowBuilder().addComponents(btn);
  await channel.send({ embeds: [embed], components: [row] });
  await interaction.reply({ content: '✅ تم إرسال لوحة التذاكر.', ephemeral: true });
}
