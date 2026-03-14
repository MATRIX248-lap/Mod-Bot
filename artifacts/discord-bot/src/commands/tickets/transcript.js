import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { tickets } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('transcript')
  .setDescription('حفظ نسخة من التذكرة')
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels);

export async function execute(interaction) {
  if (!tickets.has(interaction.channel.id))
    return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذه القناة ليست تذكرة.')], ephemeral: true });
  const messages = await interaction.channel.messages.fetch({ limit: 100 });
  const transcript = messages.reverse().map(m => `[${new Date(m.createdTimestamp).toLocaleString('ar')}] ${m.author.tag}: ${m.content}`).join('\n');
  const buffer = Buffer.from(transcript, 'utf-8');
  await interaction.reply({
    embeds: [successEmbed('النسخة المحفوظة', 'تم إنشاء نسخة من التذكرة.')],
    files: [{ attachment: buffer, name: `transcript-${interaction.channel.name}.txt` }],
  });
}
