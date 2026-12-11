# Audria for Claude

> **Status: in development. Not ready to install.**
> Audria's side of this plugin is not live yet. If you install it today, Claude shows a hook error on every turn and nothing is sent. The plugin points at Audria's staging server. This repository is shared for review.
>
> What has been tested so far: the plugin passes `claude plugin validate` and installs in Claude Code. Not tested yet: sign-in and the hooks against a live server.
>
> **Claude Code only for now.** The desktop app and claude.ai are not supported yet: whether the plugin's hooks run there has not been confirmed.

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

**Claude desktop app and claude.ai:** not supported yet.

Adding the plugin is the one thing you do. It brings its own connection to Audria: you do not add an Audria connector separately, and one sign-in covers both reading your Audria context and sending your Claude sessions.

You give consent once, on Audria's own page, when you sign in. Sessions from before you connected are never read.

## Turn it off

Remove the plugin in Claude. Nothing more is sent from that moment.
