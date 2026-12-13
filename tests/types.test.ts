import { describe, expect, it } from "vitest"
import { types } from "../src/index.js"

describe("type helpers", () => {
  it("checks booleans", () => {
    expect(types.isBoolean(true)).toBe(true)
    expect(types.isBoolean("true")).toBe(false)
  })

  it("checks strings", () => {
    expect(types.isString("hello")).toBe(true)
    expect(types.isString(1)).toBe(false)
  })

  it("checks objects but excludes null and arrays", () => {
    expect(types.isObject({})).toBe(true)
    expect(types.isObject(null)).toBe(false)
    expect(types.isObject([])).toBe(false)
  })

  it("checks arrays", () => {
    expect(types.isArray([])).toBe(true)
    expect(types.isArray({})).toBe(false)
  })

  it("checks functions", () => {
    expect(types.isFunction(() => undefined)).toBe(true)
    expect(types.isFunction({})).toBe(false)
  })

  it("checks numbers", () => {
    expect(types.isNumber(42)).toBe(true)
    expect(types.isNumber("42")).toBe(false)
  })
})
