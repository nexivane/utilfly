import { describe, expect, it } from "vitest"
import { array } from "../../src/index.js"

describe("first", () => {
  it("returns the first item", () => {
    expect(array.first(["first", "middle", "last"])).toBe("first")
  })

  it("returns undefined for an empty array", () => {
    expect(array.first([])).toBeUndefined()
  })
})
