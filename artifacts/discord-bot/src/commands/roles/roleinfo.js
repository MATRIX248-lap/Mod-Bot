import { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('roleinfo')
  .setDescription('معلومات عن رتبة')
  .addRoleOption(o => o.setName('الرتبة').setDescription('الرتبة').setRequired(true));

export async function execute(interaction) {
  const role = interaction.options.getRole('الرتبة');
  const embed = new EmbedBuilder()
    .setColor(role.color || config.colors.primary)
    .setTitle(`🏷️ معلومات الرتبة: ${role.name}`)
    .addFields(
      { name: 'المعرف', value: role.id, inline: true },
      { name: 'اللون', value: role.hexColor, inline: true },
      { name: 'الأعضاء', value: `${role.members.size}`, inline: true },
      { name: 'منفصلة', value: role.hoist ? 'نعم' : 'لا', inline: true },
      { name: 'يمكن المنشن', value: role.mentionable ? 'نعم' : 'لا', inline: true },
      { name: 'تاريخ الإنشاء', value: `<t:${Math.floor(role.createdTimestamp / 1000)}:F>`, inline: false },
    )
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
