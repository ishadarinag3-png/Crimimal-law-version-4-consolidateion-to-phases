import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

const base = 'http://127.0.0.1:3100';
const modulePath = process.env.PLAYWRIGHT_MODULE;
assert.ok(modulePath, 'Set PLAYWRIGHT_MODULE to the isolated runner installation');
const { chromium } = await import(pathToFileURL(modulePath).href);
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    serviceWorkers: 'block',
  });
  await context.route('**/*', route =>
    new URL(route.request().url()).origin === base ? route.continue() : route.abort());
  await context.routeWebSocket('**/*', socket => socket.close());
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const url = base + '/practice-lab?tab=drafting';
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  const lab = page.getByRole('region', { name: 'Drafting and Scrutiny Lab' });
  await lab.waitFor();
  const missing = lab.locator('#field-attachment-syn-att-a');
  assert.equal(await missing.isChecked(), false, 'Initial fictional attachment A must be missing');
  await lab.getByRole('button', { name: 'Submit to Filing Counter for Scrutiny', exact: true }).click();
  await lab.getByRole('heading', { name: 'Filing Counter Scrutiny Objection Raised', exact: true }).waitFor();
  const storageKey = 'clpa_p06_practice_branches_guest';
  const readStore = () => page.evaluate(key => JSON.parse(localStorage.getItem(key) || 'null'), storageKey);
  const before = await readStore();
  assert.ok(before, 'Submitted fictional branch must be persisted');
  const branch = before.branches[before.activeBranchId];
  assert.ok(branch.activeObjection, 'Objection must be persisted');
  assert.equal(branch.matterId, 'MATTER-PB-SYN-001');
  assert.equal(branch.submittedRevisions.length, 1);
  await page.getByRole('button', { name: 'ਪੰਜਾਬੀ', exact: true }).filter({ hasText: 'ਪੰਜਾਬੀ' }).first().click();
  await page.waitForFunction(() => document.documentElement.lang === 'pa' && localStorage.getItem('clpa_lang') === 'pa');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.lang === 'pa');
  await lab.getByRole('heading', { name: 'Filing Counter Scrutiny Objection Raised', exact: true }).waitFor();
  await lab.getByRole('button', { name: 'Resubmit Cured Application (rev-2)', exact: true }).waitFor();
  assert.deepEqual(await readStore(), before, 'Language switch and reload must preserve the same branch and objection');
  assert.equal(await missing.isChecked(), false);
  console.log('PASS A06.02 private browser mechanics: synthetic objection survives Punjabi switch and mobile-width reload.');
  await missing.check();
  await lab.getByRole('button', { name: 'Resubmit Cured Application (rev-2)', exact: true }).click();
  await lab.getByRole('heading', { name: 'Scrutiny Objection Resolved in rev-2 (Original Defect Preserved)', exact: true }).waitFor();
  const after = await readStore();
  assert.equal(after.activeBranchId, before.activeBranchId);
  const cured = after.branches[after.activeBranchId];
  assert.equal(cured.matterId, branch.matterId);
  assert.equal(cured.matterRevision, branch.matterRevision);
  assert.equal(cured.submittedRevisions.length, 2);
  assert.deepEqual(cured.submittedRevisions[0], branch.submittedRevisions[0]);
  assert.deepEqual(cured.activeObjection, { ...branch.activeObjection, resolvedInRevision: 2 });
  assert.equal(cured.submittedRevisions[1].scrutinyOutcome, 'accepted');
  assert.ok(cured.submittedRevisions[1].attachedIds.includes('syn-att-a'));
  assert.equal(cured.outcomeStatus, 'accepted-for-hearing');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await lab.getByRole('heading', { name: 'Scrutiny Objection Resolved in rev-2 (Original Defect Preserved)', exact: true }).waitFor();
  assert.deepEqual(await readStore(), after, 'Both revisions and resolved objection survive reload');
  console.log('PASS A06.02 private browser mechanics: corrected resubmission preserves original revision and objection.');
  await context.close();
} finally {
  await browser.close();
}
