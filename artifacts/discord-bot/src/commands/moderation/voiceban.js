import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embed.js';

export const data = new SlashCommandBuilder()
  .setName('voiceban')
  .setDescription('حظر مستخدم من القنوات الصوتية')
  .addUserOption(o => o.setName('المستخدم').setDescription('المستخدم').setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.MuteMembers);

export async function execute(interaction) {
  const target = interaction.options.getMember('المستخدم');
  if (!target) return interaction.reply({ embeds: [errorEmbed('خطأ', 'المستخدم غير موجود.')], ephemeral: true });
  try {
    for (const channel of interaction.guild.channels.cache.values()) {
      if (channel.isVoiceBased()) {
        await channel.permissionOverwrites.edit(target, { Connect: false });
      }
    }
    if (target.voice?.channel) await target.voice.disconnect();
    await interaction.reply({ embeds: [successEmbed('حظر صوتي', `تم حظر ${target.user.tag} من القنوات الصوتية.`)] });
  } catch {
    await interaction.reply({ embeds: [errorEmbed('خطأ', 'تعذر تنفيذ الحظر الصوتي.')], ephemeral: true });
  }
}
