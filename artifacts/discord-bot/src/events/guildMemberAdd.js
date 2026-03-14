import { EmbedBuilder } from 'discord.js';
import config from '../config/config.js';
import { sendLog } from '../utils/logger.js';
import { raidTracker } from '../utils/store.js';

export const name = 'guildMemberAdd';
export const once = false;

export async function execute(member) {
  if (config.autoRoleId) {
    const role = member.guild.roles.cache.get(config.autoRoleId);
    if (role) await member.roles.add(role).catch(() => {});
  }

  if (config.antiraid.enabled) {
    const now = Date.now();
    raidTracker.joins = raidTracker.joins.filter(t => now - t < config.antiraid.joinInterval);
    raidTracker.joins.push(now);
    if (raidTracker.joins.length >= config.antiraid.joinThreshold && !raidTracker.active) {
      raidTracker.active = true;
      const logEmbed = new EmbedBuilder()
        .setColor(0xED4245)
        .setTitle('🚨 تحذير: ريد!')
        .setDescription(`تم رصد انضمام ${raidTracker.joins.length} أعضاء في وقت قصير!`)
        .setTimestamp();
      await sendLog(member.client, 'modLogChannel', logEmbed);
      setTimeout(() => { raidTracker.active = false; raidTracker.joins = []; }, 30000);
    }
  }

  const embed = new EmbedBuilder()
    .setColor(0x57F287)
    .setTitle('👋 عضو جديد')
    .setDescription(`${member.user.tag} انضم إلى السيرفر`)
    .setThumbnail(member.user.displayAvatarURL())
    .addFields({ name: 'المعرف', value: member.id, inline: true })
    .setTimestamp();
  await sendLog(member.client, 'memberLogChannel', embed);
}
