export * as array from "./array/index.js"
export * as object from "./object/index.js"
export * as string from "./string/index.js"
export * as types from "./types.js"

export { register } from "./config.js"
export type { HelpersConfig } from "./config.js"
export {
  first,
  second,
  last,
  findById,
  findIndexById,
  filterById,
  clone as cloneArray,
  compare,
  unique,
} from "./array/index.js"
export { clone as cloneObject, compare as compareObjects } from "./object/index.js"
export * from "./types.js"
