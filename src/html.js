// HTML post-processing: Notes and HeadingAnchors

import { load as cheerioLoad } from 'cheerio';
import { snakeCase } from 'snake-case';

export { snakeCase };

const anchorSvg = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-link"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`;

export function notes(html) {
  const lines = html.split('\n');
  const result = lines.map(line => {
    if (line.startsWith('<p>Note:')) {
      let content = line.slice(8); // Remove '<p>Note:'
      content = content.slice(0, -4); // Remove '</p>'
      content = content.trim();
      return `<div class="Message"><p>${content}</p></div>`;
    }
    return line;
  });
  return result.join('\n');
}

export function headingAnchors(html) {
  const $ = cheerioLoad(html);

  const scope = [''];
  let prev = 1;

  $('h1, h2, h3, h4, h5, h6').each((i, elem) => {
    const $elem = $(elem);
    const tag = elem.name; // 'h1', 'h2', etc.
    const level = parseInt(tag[1]);
    const text = $elem.text();

    // Adjust scope based on heading level changes
    const change = level - prev;
    if (change <= 0) {
      scope.splice(scope.length + (change - 1));
    }

    scope.push(snakeCase(text));
    prev = level;

    const id = scope.join('.');
    const anchor = `<a class="Anchor" aria-hidden="true" id="${id}" href="#${id}">${anchorSvg}</a>`;

    $elem.addClass('Heading');
    $elem.prepend(anchor);
  });

  return $.html();
}
