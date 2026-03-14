import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('reroll')
  .setDescription('إعادة سحب الفائز')
  .addStringOption(o => o.setName('معرف_الرسالة').setDescription('ID رسالة السحب').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export async function execute(interaction) {
  const msgId = interaction.options.getString('معرف_الرسالة');
  try {
    const msg = await interaction.channel.messages.fetch(msgId);
    const reactions = msg.reactions.cache.get('🎉');
    const users = reactions ? (await reactions.users.fetch()).filter(u => !u.bot) : new Map();
    const usersArray = [...users.values()];
    if (!usersArray.length) return interaction.reply({ embeds: [errorEmbed('خطأ', 'لا يوجد مشاركون.')], ephemeral: true });
    const winner = usersArray[Math.floor(Math.random() * usersArray.length)];
    await interaction.reply(`🎉 الفائز الجديد هو ${winner}! مبروك!`);
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر إعادة السحب.')], ephemeral: true });
  }
}
