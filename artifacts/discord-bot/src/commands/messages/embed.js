import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('embed')
  .setDescription('إرسال embed عبر البوت')
  .addStringOption(o => o.setName('العنوان').setDescription('عنوان الـ embed').setRequired(true))
  .addStringOption(o => o.setName('الوصف').setDescription('وصف الـ embed').setRequired(true))
  .addStringOption(o => o.setName('اللون').setDescription('لون hex مثل #FF0000'))
  .addChannelOption(o => o.setName('القناة').setDescription('القناة المستهدفة'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);

export async function execute(interaction) {
  const title = interaction.options.getString('العنوان');
  const description = interaction.options.getString('الوصف');
  const colorInput = interaction.options.getString('اللون') || '#5865F2';
  const channel = interaction.options.getChannel('القناة') || interaction.channel;

  const color = parseInt(colorInput.replace('#', ''), 16) || 0x5865F2;
  const embedMsg = new EmbedBuilder().setTitle(title).setDescription(description).setColor(color).setTimestamp();

  await channel.send({ embeds: [embedMsg] });
  await interaction.reply({ content: '✅ تم إرسال الـ embed.', ephemeral: true });
}
