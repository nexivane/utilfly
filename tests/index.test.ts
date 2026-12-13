import { afterEach, describe, expect, it } from "vitest"
import {
  array,
  object,
  register,
  string,
  types,
} from "../src/index.js"
import {
  clone as cloneArray,
  compare as compareArrays,
  filterById as filterArrayById,
  findById,
  findIndexById,
  first,
  isNotEmpty as isArrayNotEmpty,
  last,
  second,
  unique,
} from "../src/array/index.js"
import {
  clone as cloneObject,
  compare as compareObjects,
  isNotEmpty as isObjectNotEmpty,
} from "../src/object/index.js"
import { isNotEmpty as isStringNotEmpty } from "../src/string/index.js"
import {
  isArray,
  isBoolean,
  isFunction,
  isNumber,
  isObject,
  isString,
} from "../src/types.js"

describe("public import styles", () => {
  afterEach(() => {
    register({ identifierName: "" })
  })

  it("imports all array helpers through the array namespace or by name", () => {
    const items = [1, 2, 2]

    expect(array.first(items)).toBe(first(items))
    expect(array.second(items)).toBe(second(items))
    expect(array.last(items)).toBe(last(items))
    expect(array.findById(items, 2)).toBe(findById(items, 2))
    expect(array.findIndexById(items, 2)).toBe(findIndexById(items, 2))
    expect(array.filterById(items, 2)).toEqual(filterArrayById(items, 2))
    expect(array.clone(items)).toEqual(cloneArray(items))
    expect(array.compare(items, [1, 2, 2])).toBe(compareArrays(items, [1, 2, 2]))
    expect(array.unique(items)).toEqual(unique(items))
    expect(array.isNotEmpty(items)).toBe(isArrayNotEmpty(items))
  })

  it("imports configured array helpers through either style", () => {
    const items = [{ id: 1 }, { id: 2 }, { id: 2 }]
    register({ identifierName: "id" })

    expect(array.findById(items, 2)).toEqual(findById(items, 2))
    expect(array.findIndexById(items, 2)).toBe(findIndexById(items, 2))
    expect(array.filterById(items, 2)).toEqual(filterArrayById(items, 2))
  })

  it("imports all object helpers through the object namespace or by name", () => {
    const value = { user: { name: "Ada" } }

    expect(object.clone(value)).toEqual(cloneObject(value))
    expect(object.compare(value, { user: { name: "Ada" } })).toBe(
      compareObjects(value, { user: { name: "Ada" } }),
    )
    expect(object.isNotEmpty(value)).toBe(isObjectNotEmpty(value))
  })

  it("imports the string helper through the string namespace or by name", () => {
    expect(string.isNotEmpty("hello")).toBe(isStringNotEmpty("hello"))
  })

  it("imports all type helpers through the types namespace or by name", () => {
    expect(types.isBoolean(true)).toBe(isBoolean(true))
    expect(types.isString("hello")).toBe(isString("hello"))
    expect(types.isObject({})).toBe(isObject({}))
    expect(types.isArray([])).toBe(isArray([]))
    expect(types.isFunction(() => undefined)).toBe(isFunction(() => undefined))
    expect(types.isNumber(1)).toBe(isNumber(1))
  })
})
