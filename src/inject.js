// Analytics and script injection utilities

export function head(html, snippet) {
  return html.replace('</head>', snippet + '</head>');
}

export function body(html, snippet) {
  return html.replace('</body>', snippet + '</body>');
}

export function script(src) {
  return `<script src="${escapeHtml(src)}"></script>`;
}

export function scriptInline(code) {
  return `<script>${code}</script>`;
}

export function style(href) {
  return `<link rel="stylesheet" href="${escapeHtml(href)}">`;
}

export function styleInline(css) {
  return `<style>${css}</style>`;
}

export function comment(text) {
  return `<!-- ${text} -->`;
}

export function segment(key) {
  return scriptInline(`
!function(){var analytics=window.analytics=window.analytics||[];if(!analytics.initialize)if(analytics.invoked)window.console&&console.error&&console.error("Segment snippet included twice.");else{analytics.invoked=!0;analytics.methods=["trackSubmit","trackClick","trackLink","trackForm","pageview","identify","reset","group","track","ready","alias","debug","page","once","off","on","addSourceMiddleware","addIntegrationMiddleware","setAnonymousId","addDestinationMiddleware"];analytics.factory=function(e){return function(){var t=Array.prototype.slice.call(arguments);t.unshift(e);analytics.push(t);return analytics}};for(var e=0;e<analytics.methods.length;e++){var t=analytics.methods[e];analytics[t]=analytics.factory(t)}analytics.load=function(e,t){var n=document.createElement("script");n.type="text/javascript";n.async=!0;n.src="https://cdn.segment.com/analytics.js/v1/"+e+"/analytics.min.js";var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(n,a);analytics._loadOptions=t};analytics.SNIPPET_VERSION="4.13.1";analytics.load("${key}");analytics.page();}}();
  `);
}

export function googleAnalytics(trackingId) {
  return scriptInline(`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${trackingId}');
`) + '\n' + script(`https://www.googletagmanager.com/gtag/js?id=${trackingId}`);
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
