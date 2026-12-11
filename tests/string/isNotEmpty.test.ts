import { describe, expect, it } from "vitest"
import { isNotEmpty } from "../../src/string/index.js"

describe("string isNotEmpty", () => {
  it("returns true for a nonempty string", () => {
    expect(isNotEmpty("hello")).toBe(true)
  })

  it("returns false for an empty string or a non-string", () => {
    expect(isNotEmpty("")).toBe(false)
    expect(isNotEmpty(123)).toBe(false)
    expect(isNotEmpty(null)).toBe(false)
  })
})
