import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heightFor, locate, pattern, plan, runSteps, shotName, summarise, emptyFacts, validate } from './lib.mjs';

const base = {
  baseURL: 'http://localhost:3000',
  devices: { regular: { setup: [{ goto: '/login' }] } },
  screens: [
    { name: 'landing', path: '/', owner: 'newcomer', themes: ['light', 'dark'] },
    { name: 'dashboard', path: '/home', owner: 'power-user', device: 'regular' },
    { name: 'phone-menu', path: '/home', owner: 'scale-user', device: 'regular', only: 375 },
  ],
};

test('pattern turns slash-wrapped strings into regular expressions and leaves the rest', () => {
  assert.deepEqual(pattern('/open my/i'), /open my/i);
  assert.equal(pattern('Open'), 'Open');
  assert.equal(pattern('a/b'), 'a/b');
});

test('heightFor gives a phone, tablet or laptop height', () => {
  assert.equal(heightFor(375), 812);
  assert.equal(heightFor(768), 1024);
  assert.equal(heightFor(1280), 800);
});

test('shotName stamps owner, screen, theme and width', () => {
  assert.equal(shotName(base.screens[0], 'dark', 375), 'newcomer__landing__dark__w375');
});

test('validate accepts a good screens.json', () => {
  assert.deepEqual(validate(base), []);
});

test('validate names every problem', () => {
  const errors = validate({
    devices: {},
    screens: [
      { name: 'Bad Name', path: '/', owner: 'newcomer' },
      { name: 'a', path: 'nope', owner: 'boss' },
      { name: 'a', path: '/', owner: 'keeper', device: 'ghost' },
    ],
  });
  assert.ok(errors.some((e) => e.includes('baseURL')));
  assert.ok(errors.some((e) => e.includes('lowercase')));
  assert.ok(errors.some((e) => e.includes('path starting')));
  assert.ok(errors.some((e) => e.includes('owner "boss"')));
  assert.ok(errors.some((e) => e.includes('appears twice')));
  assert.ok(errors.some((e) => e.includes('device "ghost"')));
});

test('plan multiplies themes by widths and honours only', () => {
  const jobs = plan(base);
  const names = jobs.map((j) => shotName(j.screen, j.theme, j.width));
  assert.deepEqual(names, [
    'newcomer__landing__light__w375',
    'newcomer__landing__light__w1280',
    'newcomer__landing__dark__w375',
    'newcomer__landing__dark__w1280',
    'power-user__dashboard__light__w375',
    'power-user__dashboard__light__w1280',
    'scale-user__phone-menu__light__w375',
  ]);
  assert.equal(jobs[4].device, 'regular');
  assert.equal(jobs[0].device, 'newcomer');
  assert.equal(plan(base, ['dashboard']).length, 2);
});

/** A stand-in page that records what was asked of it. */
function fakePage() {
  const calls = [];
  const locator = (kind, args) => ({
    first: () => ({
      click: async () => calls.push(['click', kind, ...args]),
      fill: async (v) => calls.push(['fill', kind, ...args, v]),
      waitFor: async () => calls.push(['waitFor', kind, ...args]),
    }),
  });
  return {
    calls,
    getByRole: (...a) => locator('role', a),
    getByText: (...a) => locator('text', a),
    getByLabel: (...a) => locator('label', a),
    getByPlaceholder: (...a) => locator('placeholder', a),
    getByTestId: (...a) => locator('testId', a),
    locator: (...a) => locator('css', a),
    goto: async (url) => calls.push(['goto', url]),
    keyboard: { press: async (k) => calls.push(['press', k]) },
    waitForURL: async (u) => calls.push(['waitForURL', u]),
    waitForTimeout: async (ms) => calls.push(['wait', ms]),
  };
}

test('runSteps turns declarative steps into Playwright calls', async () => {
  const page = fakePage();
  await runSteps(
    page,
    [
      { goto: '/login' },
      { fill: { label: 'Email' }, value: 'a@example.com' },
      { click: { role: 'button', name: '/sign in/i' } },
      { waitForURL: '**/home' },
      { press: 'Escape' },
      { wait: 200 },
    ],
    'http://localhost:3000',
  );
  assert.deepEqual(page.calls, [
    ['goto', 'http://localhost:3000/login'],
    ['fill', 'label', 'Email', {}, 'a@example.com'],
    ['click', 'role', 'button', { name: /sign in/i }],
    ['waitForURL', '**/home'],
    ['press', 'Escape'],
    ['wait', 200],
  ]);
});

test('runSteps says which step failed', async () => {
  await assert.rejects(runSteps(fakePage(), [{ goto: '/' }, { dance: true }], 'http://x'), /step 2 .*Unknown step/);
});

test('locate refuses a locator it does not know', () => {
  assert.throws(() => locate(fakePage(), { xpath: '//a' }), /Unknown locator/);
});

test('summarise lists only shots with something to read', () => {
  const dirty = emptyFacts();
  dirty.overflowX = true;
  dirty.failedRequests.push('500 GET http://x/api');
  const text = summarise([
    { name: 'a', facts: emptyFacts() },
    { name: 'b', facts: dirty },
  ]);
  assert.ok(!text.includes('\na\n') && !text.startsWith('a\n'));
  assert.match(text, /^b\n {2}1 failed request/);
  assert.match(text, /sideways overflow/);
  assert.match(text, /2 shots, 1 clean, 1 with something to read\./);
});
