import { errorEmbed } from '../utils/embed.js';
import { tickets } from '../utils/store.js';
import { ChannelType } from 'discord.js';
import config from '../config/config.js';

export const name = 'interactionCreate';
export const once = false;

export async function execute(interaction) {
  if (interaction.isChatInputCommand()) {
    const command = interaction.client.commands.get(interaction.commandName);
    if (!command) return;
    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(`خطأ في تنفيذ الأمر ${interaction.commandName}:`, error);
      const embed = errorEmbed('حدث خطأ', 'حدث خطأ أثناء تنفيذ الأمر. يرجى المحاولة مرة أخرى.');
      try {
        if (interaction.replied || interaction.deferred) {
          await interaction.followUp({ embeds: [embed], ephemeral: true });
        } else {
          await interaction.reply({ embeds: [embed], ephemeral: true });
        }
      } catch {}
    }
  }

  if (interaction.isButton()) {
    if (interaction.customId === 'close_ticket') {
      if (!tickets.has(interaction.channel.id))
        return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذه القناة ليست تذكرة.')], ephemeral: true });
      await interaction.reply({ content: '🔒 سيتم إغلاق التذكرة خلال 5 ثوانٍ...' });
      tickets.delete(interaction.channel.id);
      setTimeout(() => interaction.channel.delete().catch(() => {}), 5000);
    }

    if (interaction.customId === 'claim_ticket') {
      const ticket = tickets.get(interaction.channel.id);
      if (!ticket) return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذه القناة ليست تذكرة.')], ephemeral: true });
      if (ticket.claimedBy) return interaction.reply({ embeds: [errorEmbed('خطأ', `التذكرة مستلمة من <@${ticket.claimedBy}>.`)], ephemeral: true });
      ticket.claimedBy = interaction.user.id;
      await interaction.reply({ content: `✅ ${interaction.user} استلم هذه التذكرة.` });
    }

    if (interaction.customId === 'open_ticket') {
      const existing = interaction.guild.channels.cache.find(c => c.name === `ticket-${interaction.user.username}`);
      if (existing) return interaction.reply({ embeds: [errorEmbed('خطأ', `لديك تذكرة مفتوحة: ${existing}`)], ephemeral: true });
      try {
        const category = config.ticketCategory ? interaction.guild.channels.cache.get(config.ticketCategory) : null;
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
        tickets.set(channel.id, { userId: interaction.user.id, topic: 'عبر اللوحة', claimedBy: null });
        await channel.send(`${interaction.user} مرحباً! سيتم الرد عليك قريباً. يرجى وصف مشكلتك.`);
        await interaction.reply({ content: `✅ تم فتح تذكرتك: ${channel}`, ephemeral: true });
      } catch {
        await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر إنشاء التذكرة.')], ephemeral: true });
      }
    }
  }
}
