import { describe, expect, it } from 'vitest';
import pseudolocale from '../index';
import { decode } from '../decode';

describe('decode', () => {
  it('reverses the default mapping, including both cases of J', () => {
    const original = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz';
    expect(decode(pseudolocale(original))).toBe(original);
  });

  it('preserves whitespace, non-Latin text and placeholder contents', () => {
    const original = '  Hello, %ÀLĒX%!\n世界 🌍  ';
    expect(decode(pseudolocale(original))).toBe(original);
  });

  it('also accepts fragments copied without the outer markers', () => {
    expect(decode('Ĥēĺĺō Ŵōŕĺď')).toBe('Hello World');
    expect(decode('[!!Ĥēĺĺō')).toBe('[!!Hello');
  });

  it('removes only the outer pair', () => {
    expect(decode('[!![!!Ĥĩ!!]!!]')).toBe('[!!Hi!!]');
    expect(decode('[!!!!]')).toBe('');
  });
});
