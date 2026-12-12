# utilfly

A Javascript / Typescript plugin that adds helper functions for arrays, objects, and other prototypes or global functions, making it easier to write clean code.

🔥 Live preview <a href='https://nexivane.github.io/utilfly-preview/'>here</a> 👈

🔥 Documentation <a href='https://nexivane.github.io/utilfly-preview/documentation/getting-started/installation'>here</a> 👈

## Installation

Install via npm:

```bash
npm install utilfly
```

## Configuration

```ts
import { register } from "utilfly"

register({ identifierName: "id" })
```

`identifierName` is needed when using methods such as `filterById`. It lets you write `filterById(items, id)` instead of `items.filter(item => item.id === id)`.

## Methods

### Array Methods

- `first(items)`
- `second(items)`
- `last(items)`
- `findById(items, id)`
- `findIndexById(items, id)`
- `filterById(items, id)`
- `clone(items)`
- `unique(items)`
- `compare(firstArray, secondArray)`
- `isNotEmpty(items)`

### Object Methods

- `clone(value)`
- `compare(firstObject, secondObject)`
- `isNotEmpty(value)`

### String Methods

- `isNotEmpty(value)`

### Types Methods

- `isBoolean(value)`
- `isString(value)`
- `isObject(value)`
- `isArray(value)`
- `isFunction(value)`
- `isNumber(value)`

### Usage

Read more in <a href='https://nexivane.github.io/utilfly-preview/documentation/getting-started/installation'>documentation</a>
