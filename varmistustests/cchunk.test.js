import chunk from '../src/chunk.js'

test('splits into chunks to size 2', () => {
  const result = chunk(['a', 'b', 'c', 'd'], 2)

  expect(result).toEqual([
    ['a', 'b'],
    ['c', 'd']
  ])
})
test('places remaining elements in last chunk', () => {
  const result = chunk(['a', 'b', 'c', 'd'], 3)

  expect(result).toEqual([
    ['a', 'b', 'c'],
    ['d']
  ])
})
