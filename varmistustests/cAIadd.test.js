import add from '../src/add.js'

describe('add', () => {
  test('adds two positive integers', () => {
    expect(add(6, 4)).toBe(10)
  })

  test('adds zero and positive number', () => {
    expect(add(0, 5)).toBe(5)
  })

  test('adds two zeros', () => {
    expect(add(0, 0)).toBe(0)
  })

  test('adds positive and negative number', () => {
    expect(add(10, -3)).toBe(7)
  })

  test('adds two negative numbers', () => {
    expect(add(-5, -8)).toBe(-13)
  })

  test('adds decimal numbers', () => {
    expect(add(1.5, 2.5)).toBe(4)
  })

  test('adds large numbers', () => {
    expect(add(1000000, 2000000)).toBe(3000000)
  })

  test('returns second operand when first is undefined', () => {
    expect(add(undefined, 5)).toBe(5)
  })

  test('returns first operand when second is undefined', () => {
    expect(add(5, undefined)).toBe(5)
  })

  test('returns default value when both operands are undefined', () => {
    expect(add(undefined, undefined)).toBe(0)
  })

  #test('coerces numeric strings if createMathOperation supports conversion', () => {
    #expect(add('6', '4')).toBe(10)
  #})

  test('handles null values', () => {
    expect(add(null, 5)).toBe(5)
  })
})
test('operand order matters', () => {
  expect(add(2, 8)).toBe(10)
})

test('adds negative and positive values correctly', () => {
  expect(add(-2, 8)).toBe(6)
})

test('default value is zero', () => {
  expect(add(undefined, undefined)).toBe(0)
})

test('does not subtract', () => {
  expect(add(10, 3)).not.toBe(7)
})
