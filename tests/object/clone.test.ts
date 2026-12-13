import { describe, expect, it } from "vitest"
import { object } from "../../src/index.js"

describe("object clone", () => {
  it("returns an equal object with a different reference", () => {
    const original = { name: "Ada" }
    const result = object.clone(original)

    expect(result).toEqual(original)
    expect(result).not.toBe(original)
  })

  it("deep clones nested values", () => {
    const original = { user: { name: "Ada" } }
    const result = object.clone(original)

    expect(result).toEqual(original)
    expect(result.user).not.toBe(original.user)
  })
})
