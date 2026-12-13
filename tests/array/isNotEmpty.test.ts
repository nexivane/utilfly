import { describe, expect, it } from "vitest"
import { array } from "../../src/index.js"

describe("array isNotEmpty", () => {
  it("returns true for a nonempty array", () => {
    expect(array.isNotEmpty([1])).toBe(true)
  })

  it("returns false for an empty array or a non-array", () => {
    expect(array.isNotEmpty([])).toBe(false)
    expect(array.isNotEmpty("value")).toBe(false)
  })
})
