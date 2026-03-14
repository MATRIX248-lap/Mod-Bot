import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { sendModLog } from '../../utils/logger.js';

export const data = new SlashCommandBuilder()
  .setName('kick')
  .setDescription('طرد مستخدم من السيرفر')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم المراد طرده').setRequired(true))
  .addStringOption(o => o.setName('السبب').setDescription('سبب الطرد'))
  .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';

  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });
  if (!target.kickable) return interaction.reply({ embeds: [errorEmbed('خطأ', 'لا يمكن طرد هذا المستخدم.')], ephemeral: true });

  await target.kick(reason);
  await sendModLog(interaction.client, '👢 طرد', interaction.user, target.user, reason);
  await interaction.reply({ embeds: [successEmbed('تم الطرد', `تم طرد ${target.user.tag}\n**السبب:** ${reason}`)] });
}
