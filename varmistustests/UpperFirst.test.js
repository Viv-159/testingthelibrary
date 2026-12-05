import upperFirst from '../src/upperFirst.js'

test('converts first to upper', () => {
  expect(upperFirst("product")).toBe("Product");
});

test('converts first to upper in str with only one letter ', () => {
  expect(upperFirst("p")).toBe("P");
});

test('converts first to upper if all letters are upper ', () => {
  expect(upperFirst("PRODUCT")).toBe("PRODUCT");
});

test('converts first to upper if all of others letters are upper ', () => {
  expect(upperFirst("pRODUCT")).toBe("PRODUCT");
});

test('Tests empty str ', () => {
  expect(upperFirst("")).toBe("");
});

test('Tests numeric str ', () => {
  expect(upperFirst("123")).toBe("123");
});

test('Tests numeric str ', () => {
  expect(upperFirst("123product")).toBe("123product");
});

test('Tests numeric str with letters ', () => {
  expect(upperFirst("p123roduct")).toBe("P123roduct");
});