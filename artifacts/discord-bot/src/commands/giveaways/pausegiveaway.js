import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { giveaways } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('pausegiveaway')
  .setDescription('إيقاف سحب مؤقتاً')
  .addStringOption(o => o.setName('معرف_الرسالة').setDescription('ID رسالة السحب').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export async function execute(interaction) {
  const msgId = interaction.options.getString('معرف_الرسالة');
  const giveaway = giveaways.get(msgId);
  if (!giveaway) return interaction.reply({ embeds: [errorEmbed('خطأ', 'السحب غير موجود.')], ephemeral: true });
  giveaway.paused = true;
  await interaction.reply({ embeds: [successEmbed('تم الإيقاف', 'تم إيقاف السحب مؤقتاً.')] });
}
