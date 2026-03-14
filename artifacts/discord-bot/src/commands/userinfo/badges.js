import { SlashCommandBuilder, EmbedBuilder, UserFlags } from 'discord.js';
import config from '../../config/config.js';

const badgeMap = {
  [UserFlags.Staff]: '👨‍💼 موظف ديسكورد',
  [UserFlags.Partner]: '🤝 شريك ديسكورد',
  [UserFlags.Hypesquad]: '🏠 HypeSquad Events',
  [UserFlags.BugHunterLevel1]: '🐛 صياد الأخطاء المستوى 1',
  [UserFlags.BugHunterLevel2]: '🐛 صياد الأخطاء المستوى 2',
  [UserFlags.HypeSquadOnlineHouse1]: '🏠 HypeSquad Bravery',
  [UserFlags.HypeSquadOnlineHouse2]: '🏠 HypeSquad Brilliance',
  [UserFlags.HypeSquadOnlineHouse3]: '🏠 HypeSquad Balance',
  [UserFlags.PremiumEarlySupporter]: '⭐ داعم مبكر للنيترو',
  [UserFlags.VerifiedDeveloper]: '👨‍💻 مطور بوت موثق',
  [UserFlags.ActiveDeveloper]: '💻 مطور نشط',
};

export const data = new SlashCommandBuilder()
  .setName('badges')
  .setDescription('عرض شارات مستخدم')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم'));

export async function execute(interaction) {
  const user = await (interaction.options.getUser('المستخدم') || interaction.user).fetch();
  const userBadges = user.flags?.toArray().map(f => badgeMap[f]).filter(Boolean) || [];
  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`🏅 شارات ${user.tag}`)
    .setDescription(userBadges.length ? userBadges.join('\n') : 'لا توجد شارات.')
    .setTimestamp();
  await interaction.reply({ embeds: [embed] });
}
