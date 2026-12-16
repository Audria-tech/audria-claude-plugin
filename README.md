# Audria for Claude

> **Status: in testing, for Audria's own test accounts.**
> The plugin points at Audria's staging server, so signing in needs an Audria staging account. It is not for general use yet.
>
> Claude Code is the supported surface. The desktop app and claude.ai are being tested now.

This repository is the Audria plugin for Claude. It connects your Claude to your team's Audria, so that the work you do in Claude becomes part of your team's context.

In this first version the plugin only sends. Audria does not yet tell you anything inside Claude. Telling you when a teammate is working on the same thing, or has already solved it, comes in a later version.

## What the plugin sends to Audria

On every turn, the plugin sends two things to Audria's server: **your prompt** and **Claude's final reply**. Text you paste into a prompt is part of the prompt. With them it sends the id of the Claude session. If a reply fails, it sends the kind of failure.

While Claude works on a turn, the plugin does not send tool output, the files Claude reads, or Claude's intermediate steps.

One thing to know: Claude Code also starts a turn for some things you did not type, such as a scheduled or repeating task, a background agent reporting back, or a message from another session. The plugin sends these as prompts too, and such a prompt can carry tool output or file content. We are checking this on real sessions and will leave these events out; until then, do not assume that only what you typed is sent.

If the plugin cannot reach Audria on a turn, Claude sends Audria a short account of that turn instead: what you asked and what came of it.

Before anything is stored, Audria masks passwords, keys, tokens, card and bank numbers and government ID numbers. Personal and confidential conversations are held back and never shown to anyone. Audria's privacy policy applies: https://audria.tech

No program runs on your computer. This repository holds settings only:

| File | What it is |
| --- | --- |
| `plugins/audria/.claude-plugin/plugin.json` | The plugin's name and version, and the address of Audria's server |
| `plugins/audria/hooks/hooks.json` | Three hooks: a prompt is sent, Claude finishes a reply, a reply fails. Each calls Audria's `audria_hook_capture_turn` tool |
| `plugins/audria/skills/audria/SKILL.md` | Tells Claude what Audria's capture marker means, and to report a turn the hooks did not send |
| `.claude-plugin/marketplace.json` | Lists the plugin so Claude can install it from this repository |

## Install

**Claude Code**

```bash
claude plugin marketplace add Audria-tech/audria-claude-plugin
claude plugin install audria@audria
```

Then run `/mcp` inside Claude Code, choose `plugin:audria:audria`, and sign in with your Audria account. Signing in is a required step: until you do, nothing is sent and Claude Code shows two hook errors on every turn.

**Claude desktop app and claude.ai** (in testing)

1. Open Customize, then Plugins, then Add, then Add marketplace.
2. Enter `Audria-tech/audria-claude-plugin`.
3. Add the Audria plugin, open its Connectors section, connect Audria and sign in with your Audria account.

On a Claude Team or Enterprise plan, the organisation's owner first has to make the plugin available to members.

Adding the plugin is the one thing you do. It brings its own connection to Audria: you do not add an Audria connector separately. When you sign in you are asked for one permission only: to send what you ask Claude, and Claude's final replies, to Audria. The plugin does not read your meetings, mail, messages or anything else in Audria.

You give consent once, on Audria's own page, when you sign in. Sessions from before you connected are never read.

## Turn it off

Remove the plugin in Claude. Nothing more is sent from that moment.
