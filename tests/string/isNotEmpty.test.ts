import { describe, expect, it } from "vitest"
import { string } from "../../src/index.js"

describe("string isNotEmpty", () => {
  it("returns true for a nonempty string", () => {
    expect(string.isNotEmpty("hello")).toBe(true)
  })

  it("returns false for an empty string or a non-string", () => {
    expect(string.isNotEmpty("")).toBe(false)
    expect(string.isNotEmpty(123)).toBe(false)
    expect(string.isNotEmpty(null)).toBe(false)
  })
})
