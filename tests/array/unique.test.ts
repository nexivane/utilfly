import { describe, expect, it } from "vitest"
import { array } from "../../src/index.js"

describe("unique", () => {
  it("removes duplicate primitive values", () => {
    expect(array.unique([1, 2, 1, 3, 2])).toEqual([1, 2, 3])
  })

  it("removes deeply equal objects", () => {
    expect(array.unique([{ id: 1 }, { id: 1 }, { id: 2 }])).toEqual([
      { id: 1 },
      { id: 2 },
    ])
  })
})
