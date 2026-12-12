import { describe, expect, it } from "vitest"
import { clone } from "../../src/array/index.js"

describe("array clone", () => {
  it("returns an equal array with a different reference", () => {
    const original = [1, 2, 3]
    const result = clone(original)

    expect(result).toEqual(original)
    expect(result).not.toBe(original)
  })

  it("deep clones nested values", () => {
    const original = [{ user: { name: "Ada" } }]
    const result = clone(original)

    expect(result).toEqual(original)
    expect(result[0]).not.toBe(original[0])
    expect(result[0]?.user).not.toBe(original[0]?.user)
  })
})
