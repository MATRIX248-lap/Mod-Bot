import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('removeroleall')
  .setDescription('إزالة رتبة من جميع الأعضاء')
  .addRoleOption(o => o.setName('الرتبة').setDescription('الرتبة').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const role = interaction.options.getRole('الرتبة');
  await interaction.deferReply();
  let count = 0;
  for (const member of interaction.guild.members.cache.values()) {
    if (member.roles.cache.has(role.id)) {
      try { await member.roles.remove(role); count++; } catch {}
    }
  }
  await interaction.editReply({ embeds: [successEmbed('تمت العملية', `تمت إزالة رتبة **${role.name}** من **${count}** عضو.`)] });
}
