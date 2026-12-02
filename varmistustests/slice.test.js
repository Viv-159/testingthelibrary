import slice from '../src/slice.js'

test('returns a portion of the array', () => {
  expect(slice([1, 2, 3, 4], 1, 3)).toEqual([2, 3])
})

test('returns empty array when input array is empty', () => {
  const result = slice([], 0, 2)

  expect(result).toEqual([])
})
