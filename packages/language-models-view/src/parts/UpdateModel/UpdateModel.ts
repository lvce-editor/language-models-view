import type { LanguageModelsState } from '../LanguageModelsState/LanguageModelsState.ts'
import * as CacheStorage from '../CacheStorage/CacheStorage.ts'
import { getDisabledModelIds } from '../GetDisabledModelIds/GetDisabledModelIds.ts'

export const updateModel = async (
  state: Readonly<LanguageModelsState>,
  modelId: Readonly<string>,
  enabled: Readonly<boolean>,
): Promise<LanguageModelsState> => {
  const { cacheKey, cacheName, filteredModels, models } = state
  const updatedModels = models.map((model) => {
    if (model.id === modelId) {
      return { ...model, enabled }
    }
    return model
  })

  const updatedFilteredModels = filteredModels.map((model) => {
    if (model.id === modelId) {
      return { ...model, enabled }
    }
    return model
  })

  // Get all disabled models
  const disabledModels = getDisabledModelIds(updatedModels)

  // Save to cache
  await CacheStorage.saveDisabledModels(disabledModels, cacheName, cacheKey)

  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- commands run through ViewletRegistry.wrapCommand, which only passes the captured state; moving to a latest-state API is a separate refactor
    ...state,
    filteredModels: updatedFilteredModels,
    models: updatedModels,
  }
}
