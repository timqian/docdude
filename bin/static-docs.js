#!/usr/bin/env node

import { Command } from 'commander';
import { compile } from '../src/compile.js';

const program = new Command();

program
  .name('static-docs')
  .description('Generate static documentation sites')
  .option('-i, --in <dir>', 'Source directory for markdown files', '.')
  .option('-o, --out <dir>', 'Output directory for the static site', 'build')
  .option('--title <title>', 'Site title', 'Documentation')
  .option('--subtitle <subtitle>', 'Site subtitle or slogan', '')
  .option('--theme <theme>', 'Theme name', 'apex')
  .option('--segment <key>', 'Segment write key', '')
  .option('--google <id>', 'Google Analytics tracking id', '')
  .parse(process.argv);

const options = program.opts();

const config = {
  src: options.in,
  dst: options.out,
  title: options.title,
  subtitle: options.subtitle,
  theme: options.theme,
  segment: options.segment,
  google: options.google
};

console.log('');

const start = Date.now();

try {
  await compile(config);
  const elapsed = Date.now() - start;
  console.log(`Compiled in ${elapsed}ms\n`);
} catch (error) {
  console.error('error:', error.message);
  process.exit(1);
}
