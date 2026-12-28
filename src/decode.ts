import { charactersMapping } from './charactersMapping';
import { defaultOptions } from './str';
import { getTokens } from './token';

const originals = new Map<string, string>(
  Object.entries(charactersMapping).map(([original, mapped]) => [
    mapped,
    original,
  ]),
);

function decodeChunk(text: string): string {
  return Array.from(text, (char) => originals.get(char) ?? char).join('');
}

/** Recover searchable text from a default pseudolocalized string or fragment. */
export function decode(text: string): string {
  const { prepend, append } = defaultOptions;
  if (text.startsWith(prepend) && text.endsWith(append)) {
    text = text.slice(prepend.length, -append.length);
  }

  // Interpolations were never mapped, so preserve their contents verbatim.
  let result = '';
  let index = 0;
  for (const token of getTokens(text, defaultOptions)) {
    result += decodeChunk(text.slice(index, token.index)) + token[0];
    index = token.index + token[0].length;
  }
  return result + decodeChunk(text.slice(index));
}
