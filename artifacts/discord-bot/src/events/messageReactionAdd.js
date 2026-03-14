import { reactionRoles } from '../utils/store.js';

export const name = 'messageReactionAdd';
export const once = false;

export async function execute(reaction, user) {
  if (user.bot) return;
  if (reaction.partial) { try { await reaction.fetch(); } catch { return; } }
  const entries = reactionRoles.get(reaction.message.id);
  if (!entries) return;
  const entry = entries.find(e => e.emoji === reaction.emoji.name || e.emoji === reaction.emoji.toString());
  if (!entry) return;
  try {
    const guild = reaction.message.guild;
    const member = await guild.members.fetch(user.id);
    const role = guild.roles.cache.get(entry.roleId);
    if (role) await member.roles.add(role);
  } catch (e) { console.error('خطأ في رد الفعل:', e.message); }
}
