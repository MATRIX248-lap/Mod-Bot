import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } from 'discord.js';
import { errorEmbed } from '../../utils/embed.js';
import { giveaways } from '../../utils/store.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('endgiveaway')
  .setDescription('إنهاء سحب مبكراً')
  .addStringOption(o => o.setName('معرف_الرسالة').setDescription('ID رسالة السحب').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export async function execute(interaction) {
  const msgId = interaction.options.getString('معرف_الرسالة');
  const giveaway = giveaways.get(msgId);
  if (!giveaway) return interaction.reply({ embeds: [errorEmbed('خطأ', 'لم يتم العثور على سحب بهذا المعرف.')], ephemeral: true });

  const channel = await interaction.client.channels.fetch(giveaway.channelId);
  const msg = await channel.messages.fetch(msgId);
  const reactions = msg.reactions.cache.get('🎉');
  const users = reactions ? (await reactions.users.fetch()).filter(u => !u.bot) : new Map();
  const usersArray = [...users.values()];
  const picked = usersArray.sort(() => Math.random() - 0.5).slice(0, giveaway.winners);

  const endEmbed = new EmbedBuilder()
    .setColor(config.colors.success)
    .setTitle(`🎉 انتهى السحب: ${giveaway.prize}`)
    .setDescription(picked.length > 0 ? `**الفائزون:** ${picked.map(u => u.toString()).join(', ')}` : 'لم يشارك أحد!')
    .setTimestamp();
  await msg.edit({ embeds: [endEmbed] });
  if (picked.length > 0) await channel.send(`🎉 مبروك ${picked.map(u => u.toString()).join(', ')}! فزتم بـ **${giveaway.prize}**!`);
  giveaways.delete(msgId);
  await interaction.reply({ content: '✅ تم إنهاء السحب.', ephemeral: true });
}
