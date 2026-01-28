import { calculator } from "../src/calculator.js";

test("Calculator object, addition method", () => {
    expect(calculator.add(2, 2)).toBe(4);
})

test("Calculator object, subtraction method", () => {
    expect(calculator.sub(2, 2)).toBe(0);
})

test("Calculator object, division method", () => {
    expect(calculator.div(2, 2)).toBe(1);
})

test("Calculator object, mulitplication method", () => {
    expect(calculator.mul(2, 2)).toBe(4);
})