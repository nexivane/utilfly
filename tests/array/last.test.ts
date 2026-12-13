import { describe, expect, it } from "vitest"
import { array } from "../../src/index.js"

describe("last", () => {
  it("returns the last item", () => {
    expect(array.last(["first", "middle", "last"])).toBe("last")
  })

  it("returns undefined for an empty array", () => {
    expect(array.last([])).toBeUndefined()
  })
})
