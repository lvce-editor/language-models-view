import type { LanguageModelsState } from '../LanguageModelsState/LanguageModelsState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as GetRenderer from '../GetRenderer/GetRenderer.ts'

export const applyRender = (
  oldState: LanguageModelsState,
  newState: LanguageModelsState,
  diffResult: readonly number[],
): readonly RenderCommand[] => {
  const commands: RenderCommand[] = []
  for (const item of diffResult) {
    const fn = GetRenderer.getRenderer(item)
    const result = fn(oldState, newState)
    if (result.length > 0) {
      commands.push(result as RenderCommand)
    }
  }
  return commands
}
