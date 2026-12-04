import isEmpty from '../src/isEmpty.js'

// TC9 - AI-generated unit tests
// Generated with ChatGPT (GPT-6)

describe('TC9 - AI-assisted tests for isEmpty()', () => {

  test('Non-empty object returns false', () => {
    expect(isEmpty({ name: 'John' })).toBe(false);
  });

  test('Object with undefined property is not empty', () => {
    expect(isEmpty({ value: undefined })).toBe(false);
  });

  test('Number zero is considered empty', () => {
    expect(isEmpty(0)).toBe(true);
  });

  test('Boolean false is considered empty', () => {
    expect(isEmpty(false)).toBe(true);
  });

  test('Empty Map returns true', () => {
    expect(isEmpty(new Map())).toBe(true);
  });

  test('Non-empty Map returns false', () => {
    const map = new Map([['a', 1]]);
    expect(isEmpty(map)).toBe(false);
  });

  test('Empty Set returns true', () => {
    expect(isEmpty(new Set())).toBe(true);
  });

  test('Non-empty Set returns false', () => {
    expect(isEmpty(new Set([1, 2]))).toBe(false);
  });

  test('Empty typed array returns true', () => {
    expect(isEmpty(new Uint8Array(0))).toBe(true);
  });

  test('Non-empty typed array returns false', () => {
    expect(isEmpty(new Uint8Array([0]))).toBe(false);
  });

  test('Object with inherited properties is empty', () => {
    const obj = Object.create({ inherited: 1 });
    expect(isEmpty(obj)).toBe(true);
  });

  test('Object with non-enumerable property is empty', () => {
    const obj = {};
    Object.defineProperty(obj, 'hidden', {
      value: 1,
      enumerable: false
    });
    expect(isEmpty(obj)).toBe(true);
  });

  test('Empty arguments object returns true', () => {
    const args = (function () {
      return arguments;
    })();
    expect(isEmpty(args)).toBe(true);
  });

  test('Non-empty arguments object returns false', () => {
    const args = (function () {
      return arguments;
    })(1);
    expect(isEmpty(args)).toBe(false);
  });

});
