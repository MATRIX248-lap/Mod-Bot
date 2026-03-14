import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('serverinfo')
  .setDescription('معلومات عن السيرفر');

export async function execute(interaction) {
  const guild = interaction.guild;
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`🏠 معلومات ${guild.name}`)
    .setThumbnail(guild.iconURL({ size: 256 }))
    .addFields(
      { name: 'المعرف', value: guild.id, inline: true },
      { name: 'المالك', value: `<@${guild.ownerId}>`, inline: true },
      { name: 'الأعضاء', value: `${guild.memberCount}`, inline: true },
      { name: 'القنوات', value: `${guild.channels.cache.size}`, inline: true },
      { name: 'الرتب', value: `${guild.roles.cache.size}`, inline: true },
      { name: 'الإيموجي', value: `${guild.emojis.cache.size}`, inline: true },
      { name: 'مستوى البوست', value: `${guild.premiumTier}`, inline: true },
      { name: 'تاريخ الإنشاء', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:F>`, inline: false },
    )
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
