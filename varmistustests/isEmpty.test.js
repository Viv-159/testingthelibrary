import isEmpty from '../src/isEmpty.js'

test('Call isEmpty without parameter is empty', () => {
  expect(isEmpty()).toBe(true);
});

test('Call isEmpty with parameter "Example" is false', () => {
  expect(isEmpty("Example")).toBe(false);
});

test('Is empty object empty', () => {
  expect(isEmpty({})).toBe(true);
});

test('Call isEmpty with parameter [1,2,3] is false', () => {
  expect(isEmpty([1,2,3])).toBe(false);
});

test('Call isEmpty with parameter [] is false', () => {
  expect(isEmpty(([])).toBe(false));
});

test('Is null empty', () => {
  expect(isEmpty(null)).toBe(true);
});

//These tests came after the first assignment had already been returned, 
// but they were written by myself and added to testing.

test('Is true empty', () => {
  expect(isEmpty(true)).toBe(true);
});

test('Is empty str empty', () => {
  expect(isEmpty("")).toBe(true);
});

test('Is space empty', () => {
  expect(isEmpty(" ")).toBe(false);
});
