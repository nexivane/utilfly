import { isObject } from "../types.js"
import { deepCompare } from "../utils/deepCompare.js";

export const isNotEmpty = (value: unknown): boolean =>
  isObject(value) && Object.keys(value).length > 0

export function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

export function compare(
  first: readonly unknown[],
  second: readonly unknown[],
): boolean {
  return deepCompare(first, second)
}