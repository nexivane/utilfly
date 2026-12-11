import { getConfig } from "../config.js"

export const isNotEmpty = (value: unknown): boolean =>
  Array.isArray(value) && value.length > 0

function getIdentifierName(): string {
  return getConfig().identifierName ?? ""
}

export function first<T>(array: readonly T[]): T | undefined {
  return array[0]
}

export function last<T>(array: readonly T[]): T | undefined {
  return array[array.length - 1]
}

export function findById<T>(array: readonly T[], id: unknown): T | undefined {
  const identifierName = getIdentifierName()
  if (!identifierName) return array.find((item) => item === id)
  return array.find((item => (item as Record<string, unknown> | null)?.[identifierName] === id))
}

export function findIndexById<T>(array: readonly T[], id: unknown): number {
  const identifierName = getIdentifierName()
  if (!identifierName) return array.findIndex((item) => item === id)
  return array.findIndex((item => (item as Record<string, unknown> | null)?.[identifierName] === id))
}

export function filterById<T>(array: readonly T[], id: unknown): T[] {
  const identifierName = getIdentifierName()
  if (!identifierName) return array.filter((item) => item === id)
  return array.filter((item => (item as Record<string, unknown> | null)?.[identifierName] === id))
}

export function compare(first: readonly unknown[], second: readonly unknown[]): boolean {
  function deepEqual(a: unknown, b: unknown): boolean {
    if (Object.is(a, b)) return true

    if (
      typeof a !== "object" ||
      typeof b !== "object" ||
      a === null ||
      b === null
    ) {
      return false
    }

    const isArrayA = Array.isArray(a)
    const isArrayB = Array.isArray(b)
    if (isArrayA !== isArrayB) return false
    if (isArrayA && isArrayB && (a as unknown[]).length !== (b as unknown[]).length) {
      return false
    }

    const keysA = Object.keys(a)
    const keysB = Object.keys(b)
    const recordA = a as Record<string, unknown>
    const recordB = b as Record<string, unknown>

    return (
      keysA.length === keysB.length &&
      keysA.every(
        (key) => Object.hasOwn(recordB, key) && deepEqual(recordA[key], recordB[key]),
      )
    )
  }

  return Array.isArray(first) && Array.isArray(second) && deepEqual(first, second)
}
  
