import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { reactionRoles } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('reactionrole')
  .setDescription('إضافة رتبة برد الفعل')
  .addStringOption(o => o.setName('معرف_الرسالة').setDescription('ID الرسالة').setRequired(true))
  .addStringOption(o => o.setName('الإيموجي').setDescription('الإيموجي').setRequired(true))
  .addRoleOption(o => o.setName('الرتبة').setDescription('الرتبة').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles);

export async function execute(interaction) {
  const msgId = interaction.options.getString('معرف_الرسالة');
  const emoji = interaction.options.getString('الإيموجي');
  const role = interaction.options.getRole('الرتبة');

  try {
    const message = await interaction.channel.messages.fetch(msgId);
    await message.react(emoji);
    if (!reactionRoles.has(msgId)) reactionRoles.set(msgId, []);
    reactionRoles.get(msgId).push({ emoji, roleId: role.id, guildId: interaction.guild.id });
    await interaction.reply({ embeds: [successEmbed('تم الإضافة', `تمت إضافة رتبة برد الفعل: ${emoji} → ${role.name}`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر إضافة رتبة رد الفعل. تأكد من صحة معرف الرسالة.')], ephemeral: true });
  }
}
