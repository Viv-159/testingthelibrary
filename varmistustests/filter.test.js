import filter from '../src/filter.js'

test('returns even numbers', () => {
  const numbers = [1, 2, 3, 4, 5, 6]

  const result = filter(numbers, (n) => n % 2 === 0)

  expect(result).toEqual([2, 4, 6])
})

test('returns active users', () => {
  const users = [
    { name: 'Alice', active: true },
    { name: 'Bob', active: false }
  ]

  const result = filter(users, (user) => user.active)

  expect(result).toEqual([
    { name: 'Alice', active: true }
  ])
})
