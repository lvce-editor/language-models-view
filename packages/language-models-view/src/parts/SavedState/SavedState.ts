import type { LanguageModel } from '../LanguageModel/LanguageModel.ts'
export interface SavedState {
  readonly filterValue: string
  readonly models: readonly LanguageModel[]
}
