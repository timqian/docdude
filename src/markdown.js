// Markdown to HTML conversion

import { marked } from 'marked';

// Configure marked with standard extensions
marked.setOptions({
  breaks: false,
  gfm: true
});

export function toHtml(markdown) {
  return marked(markdown);
}
