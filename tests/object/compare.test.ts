import { describe, expect, it } from "vitest"
import { object } from "../../src/index.js"

describe("object compare", () => {
  it("returns true for objects with the same nested values", () => {
    expect(object.compare({ id: 1, user: { name: "Ada" } }, { user: { name: "Ada" }, id: 1 })).toBe(true)
  })

  it("returns false for objects with different values", () => {
    expect(object.compare({ id: 1 }, { id: 2 })).toBe(false)
  })

  it("returns false for objects with different keys", () => {
    expect(object.compare({ id: 1 }, { name: "Ada" })).toBe(false)
  })
})
