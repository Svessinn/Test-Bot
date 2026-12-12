const { Client, Message } = require("discord.js");
const path = require("path");
const winston = require("winston");

const getMessageTrap = require("../../queries/getMessageTraps");

// Logging tool
const logger = winston.createLogger({
  transports: [new winston.transports.Console(), new winston.transports.File({ filename: `logs/log.log` })],
  format: winston.format.printf(
    (log) => `[${log.level.toUpperCase()}] - ${path.basename(__filename)} - ${log.message} ${new Date(Date.now()).toUTCString()}`,
  ),
});

/**
 * @param {Client} client
 * @param {Message} message
 */

module.exports = async (client, message) => {
  const messageTrap = await getMessageTrap(message.guild.id);
  const messageTrapChannel = messageTrap?.channelId;
  if (!messageTrapChannel) return;
  if (message.channel.id !== messageTrapChannel) return;
  if (message.author.bot) return;
  const memberID = message.author.id;
  const guildID = message.guild.id;
  await message.member
    .ban({ reason: "Sent a message in the message-trap channel.", deleteMessageSeconds: 86400 })
    .then(() => {
      message.channel
        .send(
          messageTrap?.banMessage.replace("{@user}", `<@${memberID}>`).replace("{user}", message.author.username) ||
            `<@${memberID}> has been banned for sending a message in the message-trap channel.`,
        )
        .catch((error) => {
          logger.log("error", `Failed to send ban message in guild ${guildID}:\n${error}`);
          console.error(error);
        });
      logger.log("info", `Banned user ${memberID} in guild ${guildID} and deleted messages from last 24 hours.`);
    })
    .catch((error) => {
      message.channel.send(`I do not have permission to ban <@${memberID}>.`).catch((error) => {
        logger.log("error", `Failed to send ban failure message in guild ${guildID}:\n${error}`);
        console.error(error);
      });
      logger.log("error", `Failed to ban user ${memberID} in guild ${guildID}:\n${error}`);
      console.error(error);
    });
};
