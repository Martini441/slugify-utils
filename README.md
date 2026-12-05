# slugify-utils

Convert any title into a clean URL slug.

```js
import { slugify, SlugifyOptions } from 'slugify-utils';

slugify('Hello, World!'); // 'hello-world'
slugify('Café au lait'); // 'cafe-au-lait'
slugify('Hello World', { separator: '_' }); // 'hello_world'
slugify('Hello World', new SlugifyOptions({ lowercase: false })); // 'Hello-World'
```

## Why this exists

Most slug libraries either pull in large Unicode tables or leave punctuation attached to words. This library uses NFKD normalization and a small set of regular expressions to produce predictable, filesystem-safe slugs with zero dependencies. The trade-off is that non-Latin scripts (e.g. Chinese, Arabic) are removed rather than transliterated; if you need those, you should use a library with a full transliteration table.

## Edge cases

- Accented Latin characters are decomposed and stripped, so `é` becomes `e`.
- In strict mode, any character outside ASCII letters and digits is removed, which means non-Latin scripts become empty strings.
- Consecutive separators are collapsed into one, and leading/trailing separators are trimmed.

## API

### `slugify(input, options?)`

Returns a slug string. `options` can be a plain object or a `SlugifyOptions` instance.

### `new SlugifyOptions(options?)`

Creates an options object with defaults:

- `separator` (string, default `'-'`)
- `lowercase` (boolean, default `true`)
- `strict` (boolean, default `false`)
