import { ChatInputCommandInteraction, PermissionFlagsBits, SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
    .setName("set")
    .setDescription("Set")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addStringOption(
        input => input
            .setName("choice")
            .setDescription("Key")
            .setRequired(true)
            .addChoices(
                { name: "avatar", value: "avatar" },
                { name: "banner", value: "banner" },
                { name: "bio", value: "bio" },
                { name: "nick", value: "nick" }
            )
    )
    .addStringOption(
        input => input
            .setName("value")
            .setDescription("Value")
            .setRequired(true)
    );

export async function execute(interaction: ChatInputCommandInteraction) {
    const choice = interaction.options.getString("choice", true);
    const value = interaction.options.getString("value", true);
    const guild = interaction.guild;

    if (!guild) {
        await interaction.reply({ content: "This command must be used in a guild.", flags: "Ephemeral" });
        return;
    }

    await interaction.deferReply({ flags: "Ephemeral" });

    try {
        switch (choice) {
            case "avatar": await guild.members.editMe({ avatar: value }); break;
            case "banner": await guild.members.editMe({ banner: value }); break;
            case "bio": await guild.members.editMe({ bio: value }); break;
            case "nick": await guild.members.editMe({ nick: value }); break;
        }

        await interaction.editReply(`Successfully set **${choice}** to: **${value}**`);
    } catch (err) {
        await interaction.editReply(`Failed to set **${choice}**: ${(err as Error).message}`)
    }
}