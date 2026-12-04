import clamp from '../src/clamp.js'


test('Clamp lower bound works', () => {
  expect(clamp(-10, -5, 5)).toBe(-5);
});

test('Clamp upper bound works with positive integers', () => {
  expect(clamp(15, 5, 10)).toBe(10);
});

test('Clamp upper bound works with negative integers', () => {
  expect(clamp(-15, -10, -5)).toBe(-10);
});