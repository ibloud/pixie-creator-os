# Repository instruction entry — ibloud/pixie-creator-os

Scope: this repository. Creator mobile/research workspace, source cards, story preparation and explicit handoffs.

Before work, explicitly read the [shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md)
(or `docs/ECOSYSTEM_INSTRUCTIONS.md` in a locally available `ibloud/ibloud.github.io` checkout),
then the local sources below and any applicable nested `AGENTS.md`.
A link does not automatically load or inherit instructions. The shared source was merged through portfolio PR #59; read current main. If unavailable,
identify the gap and stop only work dependent on it; do not fabricate its contents.
Local security, privacy, canon, license, tests and release authority remain local.

## Local essentials and sources

Preserve local drafts, consent, import/export recovery and existing manual handoffs. No automatic publishing, account sharing, ticket/payment entitlement or artist clearance may be inferred from interface links. Preserve existing stylesheet ownership and original assets.

Read: [README.md](README.md), [CONTRIBUTING.md](CONTRIBUTING.md), [design-qa.md](design-qa.md).
Inspect existing changes, open issues/PRs and unpublished work before creating a duplicate.
Use the current contribution entry in README and the local contribution policy where present;
record ideas as proposals, not automatic assignments. Identify exact source conflicts and
preserve behavior; do not invent precedence or relax a hold.

## Existing work

Existing [onboarding PR #59](https://github.com/ibloud/pixie-creator-os/pull/59), held audio #64 and event-onboarding #65 retain their own scope and clearance.

## Checks and release boundary

Commands confirmed in local scripts/configuration (not a claim of current passing results):

- `node --check interoperability.js`
- `node tests/interoperability.test.js`
- `node tests/story-engine-smoke.js`
- `node tests/story-storage.test.js`

Pages workflow exists; current deployed source, canonical live URL and review preview unverified.
No merge, deploy, release, DNS, authentication or infrastructure change is authorized
by this instruction structure. Preserve existing palettes, symbols, stylesheet ownership,
privacy and governance gates. Report committed documentation, checks, previews, merged
source and observed live behavior separately. Automated checks do not establish physical
iPad/Safari/VoiceOver acceptance. MCP tools do not automatically discover or enforce this file.

No nested AGENTS.md was found in the inspected revision; add one only for materially different directory requirements.

## Production desk presentation — 31 December 2026

Read the production-desk section of [design-qa.md](design-qa.md) before editing
the Creator surface. Maintain one stylesheet and use the existing action-group
component for adjacent primary/secondary actions (visible gap, equal row
geometry, 48px targets, wrap at narrow or enlarged text). Keep navigation,
private handoff, local draft recovery and clearance states intact. Do not add
a separate dashboard or simulated hardware connection to represent a link.
Run `node --test tests/browser-production-desk.test.js` with the existing
Chromium test dependency; physical iPad/VoiceOver tests remain separate.
