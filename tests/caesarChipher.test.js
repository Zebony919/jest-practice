import caesarChipher from "../src/caesarChipher.js";

test("Shift a string by an amount", () => {
    expect(caesarChipher("abc", 1)).toBe("bcd");
})