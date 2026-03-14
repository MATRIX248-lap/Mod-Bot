import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { giveaways } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('resumegiveaway')
  .setDescription('استئناف سحب موقوف')
  .addStringOption(o => o.setName('معرف_الرسالة').setDescription('ID رسالة السحب').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export async function execute(interaction) {
  const msgId = interaction.options.getString('معرف_الرسالة');
  const giveaway = giveaways.get(msgId);
  if (!giveaway) return interaction.reply({ embeds: [errorEmbed('خطأ', 'السحب غير موجود.')], ephemeral: true });
  giveaway.paused = false;
  await interaction.reply({ embeds: [successEmbed('تم الاستئناف', 'تم استئناف السحب.')] });
}
