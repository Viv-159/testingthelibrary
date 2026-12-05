import toNumber from '../src/toNumber.js'

test('converts positive value to number', () => {
  expect(toNumber(3.2)).toBe(3.2);
});

test('converts negative value to number', () => {
  expect(toNumber(-3.2)).toBe(-3.2);
});

test('converts null to number 0', () => {
  expect(toNumber(null)).toBe(0);
});

test('converts true to number 1', () => {
  expect(toNumber(true)).toBe(1);
});

test('converts str to number ', () => {
  expect(toNumber("14")).toBe(14);
});

test('converts str with other parameters to not a number ', () => {
  expect(toNumber("abc14")).toBeNaN();
});