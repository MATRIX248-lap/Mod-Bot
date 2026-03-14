import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { tickets } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('adduser')
  .setDescription('إضافة مستخدم إلى التذكرة')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction) {
  if (!tickets.has(interaction.channel.id))
    return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذه القناة ليست تذكرة.')], ephemeral: true });
  const user = interaction.options.getUser('المستخدم');
  await interaction.channel.permissionOverwrites.edit(user, { ViewChannel: true, SendMessages: true });
  await interaction.reply({ embeds: [successEmbed('تمت الإضافة', `تمت إضافة ${user} إلى التذكرة.`)] });
}
