import { ViewletCommand } from '@lvce-editor/constants'
import { diffTree } from '@lvce-editor/virtual-dom-worker'
import type { LanguageModelsState } from '../LanguageModelsState/LanguageModelsState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import { renderItems } from '../RenderItems/RenderItems.ts'

export const renderIncremental = (oldState: LanguageModelsState, newState: LanguageModelsState): RenderCommand => {
  const oldDom = renderItems(oldState, oldState)[2]
  const newDom = renderItems(newState, newState)[2]
  const patches = diffTree(oldDom, newDom)
  return [ViewletCommand.SetPatches, newState.uid, patches]
}
