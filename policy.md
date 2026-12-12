# Privacy Policy — Test Bot

**Last Updated:** December 12, 2026

This Privacy Policy explains what data **Test Bot** ("the Bot") collects, how that data is used and stored, and what choices you have regarding your information. By adding or interacting with the Bot on Discord, you acknowledge the practices described below.

---

## 1. Data We Collect

Test Bot only collects and stores data required to provide its server management, logging, economy, and utility features:

- **Discord Identifiers:** User IDs, Guild (Server) IDs, Channel IDs, and Role IDs.
- **Economy & Feature Data:** Virtual balances, inventory items, cooldown timestamps, and user-submitted inputs for commands (such as `recipes`, `actions`, or `economy`).
- **Moderation & Configuration Settings:** Server-specific settings (e.g., designated log channels, prefix/command configurations) and moderation action records (warnings, mutes, bans, or kick logs).
- **Event Logs:** When enabled by a server administrator, the Bot processes and forwards server events—such as member joins (`guildMemberAdd`), member leaves (`guildMemberRemove`), and deleted message content/metadata (`messageDelete`)—to the server's designated logging channel.

## 2. How We Use Collected Data

Collected data is used strictly to:

- Operate and maintain core Bot features (moderation, event auditing, economy tracking, and utility commands).
- Persist user balances and server configurations across sessions and shards.
- Prevent command abuse, spam, or exploitation of the Bot's systems.

**We do not sell, rent, or trade your data to third parties, nor do we use Discord message content or user data to train machine learning or AI models.**

## 3. Data Storage & Third-Party Infrastructure

- **Database Hosting:** Persistent data is stored in a managed PostgreSQL database hosted via **Supabase**.
- **Platform Infrastructure:** All interactions occur through the **Discord API** and are subject to [Discord's Privacy Policy](https://discord.com/privacy).
- **Security:** Access to environment credentials (`TOKEN`, `SUPABASE_KEY`) and database tables is restricted to the Bot's runtime environment and maintainer. However, no method of electronic storage is 100% secure.

## 4. Data Retention

- **Configuration & Economy Data:** Retained for as long as the Bot remains in a server or until a deletion request is processed.
- **Event & Moderation Logs:** Deleted message events (`messageDelete`) and member activity logs are primarily posted directly into the Discord channel configured by the server's administrators, where retention is controlled by that server's staff. Any logs stored in Supabase are retained only as long as needed for server administration.

## 5. Your Rights & Data Deletion

You may request access to or deletion of your stored data at any time:

- **Server Owners:** Removing Test Bot from your Discord server stops all further data collection for that server. You may also request full removal of your server's stored records from the database.
- **Individual Users:** You may request deletion of your personal user records (such as economy data) by contacting the Bot maintainer.

## 6. Children's Privacy

Test Bot is not intended for individuals under the minimum age required to use Discord in their jurisdiction (13 years old, or older where required by local law). We do not knowingly collect data from underage users.

## 7. Open-Source & Self-Hosted Instances

Test Bot is open-source software licensed under the **MIT License**. This Privacy Policy applies **only** to the official instance operated by `Svessinn`. If a third party self-hosts a copy of Test Bot, that operator is an independent data controller and is solely responsible for their own database, logging configuration, and privacy disclosures.

## 8. Changes to This Policy

We may update this Privacy Policy from time to time to reflect new commands, database changes, or legal requirements. Updates will be posted with a revised "Last Updated" date.

## 9. Contact

To request data access, data deletion, or ask questions about this Privacy Policy, please open an issue on the [GitHub Repository](https://github.com/Svessinn/Test-Bot) or contact the maintainer directly via Discord.
