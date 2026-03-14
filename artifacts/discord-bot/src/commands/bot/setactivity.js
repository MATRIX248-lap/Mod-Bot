import { SlashCommandBuilder, PermissionFlagsBits, ActivityType } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('setactivity')
  .setDescription('تغيير نشاط البوت')
  .addStringOption(o => o.setName('النص').setDescription('نص النشاط').setRequired(true))
  .addStringOption(o => o.setName('النوع').setDescription('نوع النشاط')
    .addChoices(
      { name: 'يلعب', value: 'Playing' },
      { name: 'يشاهد', value: 'Watching' },
      { name: 'يستمع', value: 'Listening' },
      { name: 'يتنافس', value: 'Competing' },
    ))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const text = interaction.options.getString('النص');
  const type = interaction.options.getString('النوع') || 'Playing';
  interaction.client.user.setActivity(text, { type: ActivityType[type] });
  await interaction.reply({ embeds: [successEmbed('تم التغيير', `تم تغيير نشاط البوت إلى: **${type} ${text}**`)] });
}
