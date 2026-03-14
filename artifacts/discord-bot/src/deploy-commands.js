import { REST, Routes } from 'discord.js';
import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import config from './config/config.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const commands = [];
const commandsPath = join(__dirname, 'commands');
const categories = readdirSync(commandsPath);

for (const category of categories) {
  const categoryPath = join(commandsPath, category);
  const files = readdirSync(categoryPath).filter(f => f.endsWith('.js'));
  for (const file of files) {
    const filePath = pathToFileURL(join(categoryPath, file)).href;
    const command = await import(filePath);
    if (command.data) {
      commands.push(command.data.toJSON());
    }
  }
}

const rest = new REST({ version: '10' }).setToken(config.token);

console.log(`🔄 جارٍ تسجيل ${commands.length} أمر...`);

try {
  let data;
  if (config.guildId) {
    data = await rest.put(Routes.applicationGuildCommands(config.clientId, config.guildId), { body: commands });
    console.log(`✅ تم تسجيل ${data.length} أمر في السيرفر (فوري).`);
  } else {
    data = await rest.put(Routes.applicationCommands(config.clientId), { body: commands });
    console.log(`✅ تم تسجيل ${data.length} أمر عالمياً (يستغرق حتى ساعة).`);
  }
} catch (error) {
  console.error('❌ خطأ في تسجيل الأوامر:', error);
}
