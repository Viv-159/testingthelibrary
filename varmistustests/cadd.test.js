import add from '../src/add.js';
 
test('7 + 3', () => {
expect(add(7, 3)).toBe(10);
});
 
test('0 + 6', () => {
expect(add(0, 6)).toBe(6);
});
 
test('negative positive -2 + 5', () => {
expect(add(-2, 5)).toBe(3);
});
 
test('decimals 2.5 + 3.5', () => {
expect(add(2.5, 3.5)).toBe(6);
});
 
test('same nro 5 + 5', () => {
expect(add(5, 5)).toBe(10);
});
 
test('double negative -4 + -4', () => {
expect(add(-4, -4)).toBe(-8);
});
