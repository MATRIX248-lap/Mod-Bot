import { SlashCommandBuilder, EmbedBuilder, PermissionsBitField } from 'discord.js';
import config from '../../config/config.js';

const arabicPerms = {
  Administrator: 'مدير',
  ManageGuild: 'إدارة السيرفر',
  ManageRoles: 'إدارة الرتب',
  ManageChannels: 'إدارة القنوات',
  KickMembers: 'طرد الأعضاء',
  BanMembers: 'حظر الأعضاء',
  ManageMessages: 'إدارة الرسائل',
  MuteMembers: 'كتم الأعضاء',
  ModerateMembers: 'الإشراف',
  ViewAuditLog: 'عرض سجل الإجراءات',
  SendMessages: 'إرسال الرسائل',
  ReadMessageHistory: 'قراءة تاريخ الرسائل',
  Connect: 'الاتصال بالقنوات الصوتية',
  Speak: 'التحدث',
};

export const data = new SlashCommandBuilder()
  .setName('permissions')
  .setDescription('عرض صلاحيات مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم'));

export async function execute(interaction) {
  const member = interaction.options.getMember('المستخدم') || interaction.member;
  const perms = member.permissions.toArray().map(p => arabicPerms[p] || p).join('\n') || 'لا توجد صلاحيات خاصة';
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`🔑 صلاحيات ${member.user.tag}`)
    .setDescription(perms)
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
