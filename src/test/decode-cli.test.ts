import { afterEach, expect, it, vi } from 'vitest';
import { Readable } from 'node:stream';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.resetModules();
});

it('decodes the argument without reading stdin', async () => {
  vi.stubGlobal('process', { argv: ['node', 'decode', '[!!Ĥĩ!!]'] });
  const log = vi.spyOn(console, 'log').mockImplementation(() => {});
  await import('../decode-cli');
  expect(log).toHaveBeenCalledWith('Hi');
});

it('accepts piped input with a final line break', async () => {
  vi.stubGlobal('process', {
    argv: ['node', 'decode'],
    stdin: Readable.from(['[!!Ĥ', 'ĩ!!]\r\n']),
  });
  const log = vi.spyOn(console, 'log').mockImplementation(() => {});
  await import('../decode-cli');
  expect(log).toHaveBeenCalledWith('Hi');
});

it('shows usage instead of blocking on an interactive terminal', async () => {
  const terminal = {
    argv: ['node', 'decode'],
    stdin: { isTTY: true },
    exitCode: 0,
  };
  vi.stubGlobal('process', terminal);
  const error = vi.spyOn(console, 'error').mockImplementation(() => {});
  await import('../decode-cli');
  expect(terminal.exitCode).toBe(1);
  expect(error).toHaveBeenCalledWith(expect.stringContaining('Usage:'));
});
