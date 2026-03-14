import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } from 'discord.js';
import { errorEmbed } from '../../utils/embed.js';
import { giveaways } from '../../utils/store.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('giveaway')
  .setDescription('بدء سحب جديد')
  .addStringOption(o => o.setName('الجائزة').setDescription('اسم الجائزة').setRequired(true))
  .addIntegerOption(o => o.setName('المدة').setDescription('المدة بالدقائق').setRequired(true).setMinValue(1))
  .addIntegerOption(o => o.setName('الفائزون').setDescription('عدد الفائزين').setRequired(true).setMinValue(1).setMaxValue(20))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export async function execute(interaction) {
  const prize = interaction.options.getString('الجائزة');
  const minutes = interaction.options.getInteger('المدة');
  const winners = interaction.options.getInteger('الفائزون');
  const endTime = Date.now() + minutes * 60 * 1000;

  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`🎉 سحب: ${prize}`)
    .setDescription(`تفاعل بـ 🎉 للمشاركة!\n\n**الفائزون:** ${winners}\n**المنظم:** ${interaction.user}\n**ينتهي:** <t:${Math.floor(endTime / 1000)}:R>`)
    .setFooter({ text: `ينتهي في: ${new Date(endTime).toLocaleString('ar')}` })
    .setTimestamp(endTime);

  const msg = await interaction.reply({ embeds: [embed], fetchReply: true });
  await msg.react('🎉');

  giveaways.set(msg.id, { prize, winners, endTime, channelId: interaction.channel.id, hostId: interaction.user.id, paused: false, entries: [] });

  setTimeout(async () => {
    const giveaway = giveaways.get(msg.id);
    if (!giveaway || giveaway.paused) return;
    const reactions = msg.reactions.cache.get('🎉');
    const users = reactions ? (await reactions.users.fetch()).filter(u => !u.bot) : new Map();
    const usersArray = [...users.values()];
    const picked = usersArray.sort(() => Math.random() - 0.5).slice(0, winners);
    const endEmbed = new EmbedBuilder()
      .setColor(config.colors.success)
      .setTitle(`🎉 انتهى السحب: ${prize}`)
      .setDescription(picked.length > 0 ? `**الفائزون:** ${picked.map(u => u.toString()).join(', ')}` : 'لم يشارك أحد!')
      .setTimestamp();
    await msg.edit({ embeds: [endEmbed] });
    if (picked.length > 0) await interaction.channel.send(`🎉 مبروك ${picked.map(u => u.toString()).join(', ')}! لقد فزتم بـ **${prize}**!`);
    giveaways.delete(msg.id);
  }, minutes * 60 * 1000);
}
