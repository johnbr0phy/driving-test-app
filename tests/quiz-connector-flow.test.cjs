// Run: node --test tests/quiz-connector-flow.test.cjs
// /create is the one page for making quizzes through a connected assistant
// (it absorbed /connect in #548). These checks keep the copy/paste prompt
// round trip from coming back and keep the two setup paths and owner editing.
const assert = require('node:assert/strict');
const {test} = require('node:test');
const {readFileSync} = require('node:fs');

const createFiles = ['app/create/page.tsx', 'app/create/CreateContent.tsx', 'i18n/quizCreate.ts'];
const create = createFiles.map(file => readFileSync(file, 'utf8')).join('\n');

test('/connect permanently redirects to /create', () => {
  const config = readFileSync('next.config.ts', 'utf8');
  assert.match(config, /\{ source: "\/connect", destination: "\/create", permanent: true \}/);
});

test('creation offers only the two assistant setup paths and keeps owner editing', () => {
  for (const provider of ['claude', 'chatgpt']) {
    assert.ok(create.includes(`href="#add-to-${provider}"`), `link to ${provider} setup`);
    assert.ok(create.includes(`id="add-to-${provider}"`), `${provider} setup section`);
  }
  assert.match(create, /<CreateYourQuizzes \/>/);
  assert.doesNotMatch(create, /QuizEditor|<textarea|Quizlet|Copy the prompt|Paste the reply|Build the quiz/);
  const edit = readFileSync('app/q/[code]/edit/page.tsx', 'utf8');
  assert.match(edit, /<QuizEditor/);
  assert.match(edit, /mode="edit"/);
  const footer = readFileSync('components/Footer.tsx', 'utf8');
  // Dec 2026: "Send a gift" took the footer slot of "Make a quiz" (John).
  assert.match(footer, /<Link href="\/gift\?from=footer"[^>]*>\s*\{t\("footer\.sendAGift"\)\}/);
  assert.doesNotMatch(footer, /footer\.makeAQuiz/);
});

test('product help and email no longer offer the assistant copy/paste round trip', () => {
  for (const file of [...createFiles, 'lib/email-templates.ts', 'lib/llmsTxt.ts', 'lib/quizWritingGuide.ts', 'lib/quizzes.ts']) {
    const text = readFileSync(file, 'utf8');
    assert.doesNotMatch(text, /quizAssistantPrompt|parseAssistantQuiz|paste the reply back|copied prompt|Copy our question-writing prompt/i, file);
  }
  assert.match(create, /const MCP_URL = "https:\/\/www\.tigertest\.io\/api\/mcp"/);
  assert.match(create, /help\.openai\.com\/en\/articles\/12584461/);
  assert.match(create, /support\.claude\.com\/en\/articles\/11175166/);
});

test('in-progress guidance and canonical setup survive the merge', () => {
  assert.match(create, /Keep learning your tests in progress/);
  assert.match(create, /Continue timed or adaptive test sittings on the website/);
  assert.match(create, /Unsynced browser work may need repeating/);
  assert.match(create, /components\/connect\/CopyUrl/);
  assert.match(create, /\/og\/connect/);
  assert.doesNotMatch(create, /Get quizzed on the DMV test/);
});

test('quiz setup, example, copy control and FAQ schema render in every interface language', () => {
  require('tsx/cjs');
  const React = global.React = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  const { parse } = require('next/dist/compiled/node-html-parser');
  const { LANGUAGES } = require('../i18n/index.ts');
  const { quizCreate } = require('../i18n/quizCreate.ts');
  const { usPremiumPriceText } = require('../lib/pricing.ts');

  let language;
  require.extensions['.css'] = () => {};
  function mock(name, exports) {
    const filename = require.resolve(name);
    require.cache[filename] = { filename, id: filename, loaded: true, exports };
  }
  mock('../contexts/LanguageContext', { useTranslation: () => ({ language }) });
  mock('../components/quiz/create/CreateYourQuizzes', { CreateYourQuizzes: () => null });
  const CreatePage = require('../app/create/page.tsx').default;
  for (const { code } of LANGUAGES) {
    language = code;
    const c = quizCreate[code];
    const page = parse(renderToStaticMarkup(React.createElement(CreatePage)));
    const schema = page.querySelector('script[type="application/ld+json"]');
    const graph = JSON.parse(schema.rawText)['@graph'];
    schema.remove();
    const faq = graph.find(item => item['@type'] === 'FAQPage').mainEntity;
    assert.equal(faq.length, 5, code);
    assert.deepEqual(faq.map(item => [item.name, item.acceptedAnswer.text]), c.faqs, code);
    assert.ok(c.faqs[1][1].includes(usPremiumPriceText(code)), code);
    assert.equal(c.claude.steps.length, 5, code);
    assert.equal(c.chatgpt.steps.length, 4, code);
    assert.equal(c.groups.flatMap(group => group.prompts).length, 6, code);
    assert.equal(new Set(c.demo.options).size, 4, code);
    const visible = page.textContent;
    for (const label of [c.hero.join(''), c.claude.title, c.chatgpt.title, c.clipboard.copy, c.demo.ask, c.demo.question, c.faqs[0][0]]) {
      assert.ok(visible.includes(label), code + ': ' + label);
    }
    if (code !== 'en') assert.doesNotMatch(visible, /Turn any chat into|Add it to Claude|Make a 20-question quiz/);
  }
});
