import { describe, expect, it } from "vitest"
import { object } from "../../src/index.js"

describe("object isNotEmpty", () => {
  it("returns true for an object with properties", () => {
    expect(object.isNotEmpty({ name: "Ada" })).toBe(true)
  })

  it("returns false for an empty object or a non-object", () => {
    expect(object.isNotEmpty({})).toBe(false)
    expect(object.isNotEmpty(null)).toBe(false)
    expect(object.isNotEmpty([1])).toBe(false)
    expect(object.isNotEmpty("text")).toBe(false)
  })
})
