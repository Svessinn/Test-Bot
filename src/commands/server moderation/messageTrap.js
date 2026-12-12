const { Client, Interaction, PermissionFlagsBits, ApplicationCommandOptionType } = require("discord.js");
const path = require("path");
const getMessageTrap = require("../../queries/getMessageTraps");
const upsertMessageTrap = require("../../queries/upsertMessageTraps");

// Logging tool
const winston = require("winston");
const logger = winston.createLogger({
  transports: [new winston.transports.Console(), new winston.transports.File({ filename: `logs/log.log` })],
  format: winston.format.printf(
    (log) => `[${log.level.toUpperCase()}] - ${path.basename(__filename)} - ${log.message} ${new Date(Date.now()).toUTCString()}`,
  ),
});

module.exports = {
  /**
   * @param {Client} client
   * @param {Interaction} interaction
   */

  callback: async (client, interaction) => {
    if (!interaction.inGuild()) {
      interaction.reply("This command is only for use in a guild");
      return;
    }
    if (interaction.member.user.bot) {
      interaction.reply("Bots can't use this command");
      return;
    }

    await interaction.deferReply({});

    try {
      const channel = interaction.options.get("channel").channel;
      const message =
        interaction.options.get("message")?.value || "{@user} has been banned for sending a message in the message-trap channel.";
      await upsertMessageTrap(interaction.guild.id, channel.id, message);
      await interaction.editReply({
        content: "Message trap has been set up in " + channel.toString() + " with the message: " + message,
        embeds: [],
      });
    } catch (error) {
      await interaction.editReply({
        content: `Bot Error, Try again later`,
      });
      logger.log("error", `There was an error :\n${error}`);
      console.log(error);
    }
  }, // What the bot replies with

  name: "messagetrap", // Name of the command
  description: "Set up a message trap for a specific channel", // Description of the command
  // devOnly: true, // Is a dev only command
  // testOnly: true, // Is a test command
  usage: "/messagetrap [channel | channelID] (message)", // How to use this command. [required], (optional)
  example:
    "/messagetrap 1016853745809756242 {@user} has been banned for sending a message in the message-trap channel./n{@user} will insert a mention of the user.\n{user} will insert the username of the user.", // Example of how to run this command
  options: [
    {
      name: "channel",
      description: "The channel to set up the message trap in",
      type: ApplicationCommandOptionType.Channel,
      required: true,
    },
    {
      name: "message",
      description: "The message to send when a message is sent in the message trap channel.",
      type: ApplicationCommandOptionType.String,
      required: false,
    },
  ], // Input options
  // deleted: true, // If the command is no longer in use
  permissionsRequired: [PermissionFlagsBits.Administrator], // What permissions are needed to run the command
  // botPermissions: [], // What permissions the bot needs to run the command
};
/*
  The Usage and Example fields are required for all commands.
  They are used to generate the help embed for the command.
*/
