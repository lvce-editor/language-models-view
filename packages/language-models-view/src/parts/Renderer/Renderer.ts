import type { LanguageModelsState } from '../LanguageModelsState/LanguageModelsState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export interface Renderer {
  (oldState: LanguageModelsState, newState: LanguageModelsState): RenderCommand | readonly []
}
