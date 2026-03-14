import { SlashCommandBuilder, PermissionFlagsBits, ChannelType, EmbedBuilder, ButtonBuilder, ButtonStyle, ActionRowBuilder } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { tickets } from '../../utils/store.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('ticket')
  .setDescription('فتح تذكرة دعم جديدة')
  .addStringOption(o => o.setName('الموضوع').setDescription('موضوع التذكرة').setRequired(true));

export async function execute(interaction) {
  const topic = interaction.options.getString('الموضوع');
  const existing = interaction.guild.channels.cache.find(c => c.name === `ticket-${interaction.user.id}`);
  if (existing) return interaction.reply({ embeds: [errorEmbed('خطأ', `لديك تذكرة مفتوحة بالفعل: ${existing}`)], ephemeral: true });

  const category = config.ticketCategory ? interaction.guild.channels.cache.get(config.ticketCategory) : null;
  try {
    const channel = await interaction.guild.channels.create({
      name: `ticket-${interaction.user.username}`,
      type: ChannelType.GuildText,
      parent: category,
      permissionOverwrites: [
        { id: interaction.guild.id, deny: ['ViewChannel'] },
        { id: interaction.user.id, allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'] },
        { id: interaction.client.user.id, allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'] },
      ],
    });

    tickets.set(channel.id, { userId: interaction.user.id, topic, claimedBy: null });

    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle('🎫 تذكرة دعم')
      .setDescription(`مرحباً ${interaction.user}!\n**الموضوع:** ${topic}\n\nسيتم الرد عليك قريباً. يرجى وصف مشكلتك بالتفصيل.`)
      .setTimestamp();

    const closeBtn = new ButtonBuilder().setCustomId('close_ticket').setLabel('إغلاق التذكرة').setStyle(ButtonStyle.Danger).setEmoji('🔒');
    const claimBtn = new ButtonBuilder().setCustomId('claim_ticket').setLabel('استلام التذكرة').setStyle(ButtonStyle.Primary).setEmoji('✋');
    const row = new ActionRowBuilder().addComponents(closeBtn, claimBtn);

    await channel.send({ content: `${interaction.user}`, embeds: [embed], components: [row] });
    await interaction.reply({ embeds: [successEmbed('تم فتح التذكرة', `تم إنشاء تذكرتك: ${channel}`)], ephemeral: true });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر إنشاء التذكرة.')], ephemeral: true });
  }
}
