import type { Register } from 'claude-code'

// Tool calls and their results sit on the background past prompts have
// (userMessageBackground, SURFACE from colors.sh), so replies stand apart.
const BACKGROUND = 'userMessageBackground'

export const register: Register = on => {
  // Replies: no ● on the block that opens one.
  on('ui.render', { component: 'AssistantMessage' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, isFirstOfReply: false } }))

  // The call's row. No prop hides its ●, so its two-cell gutter is painted over.
  on('ui.render', { component: 'ToolUse' }, async ($, e, next) => {
    if (e.surface !== 'terminal') {
      return next(e)
    }
    const { Box } = $.ui.resolve(e)
    return (
      <Box flexDirection="column" backgroundColor={BACKGROUND}>
        {await next(e)}
        <Box width={e.viewport?.columns} height={0} />
        <Box position="absolute" top={0} bottom={0} left={0} width={2} backgroundColor={BACKGROUND} />
      </Box>
    )
  })

  // Its result, and the folded line ("Read 3 files, ran 2 shell commands").
  // A Box around a built-in row takes no width, so an empty one beside it
  // stretches the background to the full line.
  for (const component of ['ToolResult', 'ToolGroup'] as const) {
    on('ui.render', { component }, async ($, e, next) => {
      if (e.surface !== 'terminal') {
        return next(e)
      }
      const { Box } = $.ui.resolve(e)
      return (
        <Box flexDirection="column" backgroundColor={BACKGROUND}>
          {await next(e)}
          <Box width={e.viewport?.columns} height={0} />
        </Box>
      )
    })
  }
}
