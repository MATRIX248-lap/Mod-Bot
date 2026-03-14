import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('avatar')
  .setDescription('عرض صورة مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم'));

export async function execute(interaction) {
  const user = interaction.options.getUser('المستخدم') || interaction.user;
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`🖼️ صورة ${user.tag}`)
    .setImage(user.displayAvatarURL({ size: 1024 }))
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
