#!/usr/bin/env node

import { parseArgs } from 'node:util'

const help = `  Usage: gendiff [options]

  Compares two configuration files and shows a difference.

  Options:
    -V, --version        output the version number
    -h, --help           display help for command`

try {
  const { values } = parseArgs({
    options: {
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'V' },
    },
  });
  
  if (values.help || command === 'help') {
    console.log(help);
  }
  else if (values.version) {
    console.log('1.0.0');
  }
  else {
    throw new Error(help);
  }
}
catch (error) {
  console.error(error.message);
  process.exitCode = 1;
};
