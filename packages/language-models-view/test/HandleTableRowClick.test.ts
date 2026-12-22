import { expect, test } from '@jest/globals'
import type { LanguageModelsState } from '../src/parts/LanguageModelsState/LanguageModelsState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleTableRowClick } from '../src/parts/HandleTableRowClick/HandleTableRowClick.ts'

const fixtures = [
  {
    capabilities: { tools: false, vision: false },
    deprecated: false,
    enabled: true,
    id: 'gpt-4',
    inputContextSize: 8192,
    name: 'GPT-4',
    outputContextSize: 4096,
    provider: 'openai',
    selected: false,
  },
  {
    capabilities: { tools: false, vision: false },
    deprecated: false,
    enabled: true,
    id: 'claude',
    inputContextSize: 200_000,
    name: 'Claude',
    outputContextSize: 4096,
    provider: 'anthropic',
    selected: false,
  },
] satisfies LanguageModelsState['models']

test.each([
  { button: 0, clickY: 60, expected: [true, false], initial: [false, false], name: 'first row', viewY: 0 },
  { button: 0, clickY: 60, expected: [false], initial: [true], name: 'selected row', viewY: 0 },
  { button: 0, clickY: 80, expected: [false, true], initial: [false, false], name: 'second row', viewY: 0 },
  { button: 0, clickY: 80, expected: [false, true], initial: [true, false], name: 'new row after selection', viewY: 0 },
  { button: 0, clickY: 10, expected: [false], initial: [false], name: 'header', viewY: 0 },
  { button: 2, clickY: 35, expected: [false], initial: [false], name: 'right click', viewY: 0 },
  { button: 0, clickY: 160, expected: [true], initial: [false], name: 'view with an offset', viewY: 100 },
  { button: 0, clickY: 200, expected: [false], initial: [false], name: 'below last row', viewY: 0 },
] as const)('handles a row click on $name', ({ button, clickY, expected, initial, viewY }) => {
  const models = initial.map((selected, index) => ({ ...fixtures[index], selected }))
  const state = { ...createDefaultState(), filteredModels: models, models, x: 0, y: viewY }
  const result = handleTableRowClick(state, button, 0, clickY)
  expect(result.models.map((model) => model.selected)).toStrictEqual(expected)
  expect(result.filteredModels.map((model) => model.selected)).toStrictEqual(expected)
})

test('handleTableRowClick preserves other state properties', () => {
  const state: LanguageModelsState = {
    ...createDefaultState(),
    filteredModels: [
      {
        capabilities: { tools: false, vision: false },
        deprecated: false,
        enabled: true,
        id: 'gpt-4',
        inputContextSize: 8192,
        name: 'GPT-4',
        outputContextSize: 4096,
        provider: 'openai',
        selected: false,
      },
    ],
    filterValue: 'test filter',
    models: [
      {
        capabilities: { tools: false, vision: false },
        deprecated: false,
        enabled: true,
        id: 'gpt-4',
        inputContextSize: 8192,
        name: 'GPT-4',
        outputContextSize: 4096,
        provider: 'openai',
        selected: false,
      },
    ],
    platform: 2,
    scrollBarHeight: 15,
    uid: 999,
    width: 1200,
    x: 50,
    y: 100,
  }

  const result = handleTableRowClick(state, 0, 0, 135)

  expect(result.filterValue).toBe('test filter')
  expect(result.platform).toBe(2)
  expect(result.scrollBarHeight).toBe(15)
  expect(result.uid).toBe(999)
  expect(result.width).toBe(1200)
  expect(result.x).toBe(50)
  expect(result.y).toBe(100)
})
