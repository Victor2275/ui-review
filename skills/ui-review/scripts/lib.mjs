// The parts of the capture that don't need a browser: reading screens.json, planning the shots, naming them,
// turning declarative steps into Playwright calls, and summarising the facts. capture.mjs drives the browser.

export const OWNERS = ['newcomer', 'side-door', 'power-user', 'scale-user'];
export const DEFAULT_WIDTHS = [375, 1280];
export const PAGE_CAP = 3200;

/** "/open my/i" becomes a RegExp; any other string stays a string. */
export function pattern(value) {
  if (typeof value !== 'string') return value;
  const m = /^\/(.+)\/([dgimsuy]*)$/.exec(value);
  return m ? new RegExp(m[1], m[2]) : value;
}

/** A phone gets a phone's height, a tablet a tablet's, anything wider a laptop's. */
export function heightFor(width) {
  if (width <= 480) return 812;
  if (width <= 1024) return 1024;
  return 800;
}

export function shotName(screen, theme, width) {
  return `${screen.owner}__${screen.name}__${theme}__w${width}`;
}

/** Every problem with a screens.json, as sentences. An empty list means it's usable. */
export function validate(config) {
  const errors = [];
  if (!config || typeof config !== 'object') return ['screens.json is not an object.'];
  if (!config.baseURL) errors.push('baseURL is missing.');
  if (!Array.isArray(config.screens) || config.screens.length === 0) errors.push('screens is missing or empty.');
  const devices = config.devices ?? {};
  for (const [name, device] of Object.entries(devices)) {
    if (device.setup && !Array.isArray(device.setup)) errors.push(`devices.${name}.setup must be a list of steps.`);
  }
  const seen = new Set();
  for (const [i, s] of (config.screens ?? []).entries()) {
    const at = s?.name ? `screen "${s.name}"` : `screens[${i}]`;
    if (!s?.name) errors.push(`${at} has no name.`);
    else if (!/^[a-z0-9-]+$/.test(s.name)) errors.push(`${at}: names use lowercase letters, digits and hyphens.`);
    else if (seen.has(s.name)) errors.push(`${at} appears twice.`);
    else seen.add(s.name);
    if (!s?.path || !String(s.path).startsWith('/')) errors.push(`${at} needs a path starting with "/".`);
    if (!OWNERS.includes(s?.owner)) errors.push(`${at} has owner "${s?.owner}"; use one of ${OWNERS.join(', ')}.`);
    const device = s?.device ?? 'newcomer';
    if (device !== 'newcomer' && !(device in devices)) errors.push(`${at} uses device "${device}", which devices doesn't define.`);
    if (s?.steps && !Array.isArray(s.steps)) errors.push(`${at}: steps must be a list.`);
  }
  return errors;
}

/** One job per screen × theme × width, honouring each screen's `themes` and `only`. */
export function plan(config, only) {
  const widths = config.widths ?? DEFAULT_WIDTHS;
  const wanted = only ? new Set(only) : null;
  const jobs = [];
  for (const screen of config.screens) {
    if (wanted && !wanted.has(screen.name)) continue;
    for (const theme of screen.themes ?? ['light']) {
      for (const width of widths) {
        if (screen.only && screen.only !== width) continue;
        jobs.push({ screen, theme, width, device: screen.device ?? 'newcomer' });
      }
    }
  }
  return jobs;
}

/** A locator from its JSON description. */
export function locate(page, loc) {
  if (!loc || typeof loc !== 'object') throw new Error(`A step needs a locator object, got ${JSON.stringify(loc)}.`);
  const exact = loc.exact === true ? { exact: true } : {};
  let found;
  if (loc.role) {
    const options = { ...exact };
    if (loc.name !== undefined) options.name = pattern(loc.name);
    found = page.getByRole(loc.role, options);
  } else if ('text' in loc) found = page.getByText(pattern(loc.text), exact);
  else if ('label' in loc) found = page.getByLabel(pattern(loc.label), exact);
  else if ('placeholder' in loc) found = page.getByPlaceholder(pattern(loc.placeholder), exact);
  else if ('testId' in loc) found = page.getByTestId(loc.testId);
  else if ('css' in loc) found = page.locator(loc.css);
  else throw new Error(`Unknown locator ${JSON.stringify(loc)}: use role, text, label, placeholder, testId or css.`);
  return found.first();
}

/** Runs one declarative step. */
export async function runStep(page, step, baseURL) {
  const timeout = step.timeout ?? 15_000;
  if ('goto' in step) return page.goto(new URL(step.goto, baseURL).href, { waitUntil: 'domcontentloaded' });
  if ('click' in step) return locate(page, step.click).click({ timeout });
  if ('fill' in step) return locate(page, step.fill).fill(String(step.value ?? ''), { timeout });
  if ('select' in step) return locate(page, step.select).selectOption(step.value, { timeout });
  if ('check' in step) return locate(page, step.check).check({ timeout });
  if ('hover' in step) return locate(page, step.hover).hover({ timeout });
  if ('press' in step) return page.keyboard.press(step.press);
  if ('waitFor' in step) return locate(page, step.waitFor).waitFor({ timeout });
  if ('waitForURL' in step) return page.waitForURL(pattern(step.waitForURL), { timeout });
  if ('wait' in step) return page.waitForTimeout(Number(step.wait));
  throw new Error(`Unknown step ${JSON.stringify(step)}.`);
}

export async function runSteps(page, steps, baseURL) {
  for (const [i, step] of (steps ?? []).entries()) {
    try {
      await runStep(page, step, baseURL);
    } catch (error) {
      throw new Error(`step ${i + 1} ${JSON.stringify(step)} failed: ${error.message.split('\n')[0]}`);
    }
  }
}

export function emptyFacts() {
  return { failedRequests: [], consoleErrors: [], brokenImages: [], overflowX: false, error: null };
}

/** One line per shot that has something to report, then a count. */
export function summarise(results) {
  const lines = [];
  let clean = 0;
  for (const { name, facts } of results) {
    const parts = [];
    if (facts.error) parts.push(`CAPTURE FAILED: ${facts.error}`);
    if (facts.failedRequests.length) parts.push(`${facts.failedRequests.length} failed request(s): ${facts.failedRequests.slice(0, 3).join('; ')}`);
    if (facts.consoleErrors.length) parts.push(`${facts.consoleErrors.length} console error(s): ${facts.consoleErrors[0].slice(0, 120)}`);
    if (facts.brokenImages.length) parts.push(`${facts.brokenImages.length} broken image(s)`);
    if (facts.overflowX) parts.push('sideways overflow');
    if (parts.length) lines.push(`${name}\n  ${parts.join('\n  ')}`);
    else clean += 1;
  }
  lines.push(`${results.length} shots, ${clean} clean, ${results.length - clean} with something to read.`);
  return lines.join('\n');
}
