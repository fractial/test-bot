import { Client, Events, IntentsBitField, REST, Routes } from "discord.js";
import * as setCommand from "./commands/set.ts";

const commands = [setCommand];
const commandMap = new Map(commands.map(c => [c.data.name, c]));

const client = new Client({intents: [IntentsBitField.Flags.Guilds]});
const rest = new REST({ version: "10" }).setToken(Deno.env.get("TOKEN")!);

client.once(Events.ClientReady, async (clientReady) => {
  await rest.put(
    Routes.applicationCommands(clientReady.user.id),
    { body: commands.map(c => c.data.toJSON()) }
  );
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = commandMap.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (err) {
    console.error(err);
  }
});

await client.login(Deno.env.get("TOKEN")!);