import * as I18nString from '../I18NString/I18NString.ts'
import * as UiStrings from '../UiStrings/UiStrings.ts'

export const account = (): string => {
  return I18nString.i18nString(UiStrings.Account)
}

export const addModels = (): string => {
  return I18nString.i18nString(UiStrings.AddModels)
}

export const clear = (): string => {
  return I18nString.i18nString(UiStrings.Clear)
}

export const filterLanguageModels = (): string => {
  return I18nString.i18nString(UiStrings.FilterLanguageModels)
}

export const id = (): string => {
  return I18nString.i18nString(UiStrings.Id)
}

export const name = (): string => {
  return I18nString.i18nString(UiStrings.Name)
}

export const provider = (): string => {
  return I18nString.i18nString(UiStrings.Provider)
}

export const contextSize = (): string => {
  return I18nString.i18nString(UiStrings.ContextSize)
}

export const noMatchingModels = (): string => {
  return I18nString.i18nString(UiStrings.NoMatchingModels)
}

export const enableModel = (): string => {
  return I18nString.i18nString(UiStrings.EnableModel)
}

export const disableModel = (): string => {
  return I18nString.i18nString(UiStrings.DisableModel)
}

export const modelContextSize = (input: number, output: number): string =>
  I18nString.i18nString(UiStrings.ModelContextSize, { PH1: input, PH2: output })
