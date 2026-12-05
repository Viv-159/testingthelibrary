import toInteger from '../src/toInteger.js'

test('converts positive decimal to integer', () => {
  expect(toInteger(3.2)).toBe(3);
});

test('converts negative decimal to integer', () => {
  expect(toInteger(-3.5)).toBe(-3);
});

test('converts negative decimal to integer', () => {
  expect(toInteger(-3.6)).toBe(-3);
});

test('tests unchanged number', () => {
  expect(toInteger(3)).toBe(3);
});

test('tests unchanged zero', () => {
  expect(toInteger(0)).toBe(0);
});

test('converts infility to max finite number', () => {
  expect(toInteger(Infinity)).toBe(Number.MAX_VALUE);
});

test('converts min value to zero', () => {
  expect(toInteger(Number.MIN_VALUE)).toBe(0);
});
