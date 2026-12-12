require("dotenv").config();
const path = require("path");
const getGuildLevelChannel = require("./getGuildLevelChannel");
const { createClient } = require("@supabase/supabase-js");
const winston = require("winston");

// Logging tool
const logger = winston.createLogger({
  transports: [new winston.transports.Console(), new winston.transports.File({ filename: `logs/log.log` })],
  format: winston.format.printf(
    (log) => `[${log.level.toUpperCase()}] - ${path.basename(__filename)} - ${log.message} ${new Date(Date.now()).toUTCString()}`,
  ),
});

// Connecting to supabase
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

module.exports = async (guildID, channelID, banMESSAGE) => {
  let { data, error } = await supabase
    .from("MessageTraps")
    .upsert({
      guildId: guildID,
      channelId: channelID,
      banMessage: banMESSAGE,
    })
    .select();

  if (data) {
    return data[0];
  }

  if (error) {
    logger.log("error", error);
    console.log(channelID, guildID);
    console.log(error);
  }
  return;
};
