import { describe, expect, it } from "vitest"
import { array } from "../../src/index.js"

describe("second", () => {
  it("returns the second item", () => {
    expect(array.second(["first", "second", "third"])).toBe("second")
  })

  it("returns undefined when the array has fewer than two items", () => {
    expect(array.second([])).toBeUndefined()
    expect(array.second(["only"])).toBeUndefined()
  })
})
