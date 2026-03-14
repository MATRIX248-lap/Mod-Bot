import { EmbedBuilder } from 'discord.js';
import { sendLog } from '../utils/logger.js';

export const name = 'guildMemberRemove';
export const once = false;

export async function execute(member) {
  const embed = new EmbedBuilder()
    .setColor(0xED4245)
    .setTitle('🚪 عضو غادر')
    .setDescription(`${member.user.tag} غادر السيرفر`)
    .setThumbnail(member.user.displayAvatarURL())
    .addFields({ name: 'المعرف', value: member.id, inline: true })
    .setTimestamp();
  await sendLog(member.client, 'memberLogChannel', embed);
}
