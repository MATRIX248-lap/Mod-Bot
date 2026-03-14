import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('userinfo')
  .setDescription('معلومات عن مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم (اتركه فارغاً لمعلوماتك)'));

export async function execute(interaction) {
  const member = interaction.options.getMember('المستخدم') || interaction.member;
  const user = member.user;
  const roles = member.roles.cache.filter(r => r.id !== interaction.guild.id).map(r => r.toString()).join(', ') || 'لا توجد رتب';

  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`👤 معلومات ${user.tag}`)
    .setThumbnail(user.displayAvatarURL({ size: 256 }))
    .addFields(
      { name: 'الاسم', value: user.tag, inline: true },
      { name: 'المعرف', value: user.id, inline: true },
      { name: 'الاسم في السيرفر', value: member.displayName, inline: true },
      { name: 'تاريخ إنشاء الحساب', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:F>`, inline: false },
      { name: 'تاريخ الانضمام', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>`, inline: false },
      { name: `الرتب (${member.roles.cache.size - 1})`, value: roles.slice(0, 1000), inline: false },
    )
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
