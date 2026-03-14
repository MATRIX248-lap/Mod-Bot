import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { tickets } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('claimticket')
  .setDescription('استلام التذكرة')
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction) {
  const ticket = tickets.get(interaction.channel.id);
  if (!ticket) return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذه القناة ليست تذكرة.')], ephemeral: true });
  if (ticket.claimedBy) return interaction.reply({ embeds: [errorEmbed('خطأ', `التذكرة مستلمة بالفعل من <@${ticket.claimedBy}>.`)], ephemeral: true });
  ticket.claimedBy = interaction.user.id;
  await interaction.reply({ embeds: [successEmbed('تم الاستلام', `${interaction.user} استلم هذه التذكرة.`)] });
}
