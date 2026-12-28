#!/usr/bin/env node

import { parseArgs } from 'node:util';
import genDiff from '../src/genDiff.js';

const help = `  Usage: gendiff [options]

  Compares two configuration files and shows a difference.

  Options:
    -V, --version        output the version number
    -f, --format <type>  output format
    -h, --help           display help for command`;

try {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'V' },
      format: { type: 'string', short: 'f'},
    },
  });
  
  const [file1, file2] = positionals;
  
  if (values.help) {
    console.log(help);
  }
  else if (values.version) {
    console.log('v1.0.0');
  }
  else if (positionals.length === 2) {
    const diff = genDiff(file1, file2);
    console.log(diff);
  }
  else {
    throw new Error(help);
  }
}
catch (error) {
  console.error(error.message);
  process.exitCode = 1;
};
