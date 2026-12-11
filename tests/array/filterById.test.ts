import { afterEach, describe, expect, it } from "vitest"
import { filterById } from "../../src/array/index.js"
import { register } from "../../src/config.js"

describe("filterById", () => {
  afterEach(() => {
    register({ identifierName: "" })
  })

  it("filters items by direct comparison", () => {
    expect(filterById([10, 20, 20, 30], 20)).toEqual([20, 20])
  })

  it("returns an empty array when no item matches", () => {
    expect(filterById([10, 20, 30], 40)).toEqual([])
  })

  it("filters objects by the configured identifier property", () => {
    register({ identifierName: "id" })

    expect(filterById([{ id: 1 }, { id: 2 }, { id: 2 }], 2)).toEqual([
      { id: 2 },
      { id: 2 },
    ])
  })
})
