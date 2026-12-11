import { isString } from "../types.js"

export const isNotEmpty = (value: unknown): boolean =>
  isString(value) && value.length > 0
