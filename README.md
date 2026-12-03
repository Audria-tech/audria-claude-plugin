# Audria for Claude

> **Status: in development. Not ready to install.**
> Audria's side of this plugin is not live yet. If you install it today, Claude shows a hook error on every turn and nothing is sent or shown. The plugin points at Audria's staging server. This repository is shared for review.
>
> What has been tested so far: the plugin passes `claude plugin validate`, installs in Claude Code, and offers `/audria:check`. Not tested yet: sign-in, the hooks against a live server, and the desktop app and claude.ai steps below.

This repository is the Audria plugin for Claude. It connects your Claude to your team's Audria.

- When a teammate is working on the same thing as you, or has already solved it, Audria tells you inside Claude.
- You can ask Claude at any time: "is anyone working on this?"

## What the plugin sends to Audria

On every turn, the plugin sends two things to Audria's server: **your prompt** and **Claude's final reply**.

It does not send tool output, file contents, or Claude's intermediate steps. Before anything is stored, Audria masks passwords, keys, tokens, card and bank numbers and government ID numbers. Personal and confidential conversations are held back and never shown to anyone. Audria's privacy policy applies: https://audria.tech

No program runs on your computer. This repository holds settings only:

| File | What it is |
| --- | --- |
| `plugins/audria/.claude-plugin/plugin.json` | The plugin's name and version, and the address of Audria's server |
| `plugins/audria/hooks/hooks.json` | Three hooks: a prompt is sent, Claude finishes a reply, a reply fails. Each calls Audria's `session_turn` tool |
| `plugins/audria/skills/audria/SKILL.md` | Tells Claude how to show Audria's alerts and when to ask Audria |
| `plugins/audria/commands/check.md` | The command `/audria:check` |
| `.claude-plugin/marketplace.json` | Lists the plugin so Claude can install it from this repository |

## Install

**Claude Code**

```bash
claude plugin marketplace add Audria-tech/audria-claude-plugin
claude plugin install audria@audria
```

Then run `/mcp` inside Claude Code, choose `audria`, and sign in with your Audria account.

**Claude desktop app and claude.ai** (not tested yet)

1. Open Customize, then Plugins, then Add, then Add marketplace.
2. Enter `Audria-tech/audria-claude-plugin`.
3. Add the Audria plugin, open its Connectors tab, connect Audria and sign in.

You give consent once, on Audria's own page, when you sign in.

## Turn it off

Remove the plugin in Claude. Nothing more is sent from that moment.
