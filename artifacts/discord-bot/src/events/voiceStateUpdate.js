import { EmbedBuilder } from 'discord.js';
import { sendLog } from '../utils/logger.js';

export const name = 'voiceStateUpdate';
export const once = false;

export async function execute(oldState, newState) {
  const member = newState.member;
  if (!member || member.user.bot) return;
  let description = '';
  if (!oldState.channel && newState.channel) description = `${member.user.tag} انضم إلى ${newState.channel}`;
  else if (oldState.channel && !newState.channel) description = `${member.user.tag} غادر ${oldState.channel}`;
  else if (oldState.channel && newState.channel && oldState.channel.id !== newState.channel.id)
    description = `${member.user.tag} انتقل من ${oldState.channel} إلى ${newState.channel}`;
  else return;

  const embed = new EmbedBuilder()
    .setColor(0x5865F2)
    .setTitle('🎙️ تحديث الصوت')
    .setDescription(description)
    .setTimestamp();
  await sendLog(member.client, 'voiceLogChannel', embed);
}
