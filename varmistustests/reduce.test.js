import reduce from '../src/reduce.js'

test('sums all numbers in an array', () => {
  const result = reduce([1, 2, 3], (sum, n) => sum + n, 0)

  expect(result).toBe(6)
})
