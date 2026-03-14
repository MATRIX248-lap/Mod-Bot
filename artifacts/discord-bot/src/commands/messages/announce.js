import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('announce')
  .setDescription('إرسال إعلان رسمي')
  .addStringOption(o => o.setName('العنوان').setDescription('عنوان الإعلان').setRequired(true))
  .addStringOption(o => o.setName('الإعلان').setDescription('نص الإعلان').setRequired(true))
  .addChannelOption(o => o.setName('القناة').setDescription('قناة الإعلانات'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild);

export async function execute(interaction) {
  const title = interaction.options.getString('العنوان');
  const content = interaction.options.getString('الإعلان');
  const channel = interaction.options.getChannel('القناة') || interaction.channel;

  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`📢 ${title}`)
    .setDescription(content)
    .setFooter({ text: `بواسطة ${interaction.user.tag}` })
    .setTimestamp();

  await channel.send({ content: '@everyone', embeds: [embed] });
  await interaction.reply({ content: '✅ تم إرسال الإعلان.', ephemeral: true });
}
