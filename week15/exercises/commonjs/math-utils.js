// Exercise 2: a CommonJS module that exports three functions.
function add(a, b) { return a + b; }
function multiply(a, b) { return a * b; }
function subtract(a, b) { return a - b; }

module.exports = { add, multiply, subtract };
