import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as registry from '../../lib/precedent/source-registry';

const source: registry.SourceRecord = {
  id: 'fixture-source', issuer: 'Synthetic test issuer', jurisdiction: 'fixture',
  sourceClass: 'primary', officialUrl: 'https://authority.invalid/',
  revision: 'r1', status: 'active', reviewState: 'reviewed',
  reviewedAt: '2026-12-01', reviewerId: 'fixture-reviewer',
  health: 'reachable', lastAttemptedCheck: '2026-12-02', lastSuccessfulCheck: '2026-12-02',
  permissions: { read: true, store: false, quote: false, export: false }, replacementHistory: [],
};
const reference: registry.EvidenceReference = {
  sourceId: source.id, sourceRevision: source.revision,
  documentUrl: 'https://authority.invalid/documents/fixture', documentRevision: 'doc-r1', pinpoint: 'paragraph 1',
};

describe('P07.01–P07.04 / T07-01: source health history (synthetic only)', () => {
  it('records a failed check without replacing the last successful check or mutating the source', () => {
    const updated = registry.recordSourceHealthCheck(source, '2026-12-03', 'failed');
    assert.equal(updated.health, 'failed');
    assert.equal(updated.lastAttemptedCheck, '2026-12-03');
    assert.equal(updated.lastSuccessfulCheck, '2026-12-02');
    assert.equal(source.health, 'reachable');
    assert.equal(source.lastAttemptedCheck, '2026-12-02');
    assert.equal(registry.assessPrimaryReference(updated, reference).status, 'blocked');
  });
  it('records a successful retry without changing review or revision metadata', () => {
    const failed = registry.recordSourceHealthCheck(source, '2026-12-03', 'failed');
    const updated = registry.recordSourceHealthCheck(failed, '2026-12-04', 'reachable');
    assert.deepEqual(updated, { ...source, lastAttemptedCheck: '2026-12-04', lastSuccessfulCheck: '2026-12-04' });
    assert.equal(registry.assessPrimaryReference(updated, reference).status, 'ready-for-review');
  });
  it('rejects an invalid or older check instead of overwriting evidence', () => {
    for (const date of ['2026-02-30', '2026-12-01']) {
      assert.throws(() => registry.recordSourceHealthCheck(source, date, 'failed'), RangeError);
    }
  });
});
