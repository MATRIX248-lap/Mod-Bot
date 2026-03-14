import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';
import { errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('banner')
  .setDescription('عرض بانر مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم'));

export async function execute(interaction) {
  const user = await (interaction.options.getUser('المستخدم') || interaction.user).fetch();
  if (!user.banner) return interaction.reply({ embeds: [errorEmbed('لا يوجد بانر', 'هذا المستخدم لا يملك بانراً.')], ephemeral: true });
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`🖼️ بانر ${user.tag}`)
    .setImage(user.bannerURL({ size: 1024 }))
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
