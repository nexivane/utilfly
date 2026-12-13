# utilfly

A Javascript / Typescript plugin that adds helper functions for arrays, objects and other global functions making it easier to write clean code.

🔥 Live preview <a href='https://nexivane.github.io/utilfly-preview/'>here</a> 👈

🔥 Documentation <a href='https://nexivane.github.io/utilfly-preview/documentation/getting-started/installation'>here</a> 👈

## Installation

Install via npm:

```bash
npm install utilfly
```

## Configuration

```ts
import { register } from 'utilfly'

register({ identifierName: 'id' })
```

`identifierName` is needed when using methods such as `array.filterById`. It lets you write `array.filterById(items, id)` instead of `items.filter(item => item.id === id)`.

## Methods

### Array Methods

```ts
import { array } from 'utilfly'
```

- `array.first(items)`
- `array.second(items)`
- `array.last(items)`
- `array.findById(items, id)`
- `array.findIndexById(items, id)`
- `array.filterById(items, id)`
- `array.clone(items)`
- `array.unique(items)`
- `array.compare(firstArray, secondArray)`
- `array.isNotEmpty(items)`

### Object Methods

```ts
import { object } from 'utilfly'
```

- `object.clone(value)`
- `object.compare(firstObject, secondObject)`
- `object.isNotEmpty(value)`

### String Methods

```ts
import { string } from 'utilfly'
```

- `string.isNotEmpty(value)`

### Types Methods

```ts
import { types } from 'utilfly'
```

- `types.isBoolean(value)`
- `types.isString(value)`
- `types.isObject(value)`
- `types.isArray(value)`
- `types.isFunction(value)`
- `types.isNumber(value)`

Read more in <a href='https://nexivane.github.io/utilfly-preview/documentation/getting-started/installation'>documentation</a>.
