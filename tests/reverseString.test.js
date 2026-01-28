import reverseString from "../src/reverseString.js";

test("Reverse a string", () => {
    expect(reverseString("Hello")).toBe("olleH");
});