#!/usr/bin/env node
import { text } from 'node:stream/consumers';
import { decode } from './decode';

const args = process.argv.slice(2);
if (args.length > 1 || (!args.length && process.stdin.isTTY)) {
  console.error(
    'Usage: pseudolocale-decode [string] (or pipe a string to stdin)',
  );
  process.exitCode = 1;
} else {
  const input = args[0] ?? (await text(process.stdin)).replace(/\r?\n$/, '');
  console.log(decode(input));
}
