import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { tickets } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('closeticket')
  .setDescription('إغلاق التذكرة الحالية')
  .addStringOption(o => o.setName('السبب').setDescription('سبب الإغلاق'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction) {
  if (!tickets.has(interaction.channel.id))
    return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذه القناة ليست تذكرة.')], ephemeral: true });
  const reason = interaction.options.getString('السبب') || 'تم حل المشكلة';
  await interaction.reply({ embeds: [successEmbed('إغلاق التذكرة', `سيتم إغلاق هذه التذكرة خلال 5 ثوانٍ.\n**السبب:** ${reason}`)] });
  tickets.delete(interaction.channel.id);
  setTimeout(() => interaction.channel.delete().catch(() => {}), 5000);
}
