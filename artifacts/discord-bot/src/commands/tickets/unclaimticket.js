import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { tickets } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('unclaimticket')
  .setDescription('إلغاء استلام التذكرة')
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction) {
  const ticket = tickets.get(interaction.channel.id);
  if (!ticket) return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذه القناة ليست تذكرة.')], ephemeral: true });
  if (!ticket.claimedBy) return interaction.reply({ embeds: [errorEmbed('خطأ', 'التذكرة غير مستلمة.')], ephemeral: true });
  ticket.claimedBy = null;
  await interaction.reply({ embeds: [successEmbed('تم الإلغاء', 'تم إلغاء استلام التذكرة.')] });
}
