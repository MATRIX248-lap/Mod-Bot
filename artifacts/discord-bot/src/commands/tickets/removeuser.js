import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { tickets } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('removeuser')
  .setDescription('إزالة مستخدم من التذكرة')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction) {
  if (!tickets.has(interaction.channel.id))
    return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذه القناة ليست تذكرة.')], ephemeral: true });
  const user = interaction.options.getUser('المستخدم');
  await interaction.channel.permissionOverwrites.edit(user, { ViewChannel: false });
  await interaction.reply({ embeds: [successEmbed('تمت الإزالة', `تمت إزالة ${user} من التذكرة.`)] });
}
