import { expect, test } from '@jest/globals'
import { EventExpression } from '@lvce-editor/constants'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { renderEventListeners } from '../src/parts/RenderEventListeners/RenderEventListeners.ts'

test('renderEventListeners should return an array', () => {
  const result = renderEventListeners()
  expect(Array.isArray(result)).toBe(true)
})

test('renderEventListeners should return a readonly array', () => {
  const result = renderEventListeners()
  expect([...result]).toStrictEqual(result)
})

test('renderEventListeners should return 7 event listeners', () => {
  const result = renderEventListeners()
  expect(result).toHaveLength(7)
})

test('renderEventListeners should include HandleFilterInput listener with EventExpression.TargetValue', () => {
  const result = renderEventListeners()
  const handleFilterInputListener = result.find((listener) => listener.name === DomEventListenerFunctions.HandleFilterInput)
  expect(handleFilterInputListener).toStrictEqual({
    name: DomEventListenerFunctions.HandleFilterInput,
    params: ['handleFilterInput', EventExpression.TargetValue],
  })
})

test('renderEventListeners should include HandleAddModelsClick listener', () => {
  const result = renderEventListeners()
  const handleAddModelsClickListener = result.find((listener) => listener.name === DomEventListenerFunctions.HandleAddModelsClick)
  expect(handleAddModelsClickListener).toStrictEqual({
    name: DomEventListenerFunctions.HandleAddModelsClick,
    params: ['handleAddModelsClick'],
  })
})

test('renderEventListeners should include HandleClearClick listener', () => {
  const result = renderEventListeners()
  const handleClearClickListener = result.find((listener) => listener.name === DomEventListenerFunctions.HandleClearClick)
  expect(handleClearClickListener).toStrictEqual({
    name: DomEventListenerFunctions.HandleClearClick,
    params: ['handleClearClick'],
  })
})

test('renderEventListeners should include HandleContextMenu listener with preventDefault', () => {
  const result = renderEventListeners()
  const handleContextMenuListener = result.find((listener) => listener.name === DomEventListenerFunctions.HandleContextMenu)
  expect(handleContextMenuListener).toStrictEqual({
    name: DomEventListenerFunctions.HandleContextMenu,
    params: ['handleContextMenu', EventExpression.Button, EventExpression.ClientX, EventExpression.ClientY],
    preventDefault: true,
  })
})

test('renderEventListeners should include HandleMouseDown listener with preventDefault and stopPropagation', () => {
  const result = renderEventListeners()
  const handleMouseDownListener = result.find((listener) => listener.name === DomEventListenerFunctions.HandleMouseDown)
  expect(handleMouseDownListener).toStrictEqual({
    name: DomEventListenerFunctions.HandleMouseDown,
    params: ['handleTableRowClick', EventExpression.Button, EventExpression.ClientX, EventExpression.ClientY],
    preventDefault: true,
    stopPropagation: true,
  })
})

test('renderEventListeners should include HandleCheckboxChange listener with stopPropagation', () => {
  const result = renderEventListeners()
  const handleCheckboxChangeListener = result.find((listener) => listener.name === DomEventListenerFunctions.HandleCheckboxChange)
  expect(handleCheckboxChangeListener).toStrictEqual({
    name: DomEventListenerFunctions.HandleCheckboxChange,
    params: ['handleCheckboxChange', EventExpression.TargetName, EventExpression.TargetValue],
    stopPropagation: true,
  })
})

test('renderEventListeners should include HandleHeaderContextMenu listener with preventDefault', () => {
  const result = renderEventListeners()
  const handleHeaderContextMenuListener = result.find((listener) => listener.name === DomEventListenerFunctions.HandleHeaderContextMenu)
  expect(handleHeaderContextMenuListener).toStrictEqual({
    name: DomEventListenerFunctions.HandleHeaderContextMenu,
    params: ['handleHeaderContextMenu'],
    preventDefault: true,
  })
})

test('renderEventListeners should return consistent results on multiple calls', () => {
  const result1 = renderEventListeners()
  const result2 = renderEventListeners()
  expect(result1).toStrictEqual(result2)
})

test('renderEventListeners event listeners should have correct structure', () => {
  const result = renderEventListeners()
  for (const listener of result) {
    expect(listener).toHaveProperty('name')
    expect(listener).toHaveProperty('params')
    expect(typeof listener.name).toBe('number')
    expect(Array.isArray(listener.params)).toBe(true)
  }
})

test('renderEventListeners should have listeners in expected order', () => {
  const result = renderEventListeners()
  const names = result.map((listener) => listener.name)
  expect(names).toStrictEqual([
    DomEventListenerFunctions.HandleFilterInput,
    DomEventListenerFunctions.HandleAddModelsClick,
    DomEventListenerFunctions.HandleClearClick,
    DomEventListenerFunctions.HandleContextMenu,
    DomEventListenerFunctions.HandleMouseDown,
    DomEventListenerFunctions.HandleCheckboxChange,
    DomEventListenerFunctions.HandleHeaderContextMenu,
  ])
})

test('renderEventListeners should only have preventDefault set for specific listeners', () => {
  const result = renderEventListeners()
  const listenersWithPreventDefault = result.filter((listener) => listener.preventDefault === true)
  expect(listenersWithPreventDefault).toHaveLength(3)
  expect(listenersWithPreventDefault[0].name).toBe(DomEventListenerFunctions.HandleContextMenu)
  expect(listenersWithPreventDefault[1].name).toBe(DomEventListenerFunctions.HandleMouseDown)
  expect(listenersWithPreventDefault[2].name).toBe(DomEventListenerFunctions.HandleHeaderContextMenu)
})

test('renderEventListeners should have stopPropagation set for HandleMouseDown and HandleCheckboxChange', () => {
  const result = renderEventListeners()
  const listenersWithStopPropagation = result.filter((listener) => listener.stopPropagation === true)
  expect(listenersWithStopPropagation).toHaveLength(2)
  expect(listenersWithStopPropagation[0].name).toBe(DomEventListenerFunctions.HandleMouseDown)
  expect(listenersWithStopPropagation[1].name).toBe(DomEventListenerFunctions.HandleCheckboxChange)
})

test('renderEventListeners all params should be strings', () => {
  const result = renderEventListeners()
  for (const listener of result) {
    for (const param of listener.params) {
      expect(typeof param).toBe('string')
    }
  }
})
