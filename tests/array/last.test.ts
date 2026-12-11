import { describe, expect, it } from "vitest"
import { last } from "../../src/array/index.js"

describe("last", () => {
  it("returns the last item", () => {
    expect(last(["first", "middle", "last"])).toBe("last")
  })

  it("returns undefined for an empty array", () => {
    expect(last([])).toBeUndefined()
  })
})
