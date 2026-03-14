import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('say')
  .setDescription('إرسال رسالة عبر البوت')
  .addStringOption(o => o.setName('الرسالة').setDescription('الرسالة').setRequired(true))
  .addChannelOption(o => o.setName('القناة').setDescription('القناة المستهدفة (اختياري)'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);

export async function execute(interaction) {
  const message = interaction.options.getString('الرسالة');
  const channel = interaction.options.getChannel('القناة') || interaction.channel;
  await channel.send(message);
  await interaction.reply({ content: '✅ تم إرسال الرسالة.', ephemeral: true });
}
