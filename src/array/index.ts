import { getConfig } from "../config.js"
import { deepCompare } from "../utils/deepCompare.js"

export const isNotEmpty = (value: unknown): boolean =>
  Array.isArray(value) && value.length > 0

function getIdentifierName(): string {
  return getConfig().identifierName ?? ""
}

export function first<T>(array: readonly T[]): T | undefined {
  return array[0]
}

export function second<T>(array: readonly T[]): T | undefined {
  return array[1]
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

export function clone<T>(array: readonly T[]): T[] {
  return JSON.parse(JSON.stringify(array));
}

export function compare(
  first: readonly unknown[],
  second: readonly unknown[],
): boolean {
  return deepCompare(first, second)
}

export function unique<T>(arr: readonly T[]): T[] {
  return arr.filter(
    (item, index) =>
      arr.findIndex((other) => compare(item, other)) === index,
  )
}