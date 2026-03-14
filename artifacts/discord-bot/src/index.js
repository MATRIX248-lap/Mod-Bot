import { Client, GatewayIntentBits, Partials, Collection } from 'discord.js';
import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import config from './config/config.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.GuildPresences,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

client.commands = new Collection();

async function loadCommands() {
  const commandsPath = join(__dirname, 'commands');
  const categories = readdirSync(commandsPath);
  let count = 0;
  for (const category of categories) {
    const categoryPath = join(commandsPath, category);
    const files = readdirSync(categoryPath).filter(f => f.endsWith('.js'));
    for (const file of files) {
      const filePath = pathToFileURL(join(categoryPath, file)).href;
      const command = await import(filePath);
      if (command.data && command.execute) {
        client.commands.set(command.data.name, command);
        count++;
      }
    }
  }
  console.log(`✅ تم تحميل ${count} أمر`);
}

async function loadEvents() {
  const eventsPath = join(__dirname, 'events');
  const files = readdirSync(eventsPath).filter(f => f.endsWith('.js'));
  let count = 0;
  for (const file of files) {
    const filePath = pathToFileURL(join(eventsPath, file)).href;
    const event = await import(filePath);
    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args));
    } else {
      client.on(event.name, (...args) => event.execute(...args));
    }
    count++;
  }
  console.log(`✅ تم تحميل ${count} حدث`);
}

process.on('unhandledRejection', (error) => {
  console.error('خطأ غير معالج:', error);
});

process.on('uncaughtException', (error) => {
  console.error('استثناء غير معالج:', error);
});

await loadCommands();
await loadEvents();

if (!config.token) {
  console.error('❌ خطأ: DISCORD_TOKEN غير موجود في متغيرات البيئة.');
  process.exit(1);
}

await client.login(config.token);
