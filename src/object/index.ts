import { isObject } from "../types.js"

export const isNotEmpty = (value: unknown): boolean =>
  isObject(value) && Object.keys(value).length > 0
