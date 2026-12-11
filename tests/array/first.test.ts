import { describe, expect, it } from "vitest"
import { first } from "../../src/array/index.js"

describe("first", () => {
  it("returns the first item", () => {
    expect(first(["first", "middle", "last"])).toBe("first")
  })

  it("returns undefined for an empty array", () => {
    expect(first([])).toBeUndefined()
  })
})
