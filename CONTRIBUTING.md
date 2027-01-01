# Contributing to PIXIE Creator OS

Read [AGENTS.md](AGENTS.md) first for shared reading, local authority, checks and existing-work/release boundaries.

For Johnson and PIXIE, see [local setup, test commands and reporting guidance](docs/artist-workflow.md#help-develop-the-handoff).

## Mission and participation terms

Current open review and contribution opportunities are voluntary and unpaid. Before work begins, agree in writing on scope, time, what will be public, credit preferences, and an exit path. You can stop at any point. Participation does not promise employment, ownership, revenue share, academic credit, or future pay. Any paid commission or other formal arrangement requires a separate signed agreement before work begins. External assistance or benefits belong to the participant and are not compensation from Loptr Lab.

[People over profit, accessibility first, and our funding boundary](https://github.com/ibloud/ibloud.github.io/blob/main/MISSION.md).

## Start here
PIXIE Creator OS is a browser-native, local-first creator workstation. The current public demo is a stable pre-alpha foundation plus deliberately scoped local demonstrations.

Before changing behavior, read:
1. README.md
2. docs/stable-prealpha-handoff.md
3. docs/architecture.md
4. docs/network-intelligence.md when working on Network Intelligence

The repository distinguishes implemented behavior from adapters, proposals, observations, and narrative material. Preserve that distinction.

## Reuse and prospective 2027 licensing review

The public demo supports inspection, scoped contribution and testing; it is not proof of a general software or asset license. As of the 1 January 2027 source-tree review, the repository has no general root LICENSE file. [The bundled Ink runtime license](morgue/vendor/INKJS-LICENSE.md) remains separately applicable to the runtime it covers. Public visibility or GitHub's public fork functionality does not automatically authorize independent redistribution, commercial exploitation, or derivative use.

Owner-requested planning direction for 2027: after an original-code and contributor-authority inventory, consider an expressly enumerated MIT grant for verified, independently owned reusable software modules and tests. Document any separately licensed material, attribution, copyright owner and file-level exceptions. Keep the story/character IP, original media, marks, participant data and third-party integrations under their existing applicable terms unless their respective owners explicitly authorize a new scope. No Epic/Fab/Paragon assets or other restricted third-party works are licensed here. No new license grant or revocation is made by this note.

A creator learning from our workflow may use their own material and independently recreate a process; adapting actual repository assets or code requires a verified permission for the proposed use. Request a specific written permission if no existing grant applies. Before any new license file is adopted, identify the covered files, existing contributor and third-party rights, historical grants, commercial/noncommercial scope and disposition, then obtain the owner's approval and independent IP review where needed. See the [provenance and attribution governance](docs/governance/provenance-attribution.md) and [GitHub licensing explanation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository).

## Contribution rule
For every change, answer: What does the code do? What can a user reproduce now? Does it contact or depend on an external system? What new claim, permission, identity, or durable record does it introduce?

If those answers are unclear, document the boundary before expanding the feature.

## Local development
1. Serve the repository root through a local HTTP server. 2. Open index.html. 3. Exercise the changed workflow in a browser. 4. Check the console. 5. Test keyboard navigation and visible focus. 6. Check status/disclosure language.

A local browser result does not prove an external integration works.

## Status vocabulary
- WORKING — implemented and demonstrable.
- LOCAL ONLY — works without an external service.
- ADAPTER READY — boundary exists; external integration is not connected.
- PLANNED — intentionally mapped future work.
- NOT IMPLEMENTED — deliberately absent.
- BLOCKED — dependent on an external prerequisite.

For verification records use IMPLEMENTED, VERIFIED, OBSERVED, PLANNED, NOT IMPLEMENTED, and BLOCKED. Do not silently upgrade a status because a mock, placeholder, link, or UI control exists.

## Pull request expectations
State what changed, what is demonstrable, what remains local/demo-only, how it was tested, whether external services were contacted, and whether identity, provenance, storage, privacy, or autonomy boundaries changed.

If the public behavioral contract changes, update documentation in the same PR.

## Stable-demo acceptance checklist
- [ ] Core UI loads.
- [ ] Changed workflow is reproducible.
- [ ] No credentials or private keys are committed.
- [ ] External calls are absent unless explicitly documented.
- [ ] Human confirmation remains before consequential external actions.
- [ ] Provenance and uncertainty are preserved.
- [ ] Stable pixie_id identity is preserved.
- [ ] Keyboard/focus behavior remains usable.
- [ ] Reduced-motion behavior remains usable where relevant.
- [ ] Documentation matches implementation.
- [ ] Future capability is not described as connected.

## Path to the next stable version
1. Verify the current demo with a repeatable browser smoke test.
2. Formalize source adapters and provenance/refresh/failure contracts.
3. Formalize the PIXIE object contract for network cards.
4. Add tests for state transitions, deduplication, source validation, provenance, persistence, and unverified dates.
5. Separate external retrieval and message delivery into explicit, permissioned adapters.
6. Verify each external integration before enabling it in the public demo.
7. Update README, architecture, handoff, and release notes together.

## Release-boundary triggers
Stop and create a new architectural/release decision before introducing network-required operation, automatic external actions, a new canonical identity model, new durable public record types, private-data ingestion, a new authority over creator/social data, or a protocol requirement that changes the interoperability boundary.