import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('botinfo')
  .setDescription('معلومات عن البوت');

export async function execute(interaction) {
  const client = interaction.client;
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle('🤖 معلومات البوت')
    .setThumbnail(client.user.displayAvatarURL())
    .addFields(
      { name: 'الاسم', value: client.user.tag, inline: true },
      { name: 'المعرف', value: client.user.id, inline: true },
      { name: 'السيرفرات', value: `${client.guilds.cache.size}`, inline: true },
      { name: 'الأعضاء', value: `${client.guilds.cache.reduce((a, g) => a + g.memberCount, 0)}`, inline: true },
      { name: 'الأوامر', value: `${client.commands.size}`, inline: true },
      { name: 'المكتبة', value: 'Discord.js v14', inline: true },
      { name: 'Node.js', value: process.version, inline: true },
      { name: 'وقت التشغيل', value: `<t:${Math.floor((Date.now() - client.uptime) / 1000)}:R>`, inline: true },
    )
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
