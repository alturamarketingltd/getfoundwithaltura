/**
 * Get Found Service Agreement: plan prices and version for the signing page (/agreement/).
 * The agreement wording itself is in src/components/AgreementText.astro.
 *
 * IMPORTANT: when you change the wording or prices, change VERSION too. Every signed copy
 * records the version and a fingerprint of the exact text, so you can always tell which
 * wording a client agreed to (the old wording stays in git history).
 */
export const AGREEMENT_VERSION = '2026-12-07';

export type PlanId = 'monthly' | '6-month' | '12-month';
export type Currency = 'CAD' | 'USD';
export type SetupType = 'existing' | 'new' | 'unsure';

export const agreementPlans: Record<PlanId, { name: string; monthly: Record<Currency, number>; upfront?: Record<Currency, number>; setupWaived: boolean }> = {
  monthly: { name: 'Month-to-month', monthly: { CAD: 420, USD: 300 }, setupWaived: false },
  '6-month': { name: '6-month plan', monthly: { CAD: 365, USD: 260 }, upfront: { CAD: 2190, USD: 1560 }, setupWaived: false },
  '12-month': { name: '12-month plan', monthly: { CAD: 295, USD: 210 }, upfront: { CAD: 3540, USD: 2520 }, setupWaived: true },
};

export const setupFees: Record<'existing' | 'new', Record<Currency, number>> = {
  existing: { CAD: 500, USD: 350 },
  new: { CAD: 750, USD: 525 },
};

export const signer = {
  company: 'Altura Marketing LTD',
  name: 'Nathaniel Larivee',
  title: 'Co-Director',
};

/** Consent wording shown next to each checkbox. Stored word for word with each signature. */
export const consents = {
  agree: 'I have read this agreement and agree to it on behalf of the business named above.',
  authority: "I'm allowed to sign for this business.",
  card: 'I authorize Altura Marketing LTD to charge the card I keep on file through its payment processor each month until I cancel, as set out in section 3.',
  prepaid: 'I understand my plan is paid in full up front and is not refundable, except as set out in section 4.',
};
