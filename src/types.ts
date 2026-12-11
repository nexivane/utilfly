export const isBoolean = (value: unknown): value is boolean => typeof value === "boolean"
export const isString = (value: unknown): value is string => typeof value === "string"
export const isObject = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value)
export const isArray = (value: unknown): value is unknown[] => Array.isArray(value)
export const isFunction = (value: unknown): value is (...args: never[]) => unknown => typeof value === "function"
export const isNumber = (value: unknown): value is number => typeof value === "number"
