// Core documentation compilation logic

import fs from 'fs-extra';
import path from 'path';
import matter from 'gray-matter';
import Handlebars from 'handlebars';

import { toHtml } from './markdown.js';
import { notes, headingAnchors, snakeCase } from './html.js';
import { syntaxHighlight } from './highlight.js';
import * as inject from './inject.js';

export async function compile(config) {
  const { src, dst, title, subtitle, theme = 'apex', segment = '', google = '' } = config;

  console.log(`Compiling ${src} to ${dst}`);

  // Create output directory
  await fs.ensureDir(dst);

  // Initialize theme assets
  await initTheme(dst, theme);

  // Read all markdown files
  const files = await fs.readdir(src);
  const mdFiles = files.filter(f => f.endsWith('.md'));

  // Compile each markdown file
  const pages = [];
  for (const file of mdFiles) {
    const filePath = path.join(src, file);
    const page = await compilePage(filePath);
    if (page) {
      pages.push(page);
    }
  }

  // Render template with all pages
  const templatePath = path.join(dst, 'theme', theme, 'index.html');
  const templateContent = await fs.readFile(templatePath, 'utf-8');
  const template = Handlebars.compile(templateContent);

  const rendered = template({
    title,
    subtitle,
    pages
  });

  // Inject analytics scripts if provided
  let html = rendered;
  if (segment) {
    html = inject.head(html, inject.segment(segment));
  }
  if (google) {
    html = inject.head(html, inject.googleAnalytics(google));
  }

  // Apply post-processing transformations
  html = headingAnchors(html);
  html = syntaxHighlight(html);

  // Write output
  const outPath = path.join(dst, 'index.html');
  await fs.writeFile(outPath, html);

  console.log(`Compiled ${pages.length} pages to ${outPath}`);
}

async function compilePage(filePath) {
  console.log(`Compiling "${filePath}"`);

  const content = await fs.readFile(filePath, 'utf-8');
  const { data, content: markdown } = matter(content);

  const page = {
    title: data.title || '',
    slug: data.slug || '',
    skip: data.skip || false,
    content: ''
  };

  if (page.skip) {
    console.log(`Skipping "${filePath}"`);
    return null;
  }

  // Convert markdown to HTML
  let html = toHtml(markdown);

  // Apply HTML transformations
  html = notes(html);

  // Derive slug from title if not provided
  if (!page.slug) {
    page.slug = snakeCase(page.title);
  }

  page.content = html;

  return page;
}

async function initTheme(dst, themeName) {
  const themeDir = path.join(dst, 'theme', themeName);

  // Always copy/update theme from src/theme
  const scriptDir = path.dirname(new URL(import.meta.url).pathname);
  const srcThemeDir = path.join(scriptDir, 'theme', themeName);

  await fs.ensureDir(path.dirname(themeDir));
  // Remove old theme if it exists, then copy fresh copy
  await fs.remove(themeDir);
  await fs.copy(srcThemeDir, themeDir);
}
