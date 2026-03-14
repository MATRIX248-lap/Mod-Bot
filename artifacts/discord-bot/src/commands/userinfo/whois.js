import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';
import { warnings } from '../../utils/store.js';

export const data = new SlashCommandBuilder()
  .setName('whois')
  .setDescription('تفاصيل كاملة عن مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم'));

export async function execute(interaction) {
  const member = interaction.options.getMember('المستخدم') || interaction.member;
  const user = member.user;
  const key = `${interaction.guild.id}-${user.id}`;
  const userWarnings = warnings.get(key) || [];

  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`🔍 من هو ${user.tag}؟`)
    .setThumbnail(user.displayAvatarURL({ size: 256 }))
    .addFields(
      { name: 'المعرف', value: user.id, inline: true },
      { name: 'بوت', value: user.bot ? 'نعم' : 'لا', inline: true },
      { name: 'التحذيرات', value: `${userWarnings.length}`, inline: true },
      { name: 'تاريخ إنشاء الحساب', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`, inline: false },
      { name: 'تاريخ الانضمام', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`, inline: false },
      { name: 'أعلى رتبة', value: `${member.roles.highest}`, inline: true },
    )
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
