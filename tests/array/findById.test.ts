import { afterEach, describe, expect, it } from "vitest"
import { array, register } from "../../src/index.js"

describe("findById", () => {
  afterEach(() => {
    register({ identifierName: "" })
  })

  it("finds an item by direct comparison", () => {
    expect(array.findById([10, 20, 30], 20)).toBe(20)
  })

  it("returns undefined when the item is not found", () => {
    expect(array.findById([10, 20, 30], 40)).toBeUndefined()
  })

  it("finds an object by the configured identifier property", () => {
    const user = { id: 2 }
    register({ identifierName: "id" })

    expect(array.findById([{ id: 1 }, user], 2)).toBe(user)
  })
})
