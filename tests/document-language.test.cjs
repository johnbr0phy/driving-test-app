// Inspect the HTML a crawler gets, before React effects or inline scripts.
require('tsx/cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
global.React = React;

let pathname;
let params;
function stub(id, exports) {
  const filename = require.resolve(id);
  require.cache[filename] = { id: filename, filename, loaded: true, exports };
}
stub('next/navigation', {
  usePathname: () => pathname,
  useParams: () => params,
  useRouter: () => ({}),
});
stub('../store/useStore.ts', {
  useStore: select => select({ language: 'en', languageChosen: false }),
});
const { LanguageProvider } = require('../contexts/LanguageContext.tsx');

function documentLanguage(path, routeParams = {}) {
  pathname = path;
  params = routeParams;
  const html = renderToStaticMarkup(React.createElement(LanguageProvider, { documentRoot: true },
    React.createElement('head'), React.createElement('body')));
  return html.match(/^<html lang="([^"]+)">/)?.[1];
}

test('root layout renders Hungarian before hydration on home, landings and native exams', () => {
  const layout = fs.readFileSync(require.resolve('../app/layout.tsx'), 'utf8');
  assert.match(layout, /<LanguageProvider documentRoot>/);
  for (const path of [
    '/hu', '/hu/kresz-teszt', '/hu/horgaszvizsga-teszt', '/horgaszvizsga/dashboard',
    '/horgaszvizsga/test/1', '/horgaszvizsga/test/1/results', '/elsosegely-vizsga/practice/2',
  ]) assert.equal(documentLanguage(path), 'hu', path);
});

test('document language follows the rendered content for translated homes and other locales', () => {
  assert.equal(documentLanguage('/hu', { region: 'HU', lang: 'fr' }), 'fr');
  assert.equal(documentLanguage('/de', { region: 'DE', lang: 'hu' }), 'hu');
  assert.equal(documentLanguage('/br'), 'pt-BR');
  assert.equal(documentLanguage('/zh/gezhou-dmv-bishi-lianxi'), 'zh-Hans');
  assert.equal(documentLanguage('/uk'), 'en-GB');
  assert.equal(documentLanguage('/hungary-kresz-test'), 'en-US');
});
