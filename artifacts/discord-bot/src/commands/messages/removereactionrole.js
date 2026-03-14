import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed } from '../../utils/embed.js';
import { reactionRoles } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('removereactionrole')
  .setDescription('إزالة رتبة برد الفعل')
  .addStringOption(o => o.setName('معرف_الرسالة').setDescription('ID الرسالة').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles);

export async function execute(interaction) {
  const msgId = interaction.options.getString('معرف_الرسالة');
  reactionRoles.delete(msgId);
  await interaction.reply({ embeds: [successEmbed('تمت الإزالة', `تمت إزالة جميع رتب رد الفعل من الرسالة.`)] });
}
