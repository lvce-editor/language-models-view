import { ViewletCommand } from '@lvce-editor/constants'
import type { LanguageModelsState } from '../LanguageModelsState/LanguageModelsState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export const renderCss = (oldState: LanguageModelsState, newState: LanguageModelsState): RenderCommand => {
  const css = `--header-height: ${newState.headerHeight}px; --row-height: ${newState.rowHeight}px;`
  return [ViewletCommand.SetCss, newState.uid, css]
}
