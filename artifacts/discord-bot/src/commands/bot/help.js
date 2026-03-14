import { SlashCommandBuilder, EmbedBuilder, StringSelectMenuBuilder, ActionRowBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('help')
  .setDescription('قائمة الأوامر المتاحة')
  .addStringOption(o => o.setName('الفئة').setDescription('فئة الأوامر')
    .addChoices(
      { name: '🔨 الإشراف', value: 'moderation' },
      { name: '💬 الرسائل', value: 'messages' },
      { name: '🏷️ الرتب', value: 'roles' },
      { name: '👤 معلومات المستخدم', value: 'userinfo' },
      { name: '🛡️ الحماية', value: 'security' },
      { name: '📋 السجلات', value: 'logging' },
      { name: '🎫 التذاكر', value: 'tickets' },
      { name: '🎉 السحوبات', value: 'giveaways' },
      { name: '🤖 البوت', value: 'bot' },
    ));

export async function execute(interaction) {
  const category = interaction.options.getString('الفئة');
  const categories = {
    moderation: { title: '🔨 أوامر الإشراف', commands: '/ban, /unban, /kick, /softban, /timeout, /untimeout, /mute, /unmute, /warn, /warnings, /clearwarns, /removewarn, /tempban, /tempmute, /slowmode, /lock, /unlock, /lockdown, /unlockdown, /nick, /resetnick, /move, /disconnect, /voicekick, /voiceban' },
    messages: { title: '💬 إدارة الرسائل', commands: '/clear, /purge, /deletemessage, /editmessage, /say, /embed, /announce, /poll, /reactionrole, /removereactionrole' },
    roles: { title: '🏷️ إدارة الرتب', commands: '/addrole, /removerole, /createrole, /deleterole, /roleinfo, /listroles, /giveroleall, /removeroleall, /autorole, /setautorole' },
    userinfo: { title: '👤 معلومات المستخدم', commands: '/userinfo, /avatar, /banner, /membercount, /serverinfo, /whois, /joinedat, /roles, /permissions, /badges' },
    security: { title: '🛡️ الحماية والأمان', commands: '/antispam, /antilink, /antiinvite, /antiraid, /capsfilter' },
    logging: { title: '📋 نظام السجلات', commands: '/setlog, /modlog, /messagelog, /memberlog, /voicelog, /serverlog, /editlog, /deletelog, /joinlog, /leavelog' },
    tickets: { title: '🎫 نظام التذاكر', commands: '/ticket, /closeticket, /adduser, /removeuser, /renameticket, /ticketpanel, /ticketsetup, /transcript, /claimticket, /unclaimticket' },
    giveaways: { title: '🎉 نظام السحوبات', commands: '/giveaway, /endgiveaway, /reroll, /pausegiveaway, /resumegiveaway' },
    bot: { title: '🤖 أوامر البوت', commands: '/botinfo, /ping, /uptime, /stats, /reload, /restart, /setstatus, /setactivity, /help, /invite' },
  };

  if (category && categories[category]) {
    const cat = categories[category];
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle(cat.title)
      .setDescription(cat.commands)
      .setTimestamp();
    return interaction.reply({ embeds: [embed], ephemeral: true });
  }

  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle('📖 قائمة الأوامر')
    .setDescription('اختر فئة من الفئات التالية لعرض أوامرها:')
    .addFields(
      { name: '🔨 الإشراف', value: '25 أمر', inline: true },
      { name: '💬 الرسائل', value: '10 أوامر', inline: true },
      { name: '🏷️ الرتب', value: '10 أوامر', inline: true },
      { name: '👤 معلومات المستخدم', value: '10 أوامر', inline: true },
      { name: '🛡️ الحماية', value: '5 أوامر', inline: true },
      { name: '📋 السجلات', value: '10 أوامر', inline: true },
      { name: '🎫 التذاكر', value: '10 أوامر', inline: true },
      { name: '🎉 السحوبات', value: '5 أوامر', inline: true },
      { name: '🤖 البوت', value: '10 أوامر', inline: true },
    )
    .setFooter({ text: 'استخدم /help الفئة لعرض أوامر فئة معينة' })
    .setTimestamp();
  await interaction.reply({ embeds: [embed], ephemeral: true });
}
