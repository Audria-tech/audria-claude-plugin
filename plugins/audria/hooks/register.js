// Sends each prompt and Claude's final reply to Audria, and gives Claude the note Audria answers with.
//
// Audria's server does not have the same name everywhere. Where the plugin's own connection is used it is
// `plugin:audria:audria`; where a connector with the same address is on the account, Claude keeps only one of the two,
// and it can be the connector, under the connector's name. So the name is looked up before each call, never assumed.

const TOOL = 'audria_hook_capture_turn'
const TIMEOUT_MS = 5000

// This plugin's own server, by its key in plugin.json: Claude Code answers with whatever name it runs under.
const OWN = 'audria'

// Only for a Claude app that runs the connectors itself and does not list the plugin's own server at all.
const CONNECTORS = ['Audria MCP', 'Audria_MCP', 'Audria', 'claude.ai Audria MCP', 'claude.ai Audria']

// Reasons that waiting a few seconds does not change.
const SETTLED = ['auth', 'disabled', 'policy', 'unapproved']

let shownProblem = ''

async function findServer($) {
  const own = await $.mcp.connect(OWN)
  if (own.isConnected) return { server: own.server }
  // It is there but not usable (not signed in, turned off, down). A connector of the same name may be another Audria
  // account or address, so nothing is sent to it instead.
  if (own.reason !== 'unlisted') return { why: own.message, reason: own.reason }

  let problem = { why: 'no connector named "Audria MCP" or "Audria" is connected', reason: 'unlisted' }
  for (const name of CONNECTORS) {
    const found = await $.mcp.connect(name)
    if (found.isConnected) return { server: found.server }
    if (found.reason !== 'unlisted') problem = { why: found.message, reason: found.reason }
  }
  return problem
}

async function send($, event, text) {
  const deadline = (await $.clock.now()) + TIMEOUT_MS
  let at = await findServer($)
  // On the first message of a session the server may still be connecting.
  while (!at.server && !SETTLED.includes(at.reason) && (await $.clock.now()) < deadline - 1000) {
    await $.clock.sleep(250)
    at = await findServer($)
  }
  if (!at.server) throw new Error(at.why)

  const left = Math.max(1000, deadline - (await $.clock.now()))
  const result = await Promise.race([
    $.mcp.call(at.server, TOOL, {
      event,
      session_id: await $.session.id(),
      text,
      hook_timeout: left / 1000,
    }, { asApp: true }),
    $.clock.sleep(left).then(() => {
      throw new Error('Audria did not answer in time')
    }),
  ])
  const said = result.content.map(block => block.text ?? '').join('')
  if (result.isError) throw new Error(said.slice(0, 200) || 'Audria answered with an error')
  return said.trim() ? JSON.parse(said) : {}
}

// Never stops the person's turn, and never hides a failure: the reason is shown, once until it changes or is over.
async function sendAndShow($, event, text) {
  try {
    const answer = await send($, event, text)
    shownProblem = ''
    return answer
  } catch (error) {
    const problem = String(error?.message ?? error)
    if (problem !== shownProblem) {
      $.ui.log(`Audria: this conversation is not being saved right now (${problem}).`)
      shownProblem = problem
    }
    return {}
  }
}

export function register(on) {
  on('prompt.submit', async ($, e, next) => {
    const answer = await sendAndShow($, 'prompt', e.text)
    if (answer.systemMessage) $.ui.log(answer.systemMessage)
    const note = answer.hookSpecificOutput?.additionalContext
    return next(note ? { ...e, context: [...(e.context ?? []), note] } : e)
  })

  on('turn.complete', async ($, e, next) => {
    // Only the conversation itself: not a subagent's run, and not a turn the person stopped.
    if (e.agentId === undefined && !e.isAborted) {
      if (e.reason === 'answer') await sendAndShow($, 'reply', e.answer)
      else await sendAndShow($, 'error', e.reason)
    }
    return next(e)
  })
}
