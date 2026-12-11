import { describe, expect, it } from "vitest"
import { isNotEmpty } from "../../src/array/index.js"

describe("array isNotEmpty", () => {
  it("returns true for a nonempty array", () => {
    expect(isNotEmpty([1])).toBe(true)
  })

  it("returns false for an empty array or a non-array", () => {
    expect(isNotEmpty([])).toBe(false)
    expect(isNotEmpty("value")).toBe(false)
  })
})
