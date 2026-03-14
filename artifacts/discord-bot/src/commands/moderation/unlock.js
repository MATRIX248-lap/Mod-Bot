import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('unlock')
  .setDescription('فتح القناة الحالية')
  .addStringOption(o => o.setName('السبب').setDescription('السبب'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction) {
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';
  try {
    await interaction.channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { SendMessages: null });
    await interaction.reply({ embeds: [successEmbed('🔓 القناة مفتوحة', `تم فتح القناة.\n**السبب:** ${reason}`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر فتح القناة.')], ephemeral: true });
  }
}
