import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('createrole')
  .setDescription('إنشاء رتبة جديدة')
  .addStringOption(o => o.setName('الاسم').setDescription('اسم الرتبة').setRequired(true))
  .addStringOption(o => o.setName('اللون').setDescription('لون hex مثل #FF0000'))
  .addBooleanOption(o => o.setName('منفصلة').setDescription('عرض الرتبة بشكل منفصل في القائمة الجانبية'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles);

export async function execute(interaction) {
  const name = interaction.options.getString('الاسم');
  const colorInput = interaction.options.getString('اللون') || '#000000';
  const hoist = interaction.options.getBoolean('منفصلة') ?? false;
  const color = parseInt(colorInput.replace('#', ''), 16) || 0x000000;
  try {
    const role = await interaction.guild.roles.create({ name, color, hoist });
    await interaction.reply({ embeds: [successEmbed('تم الإنشاء', `تم إنشاء الرتبة **${role.name}**.`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر إنشاء الرتبة.')], ephemeral: true });
  }
}
