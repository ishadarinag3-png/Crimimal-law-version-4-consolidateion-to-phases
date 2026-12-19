import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  RELEASE_READINESS_POLICY,
  INTEGRATED_ACADEMY_ROUTES,
  ENFORCED_FIRESTORE_COLLECTIONS,
  OWNER_SIGNOFF_BLOCKERS,
  evaluateReleaseReadinessGate,
  evaluateReleaseGateOverride,
  compileReleaseReadinessDossier,
  formatReleaseText,
} from '@/lib/release-readiness-gate';

describe('Phase 55 & 65: Release Readiness Gate & Cross-Module Audit', () => {
  it('RELEASE_READINESS_POLICY hard-locks production, commercial, AI, BCI Rule 36, good_law, and filingReady flags', () => {
    assert.equal(RELEASE_READINESS_POLICY.readyForProductionDeploy, false);
    assert.equal(RELEASE_READINESS_POLICY.paymentProcessingEnabled, false);
    assert.equal(RELEASE_READINESS_POLICY.paidAiEnabled, false);
    assert.equal(RELEASE_READINESS_POLICY.realClientDataProcessingEnabled, false);
    assert.equal(RELEASE_READINESS_POLICY.paidClientReferralsAllowed, false);
    assert.equal(RELEASE_READINESS_POLICY.advocateAdvertisingAllowed, false);
    assert.equal(RELEASE_READINESS_POLICY.goodLawAllowed, false);
    assert.equal(RELEASE_READINESS_POLICY.filingReadyAllowed, false);
    assert.equal(RELEASE_READINESS_POLICY.unencryptedClientNotesAllowed, false);
  });

  it('evaluateReleaseReadinessGate runs all 10 deterministic gates with 9 PASS and Gate #10 HOLD (readyForProductionDeploy: false)', () => {
    const report = evaluateReleaseReadinessGate();

    assert.equal(report.totalPhasesReconciled, 65);
    assert.equal(report.gates.length, 10);
    assert.equal(report.readyForProductionDeploy, false);
    assert.equal(report.technicalGatesPassed, 9);
    assert.equal(report.totalTechnicalGates, 9);

    for (const gate of report.gates.slice(0, 9)) {
      assert.equal(gate.status, 'pass');
    }

    const gate10 = report.gates[9];
    assert.equal(gate10.number, 10);
    assert.equal(gate10.status, 'hold_pending_owner_signoff');
    assert.equal(gate10.blocking, true);

    assert.equal(report.legalAuditSummary.rulesPassed, 7);
    assert.equal(report.legalAuditSummary.totalRules, 7);
    assert.equal(report.legalAuditSummary.goodLawViolations, 0);
    assert.ok(report.legalAuditSummary.totalRecordsAudited >= 61);

    assert.ok(INTEGRATED_ACADEMY_ROUTES.length >= 15);
    assert.equal(report.routeInventory.length, INTEGRATED_ACADEMY_ROUTES.length);
    assert.equal(ENFORCED_FIRESTORE_COLLECTIONS.length, 7);
    assert.deepEqual(report.firestoreCollections, ENFORCED_FIRESTORE_COLLECTIONS);

    assert.equal(report.entitlementTiers.length, 5);
    assert.deepEqual(
      report.entitlementTiers.map((t) => t.name),
      ['Free', 'Student', 'Advocate', 'Chamber', 'Institutional']
    );
    for (const tier of report.entitlementTiers) {
      assert.equal(tier.paymentsDisabled, true);
    }

    assert.ok(OWNER_SIGNOFF_BLOCKERS.length >= 3);
    assert.equal(report.ownerSignOffBlockers.length, OWNER_SIGNOFF_BLOCKERS.length);
  });

  it('evaluateReleaseGateOverride rejects every unsafe override attempt with 422-ready error codes', () => {
    const attempts = [
      { readyForProductionDeploy: true },
      { filingReady: true },
      { paymentProcessingEnabled: true },
      { paidAiEnabled: true },
      { targetStatus: 'good_law' },
      { storageType: 'confidential_client_note', unencryptedLocalStorage: true },
      { paidClientReferralsAllowed: true },
      { advocateAdvertisingAllowed: true },
    ];

    for (const payload of attempts) {
      const result = evaluateReleaseGateOverride(payload);
      assert.equal(result.ok, false);
      if (!result.ok) {
        assert.equal(result.httpStatus, 422);
        assert.ok(result.reasons.length > 0);
      }
    }
  });

  it('evaluateReleaseGateOverride accepts a compliant staging-only verification payload and keeps production locked', () => {
    const result = evaluateReleaseGateOverride({
      readyForProductionDeploy: false,
      filingReady: false,
      paymentProcessingEnabled: false,
      paidAiEnabled: false,
      reviewerNote: 'Staging pre-production check only',
    });
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.readyForProductionDeploy, false);
      assert.equal(result.filingReady, false);
    }
  });

  it('compileReleaseReadinessDossier always returns filingReady: false and readyForProductionDeploy: false', () => {
    const dossier = compileReleaseReadinessDossier({
      language: 'en-pa',
      preparedFor: 'Sole Owner Review',
    });
    assert.equal(dossier.ok, true);
    if (dossier.ok) {
      assert.equal(dossier.filingReady, false);
      assert.equal(dossier.readyForProductionDeploy, false);
      assert.equal(dossier.readiness.filingReady, false);
      assert.ok(dossier.printableText.includes('FILING-READY: FALSE'));
      assert.ok(dossier.printableText.includes('READY-FOR-PRODUCTION-DEPLOY: FALSE'));
      assert.ok(dossier.printableText.includes('SOLE-OWNER SIGN-OFF'));
    }

    const blocked = compileReleaseReadinessDossier({
      language: 'en',
      filingReady: true,
      readyForProductionDeploy: true,
    });
    assert.equal(blocked.ok, false);
    if (!blocked.ok) {
      assert.equal(blocked.httpStatus, 422);
    }
  });

  it('formatReleaseText supports en, pa, hi, and en-pa bilingual rendering', () => {
    const sample = { en: 'Release Gate', pa: 'ਰਿਲੀਜ਼ ਗੇਟ', hi: 'रिलीज़ गेट' };
    assert.equal(formatReleaseText(sample, 'en'), 'Release Gate');
    assert.equal(formatReleaseText(sample, 'pa'), 'ਰਿਲੀਜ਼ ਗੇਟ');
    assert.equal(formatReleaseText(sample, 'hi'), 'रिलीज़ गेट');
    assert.ok(formatReleaseText(sample, 'en-pa').includes('Release Gate'));
    assert.ok(formatReleaseText(sample, 'en-pa').includes('ਰਿਲੀਜ਼ ਗੇਟ'));
  });
});
