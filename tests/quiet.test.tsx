import { expect, test } from 'claude-code/testing'

test('a reply draws without its bullet', async ($, on) => {
  const seen: boolean[] = []
  on('ui.render', { component: 'AssistantMessage' }, (_, e, next) => {
    seen.push(e.props.isFirstOfReply)
    return next(e)
  })
  const ui = await $.ui.mount({
    plugin: 'quiet-tools', surface: 'terminal', component: 'AssistantMessage',
    props: { text: 'hello', isFirstOfReply: true },
  })
  await ui.unmount()
  expect(seen).toEqual([false])
})

test('a tool call keeps its own row', async ($, on) => {
  const seen: string[] = []
  on('ui.render', { component: 'ToolUse' }, (_, e, next) => {
    seen.push(e.props.tool)
    return next(e)
  })
  const ui = await $.ui.mount({
    plugin: 'quiet-tools', surface: 'terminal', component: 'ToolUse',
    props: {
      tool_use_id: 'toolu_1', tool: 'Bash', input: { command: 'echo hi' },
      isRunning: false, isErrored: false, isInterrupted: false,
    },
  })
  await ui.unmount()
  expect(seen).toEqual(['Bash'])
})
