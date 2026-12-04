const DEFAULT_OPTIONS = {
  separator: '-',
  lowercase: true,
  strict: false,
};

/**
 * Configuration for slugify.
 */
export class SlugifyOptions {
  /**
   * @param {object} [opts]
   * @param {string} [opts.separator='-'] - Character(s) to join words with.
   * @param {boolean} [opts.lowercase=true] - Whether to lowercase the result.
   * @param {boolean} [opts.strict=false] - If true, remove non-ASCII characters instead of transliterating them.
   */
  constructor(opts = {}) {
    const merged = { ...DEFAULT_OPTIONS, ...opts };
    this.separator = merged.separator;
    this.lowercase = merged.lowercase;
    this.strict = merged.strict;
  }
}

/**
 * Convert a string into a URL-friendly slug.
 *
 * The algorithm is intentionally simple and deterministic:
 * - Unicode normalization to NFKD splits accented characters into base + combining marks.
 * - Combining marks are removed, which handles most Latin diacritics.
 * - Non-alphanumeric characters become separators, then runs of separators are collapsed.
 * - Leading and trailing separators are trimmed.
 *
 * @param {string} input - The text to slugify.
 * @param {SlugifyOptions|object} [options] - Options object or SlugifyOptions instance.
 * @returns {string} The slug.
 */
export function slugify(input, options = {}) {
  const opts = options instanceof SlugifyOptions ? options : new SlugifyOptions(options);
  let str = String(input);

  // NFKD normalization separates base letters from combining marks.
  // Removing marks after normalization handles common diacritics (é -> e).
  str = str.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');

  if (opts.strict) {
    // In strict mode, drop anything that is not ASCII alphanumeric or whitespace.
    str = str.replace(/[^a-zA-Z0-9\s]/g, ' ');
  } else {
    // Replace any run of characters that are not letters or digits with a single space.
    str = str.replace(/[^a-zA-Z0-9]+/g, ' ');
  }

  // Trim and split on whitespace, then join with the separator.
  str = str.trim().split(/\s+/).filter(Boolean).join(opts.separator);

  if (opts.lowercase) {
    str = str.toLowerCase();
  }

  return str;
}
