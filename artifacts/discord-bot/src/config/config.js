export default {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID || '',
  guildId: process.env.GUILD_ID || '',

  colors: {
    primary: 0x5865F2,
    success: 0x57F287,
    error: 0xED4245,
    warning: 0xFEE75C,
    info: 0x5865F2,
    modlog: 0xFF6B35,
  },

  emojis: {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️',
    ban: '🔨',
    kick: '👢',
    mute: '🔇',
    warn: '⚠️',
    lock: '🔒',
    unlock: '🔓',
    ticket: '🎫',
    giveaway: '🎉',
  },

  modLogChannel: process.env.MOD_LOG_CHANNEL || null,
  messageLogChannel: process.env.MESSAGE_LOG_CHANNEL || null,
  memberLogChannel: process.env.MEMBER_LOG_CHANNEL || null,
  voiceLogChannel: process.env.VOICE_LOG_CHANNEL || null,
  serverLogChannel: process.env.SERVER_LOG_CHANNEL || null,

  ticketCategory: process.env.TICKET_CATEGORY || null,
  ticketLogChannel: process.env.TICKET_LOG_CHANNEL || null,

  autoRoleId: process.env.AUTO_ROLE_ID || null,

  antispam: {
    enabled: false,
    maxMessages: 5,
    interval: 5000,
  },
  antilink: {
    enabled: false,
  },
  antiinvite: {
    enabled: false,
  },
  antiraid: {
    enabled: false,
    joinThreshold: 10,
    joinInterval: 10000,
  },
  capsfilter: {
    enabled: false,
    percent: 70,
  },
};
