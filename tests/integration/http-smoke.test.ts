import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:3000';

describe('E01.10 & E02.10 — Live Application Routing, Branding, Navigation & Phase 02 Smoke Tests', () => {
  it(
    'serves homepage with complete Phase 02 branding, Roman sections, scales control, notices, and private robots meta',
    { timeout: 15000 },
    async () => {
      const res = await fetch(`${BASE_URL}/`);
      assert.equal(res.status, 200);
      const html = await res.text();

      // Core Brand Identity (P02.06–P02.08)
      assert.ok(html.includes('Criminal Law Practice Academy'), 'Missing academy name');
      assert.ok(
        html.includes('Learn the Law. Understand the Courts. Practise Independently.'),
        'Missing official tagline'
      );
      assert.ok(html.includes('Developed by Shergill'), 'Missing brand credit');
      assert.ok(html.includes('width=device-width'), 'Missing mobile-first viewport meta tag');
      assert.ok(html.includes('noindex'), 'Private preview must carry noindex directive (E02.07)');

      // Artwork & Animated Scales Accessibility (P02.09–P02.12)
      assert.ok(html.includes('ਤੱਕੜੀ'), 'Missing Punjabi Gurmukhi Scales terminology (ਤੱਕੜੀ)');
      assert.ok(html.includes('Scales of Justice'), 'Missing Scales of Justice label');
      assert.ok(html.includes('Pause Scales'), 'Missing accessible scales pause/resume button');
      assert.ok(html.includes('Imagined Historical Illustration'), 'Missing Julius Caesar disclosure');

      // Mandatory 13-Section Homepage & Navigation Elements (P02.16, P02.18, P02.19)
      assert.ok(html.includes('Skip to main content'), 'Missing accessibility skip link');
      assert.ok(html.includes('Sidebar Primary Navigation'), 'Missing desktop sidebar navigation');
      assert.ok(html.includes('Mobile Bottom Navigation'), 'Missing mobile bottom navigation');
      assert.ok(html.includes('Where Does This File Go Next?'), 'Missing Practical Question Launcher');
      assert.ok(html.includes('Continue Learning'), 'Missing Continue Learning section');
      assert.ok(html.includes('Frequently Used Practice Directories'), 'Missing Practice Directories');
      assert.ok(html.includes('Criminal Evidence Academy'), 'Missing Evidence Spotlight');
      assert.ok(html.includes('Landmark Judgments'), 'Missing Landmark Judgments section');
      assert.ok(html.includes('Daily Judgments'), 'Missing Daily Judgments section');
      assert.ok(html.includes('Legal Terminology of the Day'), 'Missing Terminology of the Day');
      assert.ok(html.includes('Learning Dashboard Preview'), 'Missing Dashboard Preview');
      assert.ok(html.includes('Professional Practice Tools'), 'Missing Practice Tools');
      assert.ok(
        html.includes('Educational Purpose'),
        'Missing educational purpose & non-affiliation notice (P02.18)'
      );
    }
  );

  it(
    'serves /daily-judgments with verified official court portal URLs and honest status indicators (P02.21)',
    { timeout: 15000 },
    async () => {
      const res = await fetch(`${BASE_URL}/daily-judgments`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes('https://www.sci.gov.in/'), 'Missing Supreme Court official URL');
      assert.ok(html.includes('https://highcourtchd.gov.in/'), 'Missing P&H High Court official URL');
      assert.ok(html.includes('https://ecourts.gov.in/'), 'Missing eCourts official URL');
      assert.ok(html.includes('Official source available'), 'Missing honest source status indicator');
      assert.ok(html.includes('Integration pending'), 'Missing honest integration pending indicator');
    }
  );

  it(
    'serves direct-linked pending directory /explore/superdari-academy with Up-to-Parent navigation (A02.01, A02.02)',
    { timeout: 15000 },
    async () => {
      const res = await fetch(`${BASE_URL}/explore/superdari-academy`);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes('Superdari Academy'), 'Missing topic title');
      assert.ok(html.includes('Up to Frequently Used Practice Directories'), 'Missing parent directory link');
      assert.ok(html.includes('Educational content pending'), 'Missing honest pending status');
    }
  );

  it(
    'serves direct-linked lesson with Breadcrumbs, Up-to-Parent, and Next Chapter controls (P02.20)',
    { timeout: 15000 },
    async () => {
      const res = await fetch(
        `${BASE_URL}/courses/module-0-orientation-punjab-criminal-courts/navigating-court-offices-sangrur-sunam`
      );
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(html.includes('Breadcrumb'), 'Missing hierarchical breadcrumb nav');
      assert.ok(html.includes('Up to Curriculum Directory'), 'Missing Up-to-Parent navigation');
      assert.ok(html.includes('Return to Roadmap'), 'Missing Return to Roadmap link');
    }
  );

  const routes = [
    '/judgments',
    '/notebook',
    '/admin',
    '/design-system',
    '/settings',
    '/legal/notices',
    '/explore/bharatiya-sakshya-adhiniyam',
    '/explore/virtual-courtroom',
  ];

  for (const route of routes) {
    it(
      `serves ${route} with HTTP 200`,
      { timeout: 15000 },
      async () => {
        const res = await fetch(`${BASE_URL}${route}`);
        assert.equal(res.status, 200, `Expected HTTP 200 on ${route}, got ${res.status}`);
      }
    );
  }
});
