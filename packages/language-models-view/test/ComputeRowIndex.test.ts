import { expect, test } from '@jest/globals'
import * as ComputeRowIndex from '../src/parts/ComputeRowIndex/ComputeRowIndex.ts'

const HEADER_HEIGHT = 25
const ROW_HEIGHT = 20

test.each([
  [10, HEADER_HEIGHT, ROW_HEIGHT, -1],
  [24, HEADER_HEIGHT, ROW_HEIGHT, -1],
  [25, HEADER_HEIGHT, ROW_HEIGHT, 0],
  [30, HEADER_HEIGHT, ROW_HEIGHT, 0],
  [44, HEADER_HEIGHT, ROW_HEIGHT, 0],
  [45, HEADER_HEIGHT, ROW_HEIGHT, 1],
  [50, HEADER_HEIGHT, ROW_HEIGHT, 1],
  [65, HEADER_HEIGHT, ROW_HEIGHT, 2],
  [225, HEADER_HEIGHT, ROW_HEIGHT, 10],
  [0, HEADER_HEIGHT, ROW_HEIGHT, -1],
  [-10, HEADER_HEIGHT, ROW_HEIGHT, -1],
  [50, 30, 20, 1],
  [55, 25, 15, 2],
])('maps y=%i with header %i and row height %i to row %i', (y, headerHeight, rowHeight, expected) => {
  expect(ComputeRowIndex.computeRowIndex(y, headerHeight, rowHeight)).toBe(expected)
})
