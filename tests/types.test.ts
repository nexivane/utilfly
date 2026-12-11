import { describe, expect, it } from "vitest"
import { isArray, isBoolean, isFunction, isNumber, isObject, isString } from "../src/types.js"

describe("type helpers", () => {
  it("checks booleans", () => {
    expect(isBoolean(true)).toBe(true)
    expect(isBoolean("true")).toBe(false)
  })

  it("checks strings", () => {
    expect(isString("hello")).toBe(true)
    expect(isString(1)).toBe(false)
  })

  it("checks objects but excludes null and arrays", () => {
    expect(isObject({})).toBe(true)
    expect(isObject(null)).toBe(false)
    expect(isObject([])).toBe(false)
  })

  it("checks arrays", () => {
    expect(isArray([])).toBe(true)
    expect(isArray({})).toBe(false)
  })

  it("checks functions", () => {
    expect(isFunction(() => undefined)).toBe(true)
    expect(isFunction({})).toBe(false)
  })

  it("checks numbers", () => {
    expect(isNumber(42)).toBe(true)
    expect(isNumber("42")).toBe(false)
  })
})
