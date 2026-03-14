import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('lock')
  .setDescription('قفل القناة الحالية')
  .addStringOption(o => o.setName('السبب').setDescription('السبب'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction) {
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';
  try {
    await interaction.channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { SendMessages: false });
    await interaction.reply({ embeds: [successEmbed('🔒 القناة مقفلة', `تم قفل القناة.\n**السبب:** ${reason}`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر قفل القناة.')], ephemeral: true });
  }
}
