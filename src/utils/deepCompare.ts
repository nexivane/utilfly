import { isArray } from "../types"

export function deepCompare(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true

  if (typeof a !== "object" || typeof b !== "object" || !a || !b) {
    return false
  }

  if (isArray(a) !== isArray(b)) return false

  const keysA = Object.keys(a)
  const keysB = Object.keys(b)

  if (keysA.length !== keysB.length) return false

  const recordA = a as Record<string, unknown>
  const recordB = b as Record<string, unknown>

  return keysA.every(
    (key) =>
      Object.hasOwn(recordB, key) &&
      deepCompare(recordA[key], recordB[key]),
  )
}