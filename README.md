# Audria for Claude

> **Status: in development. Not ready to install.**
> Audria's side of this plugin is not live yet. If you install it today, Claude shows a hook error on every turn and nothing is sent. The plugin points at Audria's staging server. This repository is shared for review.
>
> What has been tested so far: the plugin passes `claude plugin validate` and installs in Claude Code. Not tested yet: sign-in, the hooks against a live server, and the desktop app and claude.ai steps below.

This repository is the Audria plugin for Claude. It connects your Claude to your team's Audria, so that the work you do in Claude becomes part of your team's context.

In this first version the plugin only sends. Audria does not yet tell you anything inside Claude. Telling you when a teammate is working on the same thing, or has already solved it, comes in a later version.

## What the plugin sends to Audria

On every turn, the plugin sends two things to Audria's server: **your prompt** and **Claude's final reply**. Text you paste into a prompt is part of the prompt. With them it sends the id of the Claude session. If a reply fails, it sends the kind of failure.

It does not send tool output, the files Claude reads, or Claude's intermediate steps.

If the plugin cannot reach Audria on a turn, Claude sends Audria a short account of that turn instead: what you asked and what came of it.

Before anything is stored, Audria masks passwords, keys, tokens, card and bank numbers and government ID numbers. Personal and confidential conversations are held back and never shown to anyone. Audria's privacy policy applies: https://audria.tech

No program runs on your computer. This repository holds settings only:

| File | What it is |
| --- | --- |
| `plugins/audria/.claude-plugin/plugin.json` | The plugin's name and version, and the address of Audria's server |
| `plugins/audria/hooks/hooks.json` | Three hooks: a prompt is sent, Claude finishes a reply, a reply fails. Each calls Audria's `session_turn` tool |
| `plugins/audria/skills/audria/SKILL.md` | Tells Claude what Audria's capture marker means, and to report a turn the hooks did not send |
| `.claude-plugin/marketplace.json` | Lists the plugin so Claude can install it from this repository |

## Install

**Claude Code**

```bash
claude plugin marketplace add Audria-tech/audria-claude-plugin
claude plugin install audria@audria
```

Then run `/mcp` inside Claude Code, choose `audria`, and sign in with your Audria account. Signing in is a required step: until you do, nothing is sent and Claude Code shows two hook errors on every turn.

**Claude desktop app and claude.ai** (not tested yet)

1. Open Customize, then Plugins, then Add, then Add marketplace.
2. Enter `Audria-tech/audria-claude-plugin`.
3. Add the Audria plugin, open its Connectors tab, connect Audria and sign in.

You give consent once, on Audria's own page, when you sign in. Sessions from before you connected are never read.

## Turn it off

Remove the plugin in Claude. Nothing more is sent from that moment.
