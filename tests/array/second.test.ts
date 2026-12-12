import { describe, expect, it } from "vitest"
import { second } from "../../src/array/index.js"

describe("second", () => {
  it("returns the second item", () => {
    expect(second(["first", "second", "third"])).toBe("second")
  })

  it("returns undefined when the array has fewer than two items", () => {
    expect(second([])).toBeUndefined()
    expect(second(["only"])).toBeUndefined()
  })
})
