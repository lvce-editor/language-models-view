import { ViewletCommand } from '@lvce-editor/constants'
import type { LanguageModelsState } from '../LanguageModelsState/LanguageModelsState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export const renderInputValue = (oldState: LanguageModelsState, newState: LanguageModelsState): RenderCommand => {
  return [ViewletCommand.SetValueByName, newState.uid, 'LanguageModelsFilter', newState.filterValue]
}
