import { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } from 'discord.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('poll')
  .setDescription('إنشاء استطلاع رأي')
  .addStringOption(o => o.setName('السؤال').setDescription('سؤال الاستطلاع').setRequired(true))
  .addStringOption(o => o.setName('خيار1').setDescription('الخيار الأول').setRequired(true))
  .addStringOption(o => o.setName('خيار2').setDescription('الخيار الثاني').setRequired(true))
  .addStringOption(o => o.setName('خيار3').setDescription('الخيار الثالث'))
  .addStringOption(o => o.setName('خيار4').setDescription('الخيار الرابع'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);

export async function execute(interaction) {
  const question = interaction.options.getString('السؤال');
  const options = [
    interaction.options.getString('خيار1'),
    interaction.options.getString('خيار2'),
    interaction.options.getString('خيار3'),
    interaction.options.getString('خيار4'),
  ].filter(Boolean);

  const emojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣'];
  const desc = options.map((o, i) => `${emojis[i]} ${o}`).join('\n\n');

  const embed = new EmbedBuilder()
    .setColor(config.colors.primary)
    .setTitle(`📊 ${question}`)
    .setDescription(desc)
    .setFooter({ text: `استطلاع بواسطة ${interaction.user.tag}` })
    .setTimestamp();

  const msg = await interaction.reply({ embeds: [embed], fetchReply: true });
  for (let i = 0; i < options.length; i++) await msg.react(emojis[i]);
}
