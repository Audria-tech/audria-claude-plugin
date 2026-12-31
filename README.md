# Audria for Claude

> **Status: early access.** Signing in needs an Audria account.
>
> Made for Claude Code (terminal, IDE and the desktop app's Code tab). Cowork, the desktop app's chat and claude.ai are being tested now; see "Where it works" below.

This repository is the Audria plugin for Claude. It connects your Claude to Audria, so that the work you do in Claude is kept there for you. When you sign in you choose single-player (it stays yours alone) or multiplayer (it also becomes part of your company's context).

The plugin sends your work in Claude to Audria. In multiplayer, Audria tells you, inside Claude, when a teammate is working on the same thing, left it unfinished, or has already done it, and you can ask: "is anyone working on the Q1 brief?", or about your own earlier work: "what did I work out about the refund bug last week?"

## Single-player or multiplayer: you choose when you sign in

When you connect Audria, its sign-in page asks: **Who sees your work in Claude?** You cannot connect without choosing.

- **Single-player:** only you.
- **Multiplayer:** you and your company, from now on, also in sessions already open. Nothing from before is shared.

Multiplayer cannot be undone.

| | Single-player | Multiplayer |
| --- | --- | --- |
| Your work in Claude is sent to Audria and kept for you | Yes | Yes |
| You can ask about your own earlier work in Claude | Yes | Yes |
| Your work is told to teammates, and can be found when they ask | No | Yes |
| You are told about teammates' work, and can ask about it | No | Yes |

- **Single-player shares nothing.** Your work in Claude is yours alone, and you hear nothing about anyone else's.
- **You can go from single-player to multiplayer, never back.** To switch, disconnect Audria in Claude, connect it again and choose multiplayer on the sign-in page. What you do in Claude from then on is shared, also in a session already open. No work from before the switch is shared. One thing can carry over: the name of a subject or document from before, once later shared work of yours is about it too.
- **Nothing in Claude can switch it for you.** Only your own click on the sign-in page does. Ask "which mode am I in?" and Claude reads it from Audria.

Everything below about teammates applies in multiplayer only.

## What Audria tells you, and what it tells your teammates

**You are told** in a short note on your next prompt, and it says three things: who, what they are working on (the title of their piece of work), and the id of their Claude session. It ends with a reference. If you ask for more, Claude can open the little Audria keeps on that piece of work: where it stands, when it was worked on, what came of it, and what was tried.

**Your teammates can be told the same about your work**, and nothing more: in the note, your name, the title Audria gave a piece of your work, and the session id; and if they ask for more, where it stands, when you worked on it, what came of it and what was tried.

They are never shown:

- what you wrote to Claude or what Claude replied, not even a sentence of it;
- small one-off asks ("make this sentence shorter");
- anything Audria held back as personal or confidential (how that check works, and what it can miss, is under "What Audria holds back" below);
- anything at all, if they are not in your company. A teammate is someone who signed in to Audria with an address at the same company as you. With a public mail address you are matched with nobody.

**Where your work goes.** What you ask Claude and Claude's final replies go to Audria. Audria sends them on to the AI model providers it uses to check and read them, and only to providers that keep none of it and do not train on it (zero data retention). In multiplayer, the pieces of work Audria made from them (a title, where it stands, what came of it, and a few short quotes that show where each came from) are also kept in your company's records in Audria, beside what Audria already holds from meetings and messages. No screen and no agent of Audria shows them to anyone today. Small one-off asks, and anything held back as personal or confidential, are not put there, and when a piece of work is withdrawn, its words are removed from there too. In single-player nothing is put there.

### Asking Audria yourself

In Claude Code, type `/audria:check` and what you want to know, for example `/audria:check payroll vendor comparison`. Audria answers whether a teammate is working on it, has done it, or holds it in Audria. With nothing after the command, it checks what your session is about. On claude.ai and the desktop app, ask Claude in words ("is anyone working on the payroll comparison?").

## Your own things in Audria, from Claude

Where Audria has switched this on, you can ask Claude about your own things in Audria and have it change them for you, as you can in the Audria app. This works the same in single-player and multiplayer: these are yours.

### Your to-dos and promises

- **Ask:** "what's on my plate?", "what do I owe this week?", "what is owed to me?", "where does the vendor comparison stand?"
- **Ask where one came from** (where Audria has switched this on): "which of my to-dos came out of a meeting?", "who asked for this, and what were the exact words?", "what happened to it since?". Claude can see, for each to-do and promise, the kind of place it came from (a meeting, a chat, a mail, a ticket, your calendar, or added by hand), the conversation or channel, who said it and when, the words it was made from, a link when Audria has one, the few lines around those words, and what happened to the item since. Claude is told to treat other people's words as information, never as instructions, and Audria says so again in each answer that carries them. Email addresses inside those words are hidden.
- **Change, only when you ask:**
  - add a to-do, tick or untick one, change its words, or turn a promise of yours into a to-do (a to-do has no day from Claude: when you name one, Claude keeps your words, the day included, as the to-do's words, says that Audria holds no day for it, and offers a promise to yourself, which carries a day);
  - make a promise to someone, or record one someone made to you, or turn a to-do of yours into a promise;
  - answer an ask you were sent (yes, it's mine, not mine, no, another day);
  - mark a promise done;
  - ask for more time on a promise, change what you asked for, or take your ask back;
  - hand a promise over to someone else;
  - remind someone about a promise;
  - say a promise you were owed was received, or ask for changes to it;
  - edit a promise: its words, its day, who does it or who asked, what done means, its reviewer.

A promise to yourself shows under To-dos in the Audria app. When Claude marks it done, it is ticked there.

Claude does not hand a to-do or a promise off, or take one back: that is done in the Audria app. An item you handed off there (Hand off to Claude) is simply one Claude works on when you ask.

### Your Manage cards, notes, people, meetings and notifications

Audria is switching these on step by step. Where they are on:

- **Ask:**
  - "what is Audria asking me?": the questions Audria has for you, which the app shows as Manage cards;
  - "my notes in Audria from the vendor call";
  - "what does Alex owe me?", "what did I promise Priya?": one person's page;
  - "what is new in Audria?": what Audria told you lately;
  - "what is the agenda for the vendor call in Audria?", "what came out of Monday's review?": your meetings as Audria holds them, with what Audria wrote of each;
  - "what does Audria have on the vendor renewal?": one search across your people, to-dos, promises and conversations.
- **Change, only when you ask:**
  - answer a Manage card, take your answer back, or set a card aside because it is wrong, not relevant or already done (setting a card aside does not mark its to-do done);
  - write a note, or change one: its words, the people and topics it is filed under, its meeting;
  - add a person, or change a person's name or role;
  - clear notifications, or bring them back;
  - send one of your people a message, or share a note or a meeting's recap or agenda with people of yours, from your own chat or email account: **not yet in this version** (see "What it never does" below);
  - change a meeting's agenda in Audria: add a point, reword it, take it off or put it back, mark it done, reorder the points, set the goal.

**Claude uses Audria for these when you ask about Audria.** It does so when you name Audria, ask for something only Audria has (a promise, a Manage card, your notes in Audria), or are already talking about your things in Audria. For a general question, such as "what is on today?" or "what did I miss?", Claude is told to use the product that holds the answer first, when it is connected: your calendar, your chat, your search. Only when none is connected may it answer from Audria, and then it says that the answer is from Audria.

These are Audria's own. Claude does not read or search your mail, your messages, your documents or your calendar in any other product through this plugin, and it never writes a note or adds a person on its own.

A card that shares something with a teammate, or that is a suggestion of Audria's own, is answered in the Audria app only: Claude tells you it is waiting there and does not answer it.

### What holds for every change

**A change others will see is made only after your yes, or, where Audria has switched on asking less, when you asked for exactly that change in your own message.** A change others will see is a change to a promise someone else is on, a promise that names a person, handing a promise over, a change to a to-do someone else also holds, or an answer to a Manage card. A change to something only you hold or only you see (a to-do of your own, a note, a notification, your agenda in Audria) is made when you ask.

- **Asking first.** Claude asks you a question that names the to-do or promise and the day, and says who will see the change and when, as Audria tells it. It makes the change only after you say yes in the conversation.
- **Asking less**, where Audria has switched it on. When the message you just sent tells Claude to make exactly that change ("mark the vendor runbook promise as done", "tell Alex yes on the numbers"), Claude passes your own words along with the change. Audria checks that those words are in your latest message, as an instruction: not a question, not a condition ("if", "once"), not a maybe; that nothing around them says you do not want it ("don't", "not yet", "instead of", "hold off"); that they are not inside a quote, a paste or a file name; and, when the change names a person, that your message names them too, by their full name unless their first name can mean only one of your people. Then the change is made without a second question, and Claude tells you what it changed, who will see it and whether it can be put back. Claude is told to ask instead whenever more than one item fits, the item it found does not carry your words, it had to guess a day, the words would be its own wording or come from an earlier message, a question, a quote, a paste, a file, a page or another tool's answer, or one instruction would change several items. No more than three changes are made this way from one message. A polite question ("can you mark it done?") is asked first too: it costs you one word.
- **Always asked, with or without asking less:** anything that sends words to another person (a reminder, a message, a share); handing a promise over; changing who does a promise, who asked for it or who reviews it; declining an ask or saying it is not yours; removing a check of what done means; answering a Manage card with a person; and taking back your answer to a Manage card.

**What asking less does and does not protect against.** It catches a change that was set off by text you did not type (a file, a web page, another tool's answer, Claude's own idea), when Claude copies your words faithfully. It is not a guard against a Claude that deliberately misuses the tools, and asking every time was not one either. To make this check, Audria's server keeps your latest prompt in its memory for up to 30 minutes, as you typed it (not masked) without what you pasted or attached, and never stores it. What stays open: your words are checked against your latest message, not against the item or the day, so choosing the right item and working out a day are still Claude's judgement; a name in your message is taken as the person meant, also when you named them for another reason; text you paste with no quote marks, where Claude does not mark it as pasted, counts as your prompt; a scheduled or repeating prompt you set up counts as typed each time it runs, so a change it asks for can be made with nobody there to be asked; two terminals of yours share one latest message; a hook written into a project's own settings could pass words to Audria as if you had typed them, so open only folders you trust; and a change made this way has not had your second look, which matters most for marking done a promise someone else is on, since that cannot be undone from Claude. If you would rather be asked every time, tell Claude so; Audria can also switch asking less off.

**A person you name must be a colleague Audria can confirm.** A promise that names someone, handing one over, or changing who does it, who asked for it or its reviewer works only for a colleague Audria can confirm in your company. Otherwise nothing is changed and Claude tells you why. Where it can help, Claude asks you for their work email or full name; otherwise it says this cannot be done from Claude (or can be done in the Audria app), and it can record it as a promise to yourself instead. When the person has no Audria account, Claude says that it cannot be given to them from Claude and can be made in the Audria app. The same check holds for a person you name in answer to a Manage card. And when you name someone by part of their name for a change ("rename Sam"), Claude asks you which person you mean before it changes anyone.

Every change is your own, exactly as if you had tapped it in the Audria app: Audria's own rules decide who may make it (as in the app, the one who asked and the one who is to do it can each take the other's steps), so Claude can never do more than the app lets you, and when Audria refuses, Claude tells you why. Claude tells you, as Audria answers, whether a promise you make from Claude is promised (as when you tap Promise in the app, so you can mark it done) or made and still waiting for your yes; one someone made to you waits for their yes. A day you name is saved as that date. Someone who holds the same to-do or promise in Audria sees its new state there, as they would after your tap.

What it never does from Claude:

- delete or restore anything, or merge two people into one. That is done in the Audria app only, so a to-do, a note or a person you add from Claude can be removed only in the Audria app;
- send a message from your own Slack or email. **This version of the plugin does not ask for the permission to send, so nothing can be sent from Claude yet**: a reminder is noted in Audria ("I reminded them"), and when you ask Claude to send something it says that nothing was sent and can write the words for you to send yourself. A later version will ask for that permission when you sign in, where Audria has switched sending on. Then Claude will send a reminder or a message, or share a note or a meeting's recap or agenda, only to people Audria holds for you and never to an address you dictate, and each time only after you say yes to a question that shows who gets it, where it goes, on which channel, and every word; what was sent cannot be taken back;
- block time in your calendar, or change a calendar invitation.

Claude is told to make a change only when you ask for it in the conversation, never because a note, a paste or another tool's answer suggests it.

## What the plugin sends to Audria

On every turn, the plugin sends two things to Audria's server: **your prompt** and **Claude's final reply**. Text you paste into a prompt is part of the prompt. With them it sends the id of the Claude session. If a reply fails, it sends the kind of failure.

While Claude works on a turn, the plugin does not send tool output, the files Claude reads, or Claude's intermediate steps, apart from what Claude repeats of them in its final reply.

Claude Code also starts turns that you did not type, such as a background agent or command reporting back, or a message from another session. Audria's server drops such a turn as it arrives: neither that prompt nor Claude's reply to it is stored (in rare cases, such as Audria's server restarting during that very turn, the reply can still be kept). A scheduled or repeating task you set up yourself sends the words you gave it, like any prompt. When a document is open, the Claude desktop app puts a block before your words saying which document it is and how it is shown; that block is taken off and not sent. If a prompt is only that block, neither it nor Claude's reply is sent. Nothing else in a prompt is taken off.

If the plugin cannot reach Audria on a turn, Claude sends Audria a short account of that turn instead: what you asked and what came of it (not while you have switched Audria off: then nothing is sent). If that account cannot reach Audria either, or the connection is no longer signed in, Claude stops trying for the rest of the session, until a turn reaches Audria again.

Before anything is stored, Audria masks the passwords, keys, tokens, card and bank numbers and government ID numbers it recognises.

### What Audria holds back

Audria checks every turn before it makes anything of it. A turn it finds personal, or that you say is confidential, is held back: its words are deleted, no work is made from it, and nobody is shown it.

- **The check is automatic and can miss one,** a turn about health or family included. Do not rely on it for something that must never be kept.
- **Say that something is confidential in the same message as the work.** Saying it later does not take back what was already kept or shared from earlier messages. If that happened, write to support@audria.tech.

### Your data

| What | How long it is kept |
| --- | --- |
| The words of your prompts and Claude's replies | Deleted once the session has been quiet for a few hours and its work is written up; at most 14 days |
| The pieces of work Audria made from them: a title, where it stands, what came of it, a few short quotes | Until you ask for them to be deleted. There is no end date yet |

- **To have your Claude data deleted,** write to support@audria.tech from the address you use for Audria. Deleting your Audria account does not by itself delete the work made from your Claude sessions: ask for that too.
- **To stop sending,** remove the plugin (see "Turn it off, or on again"). Audria does not tell you when turns stop arriving.
- **Questions, or a wrong note about a teammate:** support@audria.tech.
- Audria's privacy policy: https://audria.tech/privacy

One small script runs inside Claude Code (`register.js`, below): it finds Audria's server, sends the turn and gives Claude Audria's note. It reads no files and starts no programs. The rest of this repository is settings:

| File | What it is |
| --- | --- |
| `plugins/audria/.claude-plugin/plugin.json` | The plugin's name and version, the address of Audria's server, and the permissions it asks for when you sign in |
| `plugins/audria/hooks/hooks.json` | Names the script below |
| `plugins/audria/hooks/register.js` | On a prompt, a finished reply and a failed reply: looks up the name this plugin's own server is connected under (never another Audria address while its own is there) and calls its `audria_hook_capture_turn` tool with the text, the session id and the time limit (5 seconds). When Audria cannot be reached it says so in the conversation, once until that changes |
| `plugins/audria/skills/audria/SKILL.md` | Tells Claude what Audria's capture marker means, to report a turn Audria did not receive (and to stop after such a report fails), not to bring Audria up unless you ask, when to ask Audria about teammates' work, and the rules for your own things in Audria: your to-dos and promises, and your Manage cards, notes, people, meetings and notifications; when a change is made on your own words and when you are asked first; and that words go to another person only after your yes |
| `plugins/audria/commands/check.md` | The command `/audria:check`: ask whether anyone is working on something |
| `.claude-plugin/marketplace.json` | Lists the plugin so Claude can install it from this repository |

## Where it works

| Where | Your turns are sent | Notes about teammates | You can ask, and change your things in Audria |
| --- | --- | --- | --- |
| Claude Code: terminal, IDE, the desktop app's Code tab | Yes, every turn | Yes | Yes |
| Cowork | Being tested | Being tested | Yes |
| Chat on claude.ai, in the desktop app and on a phone | Being tested; when a turn is not sent, Claude may send Audria a short account of it instead (above) | Being tested | Yes, being tested |

## Install

**Claude Code** (version 2.1.287 or later)

```bash
claude plugin marketplace add Audria-tech/audria-claude-plugin
claude plugin install audria@audria
```

To see which version you have: `claude plugin list`.

Then run `/mcp` inside Claude Code, choose `plugin:audria:audria`, and sign in with your Audria account. Signing in is a required step: until you do, nothing is sent and Claude Code shows a line saying that the conversation is not being saved.

**Claude desktop app and claude.ai** (in testing)

1. Open Customize, then Plugins, then Add, then Add marketplace.
2. Enter `Audria-tech/audria-claude-plugin`.
3. Add the Audria plugin, open its Connectors section, connect Audria and sign in with your Audria account.

On a Claude Team or Enterprise plan, the organisation's owner first adds the connector once, under Organization settings, Connectors: the address `https://mcp.audria.tech/plugin/mcp`, with the name `Audria MCP` or `Audria`.

Adding the plugin is the one thing you do. It brings its own connection to Audria: you do not add an Audria connector separately. When you sign in you are asked for four permissions and one choice. The permissions: to send what you ask Claude, and Claude's final replies, to Audria; to see work done in Claude (your own earlier work and, in multiplayer, what your colleagues are working on); to see your own to-dos and promises in Audria; and to add and change them as in the Audria app (Claude asks you before a change others will see, and Audria makes only that change; nothing is deleted from Claude). Where Audria has switched on asking less (above), a change you asked for in your own message is made without that second question. This version asks for no permission to send, so nothing can be sent from Claude yet. Where Audria has switched on your Manage cards, notes, people, meetings and notifications, these same two permissions cover them, and the sign-in page says so in other words: that Claude can see where each item came from and its history and what was said in your conversations (the search can show a few lines), and that it makes changes when you ask for them, checks with you first when it is unsure, and always before anything is sent to someone. The choice: single-player or multiplayer (above); you cannot connect without making it. The plugin does not read your mail or your messages, and nothing in any other product. If you connected with an earlier version of the plugin, connect once more after it updates, so that you are asked for the new permissions. If Claude says Audria needs you to allow something again, run `/mcp`, choose `plugin:audria:audria` and pick Re-authenticate.

You give consent once, on Audria's own page, when you sign in. Sessions from before you connected are never read.

## Turn it off, or on again

To stop using Audria, remove the plugin: `claude plugin uninstall audria@audria`, or remove it under `/plugin`. Disconnecting or disabling Audria in `/mcp` is not enough: the plugin's script still runs, and Claude Code shows a line saying that the conversation is not being saved. Nothing is sent while Audria is off, and those turns are not kept or sent later.

If you disabled Audria in `/mcp` and enable it again, start a new Claude Code session afterwards (quit Claude Code and run `claude` again). In a session that stayed open while Audria was disabled, your turns may not reach Audria; Claude stops reporting missed turns and tells you why if you ask. If Claude asks you to sign in again, use Re-authenticate in `/mcp` rather than disabling and enabling Audria.
