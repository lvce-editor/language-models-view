import { expect, test } from '@jest/globals'
import type { LanguageModelsState } from '../src/parts/LanguageModelsState/LanguageModelsState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as RestoreState from '../src/parts/RestoreState/RestoreState.ts'

test.each([null, undefined, 'invalid', 42, {}, []] as const)('leaves default state intact for %j', (savedState) => {
  const state = createDefaultState()
  expect(RestoreState.restoreState(state, savedState)).toStrictEqual(state)
})

test.each([
  [{ filterValue: 'test filter' }, 'test filter'],
  [{ filterValue: 123 }, ''],
  [{ filterValue: null }, ''],
  [{ filterValue: 'valid filter', x: 'invalid', y: 100 }, 'valid filter'],
  [{ filterValue: '@#$%^&*()' }, '@#$%^&*()'],
  [{ filterValue: '你好世界🌍' }, '你好世界🌍'],
] as const)('restores a string filter from %j', (savedState, expected) => {
  expect(RestoreState.restoreState(createDefaultState(), savedState).filterValue).toBe(expected)
})

test('restoreState - should ignore extra properties in savedState', () => {
  const state = createDefaultState()
  const savedState = {
    anotherExtra: 123,
    extraProp: 'should be ignored',
    filterValue: 'test',
  }
  const result = RestoreState.restoreState(state, savedState)
  expect(result.filterValue).toBe('test')
  expect(result).not.toHaveProperty('extraProp')
  expect(result).not.toHaveProperty('anotherExtra')
})

test('restoreState - should preserve other state properties', () => {
  const state = createDefaultState()
  const stateWithDifferences: LanguageModelsState = {
    ...state,
    headerHeight: 30,
    rowHeight: 25,
    width: 400,
  }
  const savedState = { filterValue: 'restored' }
  const result = RestoreState.restoreState(stateWithDifferences, savedState)
  expect(result.headerHeight).toBe(30)
  expect(result.rowHeight).toBe(25)
  expect(result.width).toBe(400)
  expect(result.filterValue).toBe('restored')
})

test('restoreState - should restore filterValue with empty string', () => {
  const state = createDefaultState()
  const stateWithFilter: LanguageModelsState = {
    ...state,
    filterValue: 'some value',
  }
  const savedState = { filterValue: '' }
  const result = RestoreState.restoreState(stateWithFilter, savedState)
  expect(result.filterValue).toBe('')
})

test('restoreState - should not mutate original state', () => {
  const state = createDefaultState()
  const originalState = { ...state }
  const savedState = { filterValue: 'new' }
  RestoreState.restoreState(state, savedState)
  expect(state).toStrictEqual(originalState)
})
