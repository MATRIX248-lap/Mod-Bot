import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('invite')
  .setDescription('رابط دعوة البوت');

export async function execute(interaction) {
  const link = `https://discord.com/api/oauth2/authorize?client_id=${interaction.client.user.id}&permissions=8&scope=bot%20applications.commands`;
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle('🔗 دعوة البوت')
    .setDescription(`[اضغط هنا لدعوة البوت إلى سيرفرك](${link})`)
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
