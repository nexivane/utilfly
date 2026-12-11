import { describe, expect, it } from "vitest"
import { isNotEmpty } from "../../src/object/index.js"

describe("object isNotEmpty", () => {
  it("returns true for an object with properties", () => {
    expect(isNotEmpty({ name: "Ada" })).toBe(true)
  })

  it("returns false for an empty object or a non-object", () => {
    expect(isNotEmpty({})).toBe(false)
    expect(isNotEmpty(null)).toBe(false)
    expect(isNotEmpty([1])).toBe(false)
    expect(isNotEmpty("text")).toBe(false)
  })
})
