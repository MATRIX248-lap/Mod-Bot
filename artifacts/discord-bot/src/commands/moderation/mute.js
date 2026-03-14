import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';
import { sendModLog } from '../../utils/logger.js';
import config from '../../config/config.js';

export const data = new SlashCommandBuilder()
  .setName('mute')
  .setDescription('كتم مستخدم (عبر رتبة الكتم)')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .addStringOption(o => o.setName('السبب').setDescription('السبب'))
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  const reason = interaction.options.getString('السبب') || 'لم يتم تحديد السبب';

  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });

  let muteRole = interaction.guild.roles.cache.find(r => r.name === 'Muted' || r.name === 'مكتوم');
  if (!muteRole) {
    try {
      muteRole = await interaction.guild.roles.create({ name: 'مكتوم', color: 0x808080, reason: 'إنشاء رتبة الكتم' });
      for (const channel of interaction.guild.channels.cache.values()) {
        await channel.permissionOverwrites.create(muteRole, { SendMessages: false, Speak: false, AddReactions: false }).catch(() => {});
      }
    } catch {
      return interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر إنشاء رتبة الكتم.')], ephemeral: true });
    }
  }

  if (target.roles.cache.has(muteRole.id)) return interaction.reply({ embeds: [errorEmbed('خطأ', 'هذا المستخدم مكتوم بالفعل.')], ephemeral: true });

  await target.roles.add(muteRole, reason);
  await sendModLog(interaction.client, '🔇 كتم', interaction.user, target.user, reason);
  await interaction.reply({ embeds: [successEmbed('تم الكتم', `تم كتم ${target.user.tag}.\n**السبب:** ${reason}`)] });
}
