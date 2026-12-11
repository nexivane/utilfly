import { describe, expect, it } from "vitest"
import { compare } from "../../src/array/index.js"

describe("compare", () => {
  it("returns true for arrays with equal primitive values", () => {
    expect(compare([1, "two", true], [1, "two", true])).toBe(true)
  })

  it("returns false for arrays with different order", () => {
    const arr1 = [
      {
        id: 1,
        title: 'Test'
      },
      {
        id: 2,
        title: 'Test'
      }
    ]

    const arr2 = [
      {
        id: 2,
        title: 'Test'
      },
      {
        id: 1,
        title: 'Test'
      },
    ]

    expect(compare(arr1, arr2)).toBe(false)
  })


  it("returns false for arrays with different deep values", () => {
    const arr1 = [
      {
        id: 1,
        name: 'Jan Kowalski',
        orders: [
          {
            id: 1,
            product: 'T-shirt'
          }
        ]
      }
    ]

    const arr2 = [
      {
        id: 1,
        name: 'Jan Kowalski',
        orders: [
          {
            id: 1,
            product: 'Shoes'
          }
        ]
      }
    ]

    expect(compare(arr1, arr2)).toBe(false)
  })


  it("returns true for arrays with the same deep values", () => {
    const arr1 = [
      {
        id: 1,
        name: 'Jan Kowalski',
        orders: [
          {
            id: 1,
            product: 'T-shirt'
          }
        ]
      }
    ]

    const arr2 = [
      {
        id: 1,
        name: 'Jan Kowalski',
        orders: [
          {
            id: 1,
            product: 'T-shirt'
          }
        ]
      }
    ]

    expect(compare(arr1, arr2)).toBe(true)
  })
})
