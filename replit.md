# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── discord-bot/        # Arabic Discord moderation bot (100 commands)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
├── pnpm-workspace.yaml     # pnpm workspace
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## Discord Bot (artifacts/discord-bot)

A full advanced Discord moderation bot with **100 slash commands** written entirely in Arabic.

### Commands Categories
- 🔨 **Moderation** (25 commands): ban, unban, kick, softban, timeout, untimeout, mute, unmute, warn, warnings, clearwarns, removewarn, tempban, tempmute, slowmode, lock, unlock, lockdown, unlockdown, nick, resetnick, move, disconnect, voicekick, voiceban
- 💬 **Messages** (10 commands): clear, purge, deletemessage, editmessage, say, embed, announce, poll, reactionrole, removereactionrole
- 🏷️ **Roles** (10 commands): addrole, removerole, createrole, deleterole, roleinfo, listroles, giveroleall, removeroleall, autorole, setautorole
- 👤 **User Info** (10 commands): userinfo, avatar, banner, membercount, serverinfo, whois, joinedat, roles, permissions, badges
- 🛡️ **Security** (5 commands): antispam, antilink, antiinvite, antiraid, capsfilter
- 📋 **Logging** (10 commands): setlog, modlog, messagelog, memberlog, voicelog, serverlog, editlog, deletelog, joinlog, leavelog
- 🎫 **Tickets** (10 commands): ticket, closeticket, adduser, removeuser, renameticket, ticketpanel, ticketsetup, transcript, claimticket, unclaimticket
- 🎉 **Giveaways** (5 commands): giveaway, endgiveaway, reroll, pausegiveaway, resumegiveaway
- 🤖 **Bot** (10 commands): botinfo, ping, uptime, stats, reload, restart, setstatus, setactivity, help, invite

### Required Secrets
- `DISCORD_TOKEN` - Bot token from Discord Developer Portal

### Optional Environment Variables
- `CLIENT_ID` - Bot's application ID (required for slash command deployment)
- `GUILD_ID` - Server ID for instant slash command registration (optional, for testing)

### Slash Command Registration
After starting the bot, register slash commands:
```bash
CLIENT_ID=<your_bot_id> node artifacts/discord-bot/src/deploy-commands.js
```

### Run
- `pnpm --filter @workspace/discord-bot run start` - Start the bot
- `pnpm --filter @workspace/discord-bot run deploy` - Register slash commands

### Folder Structure
```
artifacts/discord-bot/src/
├── commands/
│   ├── moderation/   # 25 moderation commands
│   ├── messages/     # 10 message management commands
│   ├── roles/        # 10 role management commands
│   ├── userinfo/     # 10 user info commands
│   ├── security/     # 5 protection/filter commands
│   ├── logging/      # 10 log channel setup commands
│   ├── tickets/      # 10 ticket system commands
│   ├── giveaways/    # 5 giveaway commands
│   └── bot/          # 10 bot utility commands
├── events/           # Discord event handlers
├── config/           # Bot configuration
└── utils/            # Shared utilities (embeds, permissions, store, logger)
```
