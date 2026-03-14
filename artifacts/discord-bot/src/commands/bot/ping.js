import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('ping')
  .setDescription('قياس سرعة استجابة البوت');

export async function execute(interaction) {
  const sent = await interaction.reply({ content: '...جارٍ القياس', fetchReply: true });
  const ping = sent.createdTimestamp - interaction.createdTimestamp;
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle('🏓 Pong!')
    .addFields(
      { name: '⏱️ زمن الاستجابة', value: `${ping}ms`, inline: true },
      { name: '💓 نبضات القلب', value: `${Math.round(interaction.client.ws.ping)}ms`, inline: true },
    )
    .setTimestamp();
  await interaction.editReply({ content: null, embeds: [embed] });
}
