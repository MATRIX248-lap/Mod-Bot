import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('lockdown')
  .setDescription('قفل جميع القنوات في السيرفر')
  .addStringOption(o => o.setName('السبب').setDescription('السبب'))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const reason = interaction.options.getString('السبب') || 'إغلاق شامل';
  await interaction.deferReply();
  let count = 0;
  for (const channel of interaction.guild.channels.cache.values()) {
    if (channel.isTextBased() && !channel.isThread()) {
      try {
        await channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { SendMessages: false });
        count++;
      } catch {}
    }
  }
  await interaction.editReply({ embeds: [successEmbed('🔒 إغلاق شامل', `تم قفل **${count}** قناة.\n**السبب:** ${reason}`)] });
}
