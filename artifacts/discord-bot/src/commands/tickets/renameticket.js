import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { tickets } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('renameticket')
  .setDescription('إعادة تسمية التذكرة')
  .addStringOption(o => o.setName('الاسم').setDescription('الاسم الجديد').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction) {
  if (!tickets.has(interaction.channel.id))
    return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذه القناة ليست تذكرة.')], ephemeral: true });
  const name = interaction.options.getString('الاسم');
  await interaction.channel.setName(name);
  await interaction.reply({ embeds: [successEmbed('تم التغيير', `تم تغيير اسم التذكرة إلى **${name}**.`)] });
}
