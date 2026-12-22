import * as DiffModules from '../DiffModules/DiffModules.ts'
import * as LanguageModelsViewStates from '../LanguageModelsViewStates/LanguageModelsViewStates.ts'

export const diff2 = (uid: number): readonly number[] => {
  return LanguageModelsViewStates.diff(uid, DiffModules.modules, DiffModules.numbers)
}
