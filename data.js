// Generated from the bot's real command list. `a` = arguments (? = optional), `d` = what it does.
window.FEATURES = [
 {
  "id": "moderation",
  "name": "Moderation",
  "icon": "shield",
  "blurb": "Warns, timeouts, bans, temp-bans and a log of every case. The bot checks role order first so it cannot be used to go above someone.",
  "commands": [
   {
    "c": "/kick",
    "a": "user, reason?",
    "d": "Kick a member from the server"
   },
   {
    "c": "/ban",
    "a": "user, reason?, delete_days?",
    "d": "Ban a user (works even if they already left)"
   },
   {
    "c": "/tempban",
    "a": "user, duration, reason?",
    "d": "Ban someone for a limited time, then unban automatically"
   },
   {
    "c": "/softban",
    "a": "user, delete_days?, reason?",
    "d": "Ban + instantly unban: kicks and deletes their recent messages"
   },
   {
    "c": "/unban",
    "a": "user_id?, reason?, all?",
    "d": "Unban a user by ID, or everyone at once with all:true (admins, asks to confirm)"
   },
   {
    "c": "/timeout",
    "a": "user, duration, reason?",
    "d": "Temporarily mute a member (up to 28 days)"
   },
   {
    "c": "/untimeout",
    "a": "user, reason?",
    "d": "Remove a timeout from a member"
   },
   {
    "c": "/warn",
    "a": "user, reason",
    "d": "Warn a member (every 3rd warning = automatic 1 hour timeout)"
   },
   {
    "c": "/warnings",
    "a": "user",
    "d": "See a member's warnings"
   },
   {
    "c": "/unwarn",
    "a": "id?, clear_all_for?",
    "d": "Remove one warning (by number) or all warnings of a member"
   },
   {
    "c": "/modlogs",
    "a": "user?, case?, page?, add_note?",
    "d": "A member's history, one case by number, or the latest cases of the whole server"
   },
   {
    "c": "/purge",
    "a": "amount, user?, bots_only?",
    "d": "Delete recent messages in this channel"
   },
   {
    "c": "/slowmode",
    "a": "seconds",
    "d": "Set slowmode for this channel"
   }
  ]
 },
 {
  "id": "automod",
  "name": "Automod",
  "icon": "zap",
  "blurb": "Deletes spam, repeated text, invite links, mass mentions and banned words. One click picks Light, Standard or Strict. Staff are skipped.",
  "commands": [
   {
    "c": "/automod status",
    "a": "",
    "d": "Show every automod setting"
   },
   {
    "c": "/automod preset",
    "a": "level?, enabled?",
    "d": "One click protection level (or use the buttons in /automod status)"
   },
   {
    "c": "/automod rule",
    "a": "rule, enabled",
    "d": "Turn one rule on or off"
   },
   {
    "c": "/automod addword",
    "a": "word",
    "d": "Block a word or phrase (sneaky spellings and symbols are caught too)"
   },
   {
    "c": "/automod removeword",
    "a": "word",
    "d": "Allow a blocked word or phrase again"
   },
   {
    "c": "/automod words",
    "a": "",
    "d": "Show the blocked words (only you can see)"
   },
   {
    "c": "/automod ignore",
    "a": "role?, channel?",
    "d": "Automod will skip a role or channel (run again to undo)"
   },
   {
    "c": "/automod allowlink",
    "a": "domain",
    "d": "Allow a website when \"links\" rule is on (run again to remove)"
   },
   {
    "c": "/automod punishment",
    "a": "warnings?, minutes?, kick_at?, ban_at?, window?, user?, reset?",
    "d": "Warning ladder: timeout, kick, ban after repeated warnings (or see and reset one member)"
   },
   {
    "c": "/automod scam",
    "a": "action?, minutes?, block?, test?",
    "d": "Fake Nitro and scam links: what happens, plus your own blocked websites"
   },
   {
    "c": "/automod staff",
    "a": "check_staff",
    "d": "Should staff also be checked? (default: no, useful for testing)"
   },
   {
    "c": "/automod native",
    "a": "rule, enabled, limit?",
    "d": "Discord's own AutoMod (works even without message reading). Creates or removes a rule"
   },
   {
    "c": "/automod spam",
    "a": "enabled",
    "d": "Anti-spam on or off"
   },
   {
    "c": "/automod invites",
    "a": "enabled",
    "d": "Block Discord invites on or off"
   },
   {
    "c": "/automod mentions",
    "a": "enabled",
    "d": "Block mass mentions on or off"
   }
  ]
 },
 {
  "id": "antinuke",
  "name": "Antinuke & Anti-raid",
  "icon": "lock",
  "blurb": "Stops people who delete channels or ban in bulk. You set the limits and the punishment, and deleted channels and roles are put back.",
  "commands": [
   {
    "c": "/antinuke enable",
    "a": "punishment?",
    "d": "Turn antinuke on"
   },
   {
    "c": "/antinuke disable",
    "a": "",
    "d": "Turn antinuke off"
   },
   {
    "c": "/antinuke status",
    "a": "",
    "d": "Show antinuke settings"
   },
   {
    "c": "/antinuke limit",
    "a": "action?, amount?, seconds?, punishment?",
    "d": "For one action: how many are allowed, in how much time, and what happens after"
   },
   {
    "c": "/antinuke preset",
    "a": "level",
    "d": "One-click limits: light, standard or strict (owner only)"
   },
   {
    "c": "/antinuke restore",
    "a": "enabled",
    "d": "Put back channels and roles a nuker deleted (owner only)"
   },
   {
    "c": "/antinuke botguard",
    "a": "enabled",
    "d": "Kick bots added by people who are not trusted"
   },
   {
    "c": "/antinuke whitelist",
    "a": "action, user?",
    "d": "Trusted people antinuke will never punish (owner only)"
   },
   {
    "c": "/antiraid enable",
    "a": "joins?, min_age_days?",
    "d": "Turn anti-raid on"
   },
   {
    "c": "/antiraid disable",
    "a": "",
    "d": "Turn anti-raid off"
   },
   {
    "c": "/antiraid lockdown",
    "a": "minutes",
    "d": "Kick every new joiner for a while (use during an attack)"
   },
   {
    "c": "/antiraid status",
    "a": "",
    "d": "Show anti-raid settings"
   }
  ]
 },
 {
  "id": "tickets",
  "name": "Tickets",
  "icon": "ticket",
  "blurb": "Members open a ticket from a button or menu, staff claim and close it, and a transcript is saved. You can change the form or turn it off.",
  "commands": [
   {
    "c": "/ticket setup",
    "a": "staff_role, staff_role2?, staff_role3?, style?, color?, panel_image?, ticket_image?, panel_channel?, category?, log_channel?, max_per_user?, auto_close_hours?, title?, remove_images?, description?",
    "d": "Set up tickets in one step and post the panel (admin)"
   },
   {
    "c": "/ticket addtype",
    "a": "name, emoji?, description?, color?, category?, role?, welcome?",
    "d": "Advanced: Add a ticket type like Support, Report, Buy (admin)"
   },
   {
    "c": "/ticket edittype",
    "a": "name, new_name?, emoji?, description?, color?, category?, role?, welcome?",
    "d": "Advanced: Change a ticket type (admin)"
   },
   {
    "c": "/ticket panel",
    "a": "channel?, types?, title?, description?",
    "d": "Advanced: Post a ticket panel (admin). You can post several, each with its own types"
   },
   {
    "c": "/ticket removetype",
    "a": "name",
    "d": "Advanced: Remove a ticket type (admin)"
   },
   {
    "c": "/ticket types",
    "a": "",
    "d": "Advanced: List ticket types and current settings"
   },
   {
    "c": "/ticket close",
    "a": "reason?",
    "d": "Close this ticket"
   },
   {
    "c": "/ticket claim",
    "a": "",
    "d": "Claim this ticket (staff)"
   },
   {
    "c": "/ticket add",
    "a": "user",
    "d": "Add someone to this ticket (staff)"
   },
   {
    "c": "/ticket remove",
    "a": "user",
    "d": "Remove someone from this ticket (staff)"
   },
   {
    "c": "/ticket rename",
    "a": "name",
    "d": "Advanced: Rename this ticket (staff)"
   },
   {
    "c": "/ticket priority",
    "a": "level",
    "d": "Advanced: Set the priority (staff)"
   },
   {
    "c": "/ticket stats",
    "a": "staff?",
    "d": "Advanced: Ticket statistics: response time, ratings, top staff (staff)"
   },
   {
    "c": "/ticket list",
    "a": "",
    "d": "Advanced: Open tickets right now (staff)"
   },
   {
    "c": "/ticket transfer",
    "a": "user",
    "d": "Advanced: Give this ticket to another staff member (staff)"
   },
   {
    "c": "/ticket closerequest",
    "a": "reason?",
    "d": "Advanced: Ask the member if their problem is solved (staff)"
   },
   {
    "c": "/ticket questions",
    "a": "type?, q1?, q2?, q3?, q4?, q5?",
    "d": "Advanced: Questions people answer before a ticket opens (admin)"
   },
   {
    "c": "/ticket blacklist",
    "a": "action, user?",
    "d": "Advanced: Stop someone from opening tickets (admin)"
   },
   {
    "c": "/ticket config",
    "a": "name_format?, ping_staff?, user_can_close?, rating?, close_on_leave?, max_per_user?, auto_close_hours?",
    "d": "Advanced: Ticket settings (admin). No options = show current settings"
   }
  ]
 },
 {
  "id": "music",
  "name": "Music",
  "icon": "music",
  "blurb": "Plays from SoundCloud, Spotify links and direct links, with a player panel, a queue, 12 effects and a 24/7 mode.",
  "commands": [
   {
    "c": "/play",
    "a": "query, next?",
    "d": "Play a song, playlist or link (SoundCloud, Spotify song/album/playlist, mp3)"
   },
   {
    "c": "/search",
    "a": "query",
    "d": "Search and pick a song from the top 5 results"
   },
   {
    "c": "/nowplaying",
    "a": "",
    "d": "Show the current song with controls"
   },
   {
    "c": "/queue",
    "a": "page?",
    "d": "Show the song queue"
   },
   {
    "c": "/skip",
    "a": "count?",
    "d": "Skip the current song"
   },
   {
    "c": "/previous",
    "a": "",
    "d": "Go back to the previous song"
   },
   {
    "c": "/skipto",
    "a": "position",
    "d": "Jump to a song in the queue"
   },
   {
    "c": "/stop",
    "a": "",
    "d": "Stop the music, clear the queue and leave"
   },
   {
    "c": "/pause",
    "a": "",
    "d": "Pause the music"
   },
   {
    "c": "/resume",
    "a": "",
    "d": "Resume the music"
   },
   {
    "c": "/volume",
    "a": "percent",
    "d": "Set the volume (1-150)"
   },
   {
    "c": "/loop",
    "a": "mode",
    "d": "Repeat the song or the whole queue, or Autoplay: add similar songs when the queue ends"
   },
   {
    "c": "/shuffle",
    "a": "",
    "d": "Shuffle the queue"
   },
   {
    "c": "/seek",
    "a": "time",
    "d": "Jump to a time in the song (like 1:30 or 90)"
   },
   {
    "c": "/remove",
    "a": "position",
    "d": "Remove a song from the queue"
   },
   {
    "c": "/playlist save",
    "a": "name",
    "d": "Save the current song and the queue as your own playlist"
   },
   {
    "c": "/playlist play",
    "a": "name, shuffle?",
    "d": "Play one of your saved playlists"
   },
   {
    "c": "/playlist list",
    "a": "",
    "d": "Show your playlists"
   },
   {
    "c": "/playlist delete",
    "a": "name",
    "d": "Delete one of your playlists"
   },
   {
    "c": "!move",
    "a": "from, to",
    "d": "Move a song to another place in the queue (prefix only)"
   },
   {
    "c": "/clearqueue",
    "a": "",
    "d": "Remove every song from the queue (keeps the current one)"
   },
   {
    "c": "/filter",
    "a": "effect",
    "d": "Add an audio effect"
   },
   {
    "c": "/join",
    "a": "",
    "d": "Make the bot join your voice channel"
   },
   {
    "c": "/leave",
    "a": "",
    "d": "Make the bot leave the voice channel"
   },
   {
    "c": "/247 enable",
    "a": "",
    "d": "Stay in your current voice channel 24/7"
   },
   {
    "c": "/247 disable",
    "a": "",
    "d": "Stop staying and leave"
   },
   {
    "c": "/247 status",
    "a": "",
    "d": "Show the 24/7 status"
   }
  ]
 },
 {
  "id": "ai",
  "name": "AI & Auto replies",
  "icon": "bot",
  "blurb": "Chats in the channels you choose and knows how the bot works. You can teach it facts about your server.",
  "commands": [
   {
    "c": "/ask",
    "a": "question",
    "d": "Ask the AI anything"
   },
   {
    "c": "/ai channel",
    "a": "channel?, off?",
    "d": "Pick where the AI talks. Run again on the same channel to turn it off there"
   },
   {
    "c": "/ai persona",
    "a": "text?",
    "d": "Change the bot's personality for this server"
   },
   {
    "c": "/ai teach",
    "a": "fact?",
    "d": "Teach the AI a fact about your server (rules, staff, events...)"
   },
   {
    "c": "/ai forget",
    "a": "number?",
    "d": "Remove a taught fact"
   },
   {
    "c": "/ai facts",
    "a": "",
    "d": "Show what you taught the AI"
   },
   {
    "c": "/ai reset",
    "a": "",
    "d": "Make the AI forget everything: all chats and all taught facts"
   },
   {
    "c": "/ai key",
    "a": "",
    "d": "Use your own free AI key for this server (private form)"
   },
   {
    "c": "/ai keyremove",
    "a": "",
    "d": "Go back to the bot's shared AI"
   },
   {
    "c": "/ai keyhelp",
    "a": "",
    "d": "How to get a free AI key and add it"
   },
   {
    "c": "/ai unblock",
    "a": "user",
    "d": "Let someone use the AI again after the security block"
   },
   {
    "c": "/ai status",
    "a": "",
    "d": "Is AI working?"
   },
   {
    "c": "/autoresponder add",
    "a": "trigger, reply, match?",
    "d": "Add an auto reply"
   },
   {
    "c": "/autoresponder remove",
    "a": "trigger",
    "d": "Remove an auto reply"
   },
   {
    "c": "/autoresponder list",
    "a": "",
    "d": "Show all auto replies"
   }
  ]
 },
 {
  "id": "economy",
  "name": "Economy",
  "icon": "wallet",
  "blurb": "Coins, a bank, daily rewards, work, blackjack, slots and a shop that can sell roles.",
  "commands": [
   {
    "c": "/balance",
    "a": "user?",
    "d": "Check your wallet and bank"
   },
   {
    "c": "/daily",
    "a": "",
    "d": "Claim your daily coins (streak = bigger bonus!)"
   },
   {
    "c": "/work",
    "a": "risky?",
    "d": "Work to earn coins (once an hour). Risky mode = a crime with higher reward"
   },
   {
    "c": "/bank deposit",
    "a": "amount",
    "d": "Move coins from wallet to bank"
   },
   {
    "c": "/bank withdraw",
    "a": "amount",
    "d": "Move coins from bank to wallet"
   },
   {
    "c": "/pay",
    "a": "user, amount",
    "d": "Give coins to another member"
   },
   {
    "c": "/gamble",
    "a": "amount",
    "d": "Bet coins: 48% chance to double them"
   },
   {
    "c": "/blackjack",
    "a": "bet",
    "d": "Play blackjack against the dealer"
   },
   {
    "c": "/richest",
    "a": "",
    "d": "Top 10 richest members"
   },
   {
    "c": "/profile",
    "a": "user?",
    "d": "Your economy + level profile card"
   },
   {
    "c": "/shop list",
    "a": "",
    "d": "See what is for sale"
   },
   {
    "c": "/shop add",
    "a": "name, price, role?, emoji?, description?",
    "d": "Add an item (admins)"
   },
   {
    "c": "/shop remove",
    "a": "name",
    "d": "Remove an item (admins)"
   },
   {
    "c": "/shop trade",
    "a": "user, item, price?",
    "d": "Give or sell one of your items to another member (they accept or decline)"
   },
   {
    "c": "/buy",
    "a": "item, amount?",
    "d": "Buy an item from the shop"
   },
   {
    "c": "/inventory",
    "a": "",
    "d": "See the items you own"
   }
  ]
 },
 {
  "id": "levels",
  "name": "Levels",
  "icon": "chart",
  "blurb": "XP for chatting, a rank card, leaderboards and roles you unlock at certain levels.",
  "commands": [
   {
    "c": "/rank",
    "a": "user?, color?",
    "d": "Show your level card (or someone else's)"
   },
   {
    "c": "/leaderboard",
    "a": "type?, period?",
    "d": "Top 10: levels, messages sent, or invites"
   },
   {
    "c": "/levels settings",
    "a": "xp_min?, xp_max?, cooldown?, min_length?, voice_xp?, reward_mode?, announce?",
    "d": "See or change how XP works. No options = show everything"
   },
   {
    "c": "/levels addreward",
    "a": "level, role",
    "d": "Give a role at a level"
   },
   {
    "c": "/levels removereward",
    "a": "level",
    "d": "Remove a level reward"
   },
   {
    "c": "/levels rewards",
    "a": "",
    "d": "Show level rewards"
   },
   {
    "c": "/levels ignore",
    "a": "role?, channel?",
    "d": "A role or channel that gives no XP (run again to undo)"
   },
   {
    "c": "/levels multiplier",
    "a": "x, role?, channel?",
    "d": "More (or less) XP for a role or channel"
   },
   {
    "c": "/levels boost",
    "a": "minutes, x?",
    "d": "Double XP event for everyone for a while"
   },
   {
    "c": "/levels give",
    "a": "user, amount",
    "d": "Give XP to a member"
   },
   {
    "c": "/levels remove",
    "a": "user, amount",
    "d": "Take XP from a member"
   },
   {
    "c": "/levels set",
    "a": "user, level",
    "d": "Set a member to an exact level"
   },
   {
    "c": "/levels reset",
    "a": "user",
    "d": "Reset one member to level 0"
   },
   {
    "c": "/levels resetall",
    "a": "confirm",
    "d": "Delete ALL XP of this server (cannot be undone)"
   },
   {
    "c": "/levels sync",
    "a": "",
    "d": "Give/remove reward roles for everyone to match their level"
   },
   {
    "c": "/levels card",
    "a": "background?, remove?",
    "d": "Background picture of the /rank card"
   }
  ]
 },
 {
  "id": "giveaway",
  "name": "Giveaways",
  "icon": "gift",
  "blurb": "Giveaways with requirements, bonus entries, drops, rerolls and a DM to the winners.",
  "commands": [
   {
    "c": "/giveaway start",
    "a": "prize, duration, winners?, channel?, host?, image?, description?, bonus_role?, bonus_entries?, bonus_role2?, bonus_entries2?, bonus_role3?, bonus_entries3?, required_role?, blocked_role?, blocked_role2?, min_level?, min_messages?, min_invites?, min_account_days?, min_server_days?",
    "d": "Start a giveaway"
   },
   {
    "c": "/giveaway drop",
    "a": "prize, channel?, description?, image?, required_role?",
    "d": "Quick drop: the first person to press the button wins"
   },
   {
    "c": "/giveaway edit",
    "a": "id, prize?, winners?, duration?, description?",
    "d": "Change a running giveaway"
   },
   {
    "c": "/giveaway pause",
    "a": "id",
    "d": "Pause a giveaway, or continue it if it is paused"
   },
   {
    "c": "/giveaway cancel",
    "a": "id",
    "d": "Cancel a giveaway without picking winners"
   },
   {
    "c": "/giveaway list",
    "a": "",
    "d": "Show the giveaways that are running"
   },
   {
    "c": "/giveaway bonus",
    "a": "id, role, extra",
    "d": "Add or change a bonus role on a running giveaway"
   },
   {
    "c": "/giveaway block",
    "a": "id, role",
    "d": "Block or unblock a role from a giveaway (toggle)"
   },
   {
    "c": "/giveaway entries",
    "a": "id",
    "d": "See who joined a giveaway"
   },
   {
    "c": "/giveaway remove",
    "a": "id, user",
    "d": "Remove one person from a giveaway"
   },
   {
    "c": "/giveaway end",
    "a": "id",
    "d": "End a giveaway right now"
   },
   {
    "c": "/giveaway reroll",
    "a": "id, count?",
    "d": "Pick new winners for an ended giveaway (old winners cannot win again)"
   }
  ]
 },
 {
  "id": "tags",
  "name": "Custom commands",
  "icon": "sliders",
  "blurb": "Short custom commands your staff write, like !rules.",
  "commands": [
   {
    "c": "/tag use",
    "a": "name",
    "d": "Run a custom command"
   },
   {
    "c": "/tag add",
    "a": "name, text, embed?, title?, color?, image?",
    "d": "Create or change a custom command (staff)"
   },
   {
    "c": "/tag remove",
    "a": "name",
    "d": "Delete a custom command (staff)"
   },
   {
    "c": "/tag list",
    "a": "",
    "d": "All custom commands of this server"
   },
   {
    "c": "/tag info",
    "a": "name",
    "d": "Details of one custom command"
   }
  ]
 },
 {
  "id": "invites",
  "name": "Invite tracker",
  "icon": "chart",
  "blurb": "Shows who invited whom, with joined, left and fake counts and a top list.",
  "commands": [
   {
    "c": "/invites show",
    "a": "user?",
    "d": "Invites of a member"
   },
   {
    "c": "/invites top",
    "a": "period?",
    "d": "Top 10 inviters"
   },
   {
    "c": "/invites who",
    "a": "user",
    "d": "Who invited this member?"
   },
   {
    "c": "/invites codes",
    "a": "user?",
    "d": "Live invite links of a member and how often each was used"
   },
   {
    "c": "/invites bonus",
    "a": "user, amount",
    "d": "Give or take away bonus invites (staff)"
   },
   {
    "c": "/invites reset",
    "a": "user?, all?",
    "d": "Set someone's invites back to 0 (staff)"
   },
   {
    "c": "/invites reward_add",
    "a": "invites, role",
    "d": "Give a role when someone reaches a number of invites (staff)"
   },
   {
    "c": "/invites reward_remove",
    "a": "invites",
    "d": "Remove an invite reward (staff)"
   },
   {
    "c": "/invites rewards",
    "a": "",
    "d": "List the invite rewards"
   },
   {
    "c": "/invites status",
    "a": "",
    "d": "Is the invite tracker working here?"
   }
  ]
 },
 {
  "id": "messages",
  "name": "Message stats",
  "icon": "chart",
  "blurb": "Counts messages per person, channel and day, with a top list.",
  "commands": [
   {
    "c": "/messages show",
    "a": "user?",
    "d": "A member's message counts"
   },
   {
    "c": "/messages top",
    "a": "period?, channel?",
    "d": "Top 10 chatters"
   },
   {
    "c": "/messages channels",
    "a": "period?",
    "d": "The busiest channels"
   },
   {
    "c": "/messages server",
    "a": "",
    "d": "How active the whole server is"
   },
   {
    "c": "/messages ignore",
    "a": "channel?",
    "d": "Do not count messages in a channel or category (run again to count again) (staff)"
   },
   {
    "c": "/messages reset",
    "a": "user",
    "d": "Delete one member's message counts (staff)"
   }
  ]
 },
 {
  "id": "family",
  "name": "Family",
  "icon": "users",
  "blurb": "A fun roleplay profile: marry, adopt, add brothers and sisters, and see your family tree as a picture that grows when your children marry and have kids. The names of grandparents, uncles, aunts and cousins are listed under the picture. Both people must agree, and anyone can turn it off for themselves. Set yourself as Brother or Sister and the sibling lines in the tree get colours (brothers blue, sisters purple, brother and sister teal). Works with the prefix too (!marry @user, !adopt @user, !sibling @user, !gender sister, !family stats).",
  "commands": [
   {
    "c": "/family marry",
    "a": "user",
    "d": "Propose to someone"
   },
   {
    "c": "/family adopt",
    "a": "user",
    "d": "Ask someone to become your child"
   },
   {
    "c": "/family sibling",
    "a": "user",
    "d": "Ask someone to become your brother or sister"
   },
   {
    "c": "/family divorce",
    "a": "user?",
    "d": "End a marriage"
   },
   {
    "c": "/family disown",
    "a": "user",
    "d": "Remove a child from your family"
   },
   {
    "c": "/family runaway",
    "a": "user?",
    "d": "Leave a parent"
   },
   {
    "c": "/family tree",
    "a": "user?",
    "d": "Show a family tree picture"
   },
   {
    "c": "/family manage",
    "a": "",
    "d": "See your family and manage it with buttons"
   },
   {
    "c": "/family stats",
    "a": "",
    "d": "Your family numbers and how many families JARVIS has"
   },
   {
    "c": "/family gender",
    "a": "choice?",
    "d": "Set yourself as Brother or Sister (only you can change yours)"
   },
   {
    "c": "/family optout",
    "a": "",
    "d": "Nobody can propose to you or adopt you"
   },
   {
    "c": "/family optin",
    "a": "",
    "d": "Turn family back on"
   }
  ]
 },
 {
  "id": "birthday",
  "name": "Birthdays",
  "icon": "gift",
  "blurb": "Members save a birthday, the bot wishes them and can give a role for the day.",
  "commands": [
   {
    "c": "/birthday set",
    "a": "day, month, year?",
    "d": "Save your birthday"
   },
   {
    "c": "/birthday remove",
    "a": "",
    "d": "Delete your birthday"
   },
   {
    "c": "/birthday show",
    "a": "user?",
    "d": "Show someone's birthday"
   },
   {
    "c": "/birthday panel",
    "a": "channel?, title?, text?, image?",
    "d": "Post a Set My Birthday button panel (admin)"
   },
   {
    "c": "/birthday list",
    "a": "",
    "d": "The next birthdays in this server"
   },
   {
    "c": "/birthday setup",
    "a": "channel?, role?, message?, timezone?, off?",
    "d": "Set where happy-birthday messages go (admin)"
   }
  ]
 },
 {
  "id": "fun",
  "name": "Fun",
  "icon": "gamepad",
  "blurb": "Games, polls, trivia and tic-tac-toe.",
  "commands": [
   {
    "c": "/8ball",
    "a": "question",
    "d": "Ask the magic 8-ball"
   },
   {
    "c": "/coinflip",
    "a": "",
    "d": "Flip a coin"
   },
   {
    "c": "/dice",
    "a": "sides?",
    "d": "Roll a dice"
   },
   {
    "c": "/rps",
    "a": "choice",
    "d": "Play rock paper scissors against the bot"
   },
   {
    "c": "/choose",
    "a": "options",
    "d": "Let the bot choose for you"
   },
   {
    "c": "/poll",
    "a": "question, options?, minutes?, multiple?, show_names?, role?",
    "d": "Create a poll with buttons, live results and a timer"
   },
   {
    "c": "/minigame tictactoe",
    "a": "opponent",
    "d": "Challenge someone to tic-tac-toe"
   },
   {
    "c": "/minigame rps",
    "a": "opponent",
    "d": "Rock paper scissors against a friend"
   },
   {
    "c": "/minigame trivia",
    "a": "",
    "d": "Answer a question within 20 seconds and win coins"
   },
   {
    "c": "/minigame hangman",
    "a": "",
    "d": "Guess the hidden word together with everyone in the channel"
   }
  ]
 },
 {
  "id": "interact",
  "name": "Anime reactions",
  "icon": "star",
  "blurb": "Anime GIF reactions like kiss, hug, pat, love, nuzzle and about 85 more. Use /interact (leave the action empty for the full list) or type !kiss @someone.",
  "commands": [
   {
    "c": "/interact",
    "a": "action, user?",
    "d": "Send an anime reaction GIF: kiss, hug, pat, love, slap and 85 more"
   }
  ]
 },
 {
  "id": "funtoys",
  "name": "Fun toys",
  "icon": "star",
  "blurb": "Text and picture toys that work with the prefix (for example !reverse hello or !jail @user). Servers can change the prefix, ! is the default. Reply to a message or attach a picture to use it.",
  "commands": [
   {
    "c": "!reverse",
    "a": "text",
    "d": "Write your text backwards"
   },
   {
    "c": "!mock",
    "a": "text",
    "d": "tExT lIkE tHiS"
   },
   {
    "c": "!doublestruck",
    "a": "text",
    "d": "Write in 𝔻𝕠𝕦𝕓𝕝𝕖-𝕤𝕥𝕣𝕦𝕔𝕜 letters"
   },
   {
    "c": "!morse",
    "a": "text",
    "d": "Turn text into Morse code"
   },
   {
    "c": "!emojipasta",
    "a": "text",
    "d": "Sprinkle emoji over your text"
   },
   {
    "c": "!truth",
    "a": "",
    "d": "A truth question for the group"
   },
   {
    "c": "!dare",
    "a": "",
    "d": "A fun dare for the group"
   },
   {
    "c": "!wanted",
    "a": "@user?",
    "d": "Make a funny WANTED poster with a reward (old paper look)"
   },
   {
    "c": "!jail",
    "a": "@user?",
    "d": "Put someone (or a picture) behind bars"
   },
   {
    "c": "!blur",
    "a": "@user?",
    "d": "Blur a profile picture or image"
   },
   {
    "c": "!invert",
    "a": "@user?",
    "d": "Invert the colours"
   },
   {
    "c": "!greyscale",
    "a": "@user?",
    "d": "Make it black and white"
   },
   {
    "c": "!rainbow",
    "a": "@user?",
    "d": "Shift the colours"
   },
   {
    "c": "!sepia",
    "a": "@user?",
    "d": "Old photo look"
   },
   {
    "c": "!pixelate",
    "a": "@user?",
    "d": "Turn it into big pixels"
   },
   {
    "c": "!mirror",
    "a": "@user?",
    "d": "Flip left to right"
   },
   {
    "c": "!upsidedown",
    "a": "@user?",
    "d": "Flip top to bottom"
   },
   {"c": "!rate", "a": "thing", "d": "Rate anything out of 10"},
   {"c": "!roast", "a": "@user", "d": "A light roast (!roast off to opt out)"},
   {"c": "!compliment", "a": "@user", "d": "Say something nice"},
   {"c": "!wyr", "a": "a | b?", "d": "Would you rather, with vote buttons"},
   {"c": "!nhie", "a": "", "d": "Never have I ever, with vote buttons"},
   {"c": "!quote", "a": "(reply)", "d": "Turn a message into a quote card"},
   {"c": "!connect4", "a": "@user", "d": "Connect 4 with buttons"},
   {"c": "!tictactoe", "a": "@user", "d": "Tic-tac-toe"},
   {"c": "!reactstats", "a": "@user?", "d": "Who hugged, slapped or patted whom"},
   {"c": "!fun", "a": "", "d": "The full list of reactions and toys, with tabs"}
  ]
 },
 {
  "id": "channel",
  "name": "Channel tools",
  "icon": "lock",
  "blurb": "Lock, unlock, hide or show a channel, or lock the whole server (or one category) in one go.",
  "commands": [
   {
    "c": "/channel lock",
    "a": "channel?, reason?",
    "d": "Nobody can write in a channel"
   },
   {
    "c": "/channel unlock",
    "a": "channel?",
    "d": "Let everyone write in a channel again"
   },
   {
    "c": "/channel lockall",
    "a": "category?, reason?",
    "d": "Lock EVERY text channel of the server (for raids or events)"
   },
   {
    "c": "/channel unlockall",
    "a": "category?",
    "d": "Open every channel that /channel lockall locked"
   },
   {
    "c": "/channel hide",
    "a": "channel?",
    "d": "Hide a channel from everyone"
   },
   {
    "c": "/channel show",
    "a": "channel?",
    "d": "Show a hidden channel again"
   },
   {
    "c": "/channel maintenance",
    "a": "action, channel?, message?",
    "d": "Hide the server except the channels you keep and show a #maintenance channel. Off puts everything back (admin)"
   },
   {
    "c": "/channel mediaonly",
    "a": "action, channel?",
    "d": "A channel where only pictures, videos and files are allowed"
   }
  ]
 },
 {
  "id": "emoji",
  "name": "Emoji stealer",
  "icon": "star",
  "blurb": "Copy emojis and stickers from other servers with /emoji add, /emoji sticker or by replying !steal.",
  "commands": [
   {
    "c": "/emoji add",
    "a": "emoji?, name?, file?",
    "d": "Copy emojis into this server (from other servers, a link or a file)"
   },
   {
    "c": "/emoji sticker",
    "a": "message?, file?, name?, tags?",
    "d": "Copy a sticker into this server"
   },
   {
    "c": "/emoji big",
    "a": "emoji",
    "d": "Show an emoji in full size"
   },
   {
    "c": "/emoji list",
    "a": "",
    "d": "All emojis of this server"
   },
   {
    "c": "/emoji duplicates",
    "a": "delete?",
    "d": "Find emojis that have the exact same picture, and delete the extra copies"
   },
   {
    "c": "/emoji remove",
    "a": "emoji",
    "d": "Delete an emoji of this server"
   }
  ]
 },
 {
  "id": "random",
  "name": "Random",
  "icon": "gamepad",
  "blurb": "A random meme, joke, fun fact, cat or dog.",
  "commands": [
   {
    "c": "/random",
    "a": "type, subreddit?",
    "d": "A random meme, joke, fun fact, cat or dog"
   }
  ]
 },
 {
  "id": "utility",
  "name": "Utility",
  "icon": "sliders",
  "blurb": "Avatars, user and server info and other small tools.",
  "commands": [
   {
    "c": "/invite",
    "a": "",
    "d": "Add JARVIS to your own server"
   },
   {
    "c": "/help",
    "a": "command?",
    "d": "Browse every command by category, or look up one command"
   },
   {
    "c": "/about",
    "a": "",
    "d": "About JARVIS, its creator and links"
   },
   {
    "c": "/avatar",
    "a": "user?",
    "d": "Show someone's avatar"
   },
   {
    "c": "/userinfo",
    "a": "user?",
    "d": "Detailed info about a member"
   },
   {
    "c": "/serverinfo",
    "a": "",
    "d": "Detailed info about this server"
   }
  ]
 },
 {
  "id": "setup",
  "name": "Server setup",
  "icon": "sliders",
  "blurb": "Welcome and goodbye messages, logs, autorole, role panels, sticky messages, backups and a guided setup.",
  "commands": [
   {
    "c": "/prefix",
    "a": "new_prefix?",
    "d": "Show or change the text-command prefix (like !play)"
   },
   {
    "c": "/setup template",
    "a": "template?, style?, category_style?, self_roles?, tickets?, stats?",
    "d": "Build a whole server in one go: roles, channels, role panels, tickets and settings (owner or admin)"
   },
   {
    "c": "/setup autoreact",
    "a": "channel, emojis?, off?",
    "d": "Bot adds reactions to every message in a channel"
   },
   {
    "c": "/setup welcome",
    "a": "channel?, title?, message?, image?, editor?, avatar?, dm?, test?",
    "d": "Welcome message: channel, title, text and banner image"
   },
   {
    "c": "/setup leave",
    "a": "channel?, title?, message?, image?, editor?, test?",
    "d": "Goodbye message: channel, title, text and image"
   },
   {
    "c": "/setup logs",
    "a": "channel?, type?, off?",
    "d": "Server logs: choose where each kind of log goes (no options = show settings)"
   },
   {
    "c": "/setup autorole",
    "a": "role",
    "d": "Role given to every new member"
   },
   {
    "c": "/setup supportrole",
    "a": "role",
    "d": "Role that can see support tickets"
   },
   {
    "c": "/setup vanity",
    "a": "text, role",
    "d": "Give a role to members who show your vanity in their status"
   },
   {
    "c": "/setup vanitysync",
    "a": "",
    "d": "Re-check everyone who is online right now"
   },
   {
    "c": "/setup levels",
    "a": "enabled?, channel?, announce?, message?, card?, background?, test?",
    "d": "Leveling: turn on/off and choose where level-up messages go"
   },
   {
    "c": "/setup clear",
    "a": "what",
    "d": "Remove one of the settings"
   },
   {
    "c": "/setup view",
    "a": "",
    "d": "Show the current settings"
   },
   {
    "c": "/setup panel",
    "a": "",
    "d": "One panel: see what is set up and change channels with menus"
   },
   {
    "c": "/setup wizard",
    "a": "",
    "d": "Guided setup in 5 quick steps (welcome, logs, role, protection, extras)"
   },
   {
    "c": "/setup backup",
    "a": "action, id?",
    "d": "Save or restore the roles and channels of this server"
   },
   {
    "c": "/setup appeals",
    "a": "channel?, enabled?, cooldown_days?",
    "d": "Let banned people appeal. Staff accept or decline with buttons"
   },
   {
    "c": "/health",
    "a": "",
    "d": "Check that everything you turned on can work, and see what to fix"
   },
   {
    "c": "/setup sticky",
    "a": "action, channel?, text?, embed?, title?, color?, every?",
    "d": "A message that always stays at the bottom of a channel"
   },
   {
    "c": "/setup emojis",
    "a": "",
    "d": "Browse the emojis I can use and copy their :names:"
   },
   {
    "c": "/setup vanitypanel",
    "a": "",
    "d": "Post a button members can press to check their vanity status"
   },
   {
    "c": "/setup youtube",
    "a": "creator, post_in, role?, message?",
    "d": "Announce new videos of a YouTube channel"
   },
   {
    "c": "/setup twitch",
    "a": "streamer, post_in, role?, message?",
    "d": "Announce when a Twitch streamer goes live"
   },
   {
    "c": "/setup leaderboard",
    "a": "channel?, daily?, weekly?, monthly?, show?, ping?, off?, preview?",
    "d": "Post a daily, weekly and monthly leaderboard automatically"
   },
   {
    "c": "/setup notifications",
    "a": "action?, id?",
    "d": "List, test or remove YouTube/Twitch notifications"
   },
   {
    "c": "/rolepanel",
    "a": "edit?, title?, image?",
    "d": "Make or edit a role panel with a live preview: buttons, dropdown or reactions, emoji, colours, image"
   },
   {
    "c": "/setup access extraowner",
    "a": "action?, user?",
    "d": "Trusted people who count as the owner for antinuke (real owner only)"
   },
   {
    "c": "/setup access adminrole",
    "a": "action?, role?",
    "d": "Members with this role can use all admin commands of the bot"
   },
   {
    "c": "/setup access staffrole",
    "a": "action?, role?",
    "d": "Members with this role can use the moderation commands of the bot"
   },
   {
    "c": "/setup access whitelist",
    "a": "action?, user?, role?",
    "d": "People and roles that automod and antinuke never touch"
   }
  ]
 },
 {
  "id": "voice",
  "name": "Voice rooms",
  "icon": "mic",
  "blurb": "Join a channel to get your own voice room with buttons to lock, rename or limit it.",
  "commands": [
   {
    "c": "/voice setup",
    "a": "hub?",
    "d": "Set the \"Join to create\" channel (admin)"
   },
   {
    "c": "/voice interface",
    "a": "channel?",
    "d": "Post the voice control interface in a channel (admin)"
   },
   {
    "c": "/voice lock",
    "a": "",
    "d": "Lock your room"
   },
   {
    "c": "/voice unlock",
    "a": "",
    "d": "Unlock your room"
   },
   {
    "c": "/voice hide",
    "a": "",
    "d": "Hide your room"
   },
   {
    "c": "/voice show",
    "a": "",
    "d": "Show your room"
   },
   {
    "c": "/voice rename",
    "a": "name",
    "d": "Rename your room"
   },
   {
    "c": "/voice limit",
    "a": "max",
    "d": "Set how many people can join (0 = no limit)"
   },
   {
    "c": "/voice kick",
    "a": "user",
    "d": "Remove someone from your room"
   },
   {
    "c": "/voice transfer",
    "a": "user",
    "d": "Give your room to someone else in it"
   },
   {
    "c": "/voice claim",
    "a": "",
    "d": "Become the owner if the owner left"
   }
  ]
 },
 {
  "id": "extras",
  "name": "More tools",
  "icon": "star",
  "blurb": "AFK, reminders, suggestions, starboard, verification, snipe and more.",
  "commands": [
   {
    "c": "/afk",
    "a": "reason?",
    "d": "Set yourself AFK. People who mention you will be told"
   },
   {
    "c": "/remind me",
    "a": "when, about",
    "d": "Remind me later"
   },
   {
    "c": "/remind list",
    "a": "",
    "d": "Your reminders"
   },
   {
    "c": "/remind cancel",
    "a": "id",
    "d": "Cancel a reminder"
   },
   {
    "c": "/suggest",
    "a": "idea",
    "d": "Post a suggestion for the server"
   },
   {
    "c": "/suggestions channel",
    "a": "channel",
    "d": "Where suggestions are posted"
   },
   {
    "c": "/suggestions decide",
    "a": "id, decision, reason?",
    "d": "Approve or deny a suggestion"
   },
   {
    "c": "/starboard",
    "a": "channel?, stars?",
    "d": "Save popular messages (⭐) in a channel"
   },
   {
    "c": "/verify",
    "a": "role, text?, mode?",
    "d": "Post a verification button (members click to get a role)"
   },
   {
    "c": "/snipe",
    "a": "type?",
    "d": "Show the last deleted (or edited) message in this channel"
   },
   {
    "c": "/say",
    "a": "text, channel?, as?",
    "d": "Make the bot say something, or say it as another member"
   },
   {
    "c": "/embed",
    "a": "title?, text?, color?, footer?, image_file?, thumbnail_file?, image?, channel?, editor?",
    "d": "Build and send your own embed message"
   },
   {
    "c": "/roleinfo",
    "a": "role",
    "d": "Info about a role"
   },
   {
    "c": "/channelinfo",
    "a": "channel?",
    "d": "Info about a channel"
   },
   {
    "c": "/role",
    "a": "action, user?, role?, duration?, who?, label?",
    "d": "Add or remove a role, timed roles, give a role to everyone (all) or a look-only role with no powers (fake)"
   },
   {
    "c": "/nick",
    "a": "user, nickname?",
    "d": "Change a nickname"
   },
   {
    "c": "/slots",
    "a": "bet",
    "d": "Spin the slot machine"
   },
   {
    "c": "/rob",
    "a": "user",
    "d": "Try to steal coins from someone (risky!)"
   },
   {
    "c": "!ship",
    "a": "first, second?",
    "d": "How well do two people match? (prefix command)"
   }
  ]
 }
];
window.COMMAND_COUNT = 99;
