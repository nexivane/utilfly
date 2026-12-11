import { afterEach, describe, expect, it } from "vitest"
import { findById } from "../../src/array/index.js"
import { register } from "../../src/config.js"

describe("findById", () => {
  afterEach(() => {
    register({ identifierName: "" })
  })

  it("finds an item by direct comparison", () => {
    expect(findById([10, 20, 30], 20)).toBe(20)
  })

  it("returns undefined when the item is not found", () => {
    expect(findById([10, 20, 30], 40)).toBeUndefined()
  })

  it("finds an object by the configured identifier property", () => {
    const user = { id: 2 }
    register({ identifierName: "id" })

    expect(findById([{ id: 1 }, user], 2)).toBe(user)
  })
})
