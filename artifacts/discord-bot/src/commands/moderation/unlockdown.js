import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('unlockdown')
  .setDescription('فتح جميع القنوات في السيرفر')
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  await interaction.deferReply();
  let count = 0;
  for (const channel of interaction.guild.channels.cache.values()) {
    if (channel.isTextBased() && !channel.isThread()) {
      try {
        await channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { SendMessages: null });
        count++;
      } catch {}
    }
  }
  await interaction.editReply({ embeds: [successEmbed('🔓 فتح شامل', `تم فتح **${count}** قناة.`)] });
}
