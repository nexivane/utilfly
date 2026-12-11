import { afterEach, describe, expect, it } from "vitest"
import { findIndexById } from "../../src/array/index.js"
import { register } from "../../src/config.js"

describe("findIndexById", () => {
  afterEach(() => {
    register({ identifierName: "" })
  })

  it("returns the index of an item found by direct comparison", () => {
    expect(findIndexById([10, 20, 30], 20)).toBe(1)
  })

  it("returns -1 when the item is not found", () => {
    expect(findIndexById([10, 20, 30], 40)).toBe(-1)
  })

  it("returns the index of an object with the configured identifier", () => {
    register({ identifierName: "id" })

    expect(findIndexById([{ id: 1 }, { id: 2 }], 2)).toBe(1)
  })
})
