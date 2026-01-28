import capitalize from "../src/capitalize.js";

test("Capitalize first letter of word", () => {
    expect(capitalize("HELLO")).toBe("Hello");
});