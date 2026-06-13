// Syntax highlighting for code blocks

import hljs from 'highlight.js';
import { load as cheerioLoad } from 'cheerio';

export function syntaxHighlight(html) {
  const $ = cheerioLoad(html);

  $('pre > code').each((i, elem) => {
    const $code = $(elem);
    const code = $code.text();

    // Try to detect language from class attribute
    let language = null;
    const classStr = $code.attr('class') || '';
    const match = classStr.match(/language-(\w+)/);
    if (match) {
      language = match[1];
    }

    let highlighted;
    try {
      if (language) {
        // Try to highlight with the specified language
        highlighted = hljs.highlight(code, { language, ignoreIllegals: true }).value;
      } else {
        // Auto-detect the language
        highlighted = hljs.highlightAuto(code).value;
      }
    } catch (e) {
      // If highlighting fails, use the raw code
      highlighted = code;
    }

    // Replace the pre > code with highlighted version
    const $pre = $(elem.parent);
    $pre.html(`<code class="hljs">${highlighted}</code>`);
    $pre.addClass('hljs');
  });

  return $.html();
}
