# PIXIE Creator OS

## Repository instructions and contribution entry

Start with [AGENTS.md](AGENTS.md), explicitly read the
[shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md), then follow local sources and existing issues/PRs. A link does not load instructions automatically. Local canon, privacy, security, licensing and release gates remain authoritative.

## Loptr Lab mission and participation

Loptr Lab is a pre-seed, people-over-profit, accessibility-first venture working toward a self-sustaining model within a capitalist economy. Money sustains the work; meaningful change for people is its purpose. We accept funding only on terms that keep people and accessibility first. Our long-term vision includes universal basic income. We aim to bring change to life and leave a transparent record of what we tried, what worked, and what failed so others can carry it forward. This mission governs our projects, funding decisions, and partnerships; it is not a temporary marketing position.

Current open review and contribution opportunities are voluntary and unpaid. Before work begins, agree in writing on scope, time, what will be public, credit preferences, and an exit path. You can stop at any point. Participation does not promise employment, ownership, revenue share, academic credit, or future pay. Any paid commission or other formal arrangement requires a separate signed agreement before work begins. External assistance or benefits belong to the participant and are not compensation from Loptr Lab.

Financial support is optional and sustains infrastructure, maintenance, accessibility work, and documented development. Paying does not buy contributor status, canon authority, approvals, ownership, or employment. Participation and accessibility are not sponsorship rewards. Project-specific licenses and existing signed agreements continue to apply.

[Full mission and participation terms](https://github.com/ibloud/ibloud.github.io/blob/main/MISSION.md).


A local-first artist workspace for preparing creative work, reviewing public context, and handing it off to the service the artist chooses. Research and DJ demonstrations remain available in [additional tools](tools.html).

## Owner-confirmed purpose — 18 October 2026

Creator OS supports Dominique’s mobile activations, promotions and field reporting
for Loptr Lab’s remote studio. Preserve source context, attribution, permissions,
commercial relationships and uncertainty through the prepare/review/manual-share
workflow. The reporting prompt does not authenticate claims, secure permission or
provide legal clearance. No direct publishing or new service integration is added.

See the [canonical studio direction](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_ARCHITECTURE.md)
and [consolidation release](https://github.com/ibloud/ibloud.github.io/blob/main/docs/PIXIE_CONSOLIDATION.md).

## Direction

The review slice keeps **My Studio → Prepare → Share**, with **My Apps** explaining optional external services and the remaining creator sections preserving their own boundaries. It supports local audio/video/image previews, public references, caption/credits/accessibility text, reviewed manual handoffs to Bluesky or Repurpose, and self-reported publication links. It does not replace the artist’s DAW, OBS, or distribution services.

### Product ownership

PIXIE Creator OS is a Loptr Lab / Dominique Devereaux product. Charlie J is not the owner or creator of PIXIE. A producer PIXIE may approach for hire is a separate proposed creative engagement; participation, endorsement, ownership, or approval is not implied by this repository.

### Integrations

- **AT Protocol** — identity, social records, and interoperable creator data.
- **plyr.fm** — ATProto-native audio publishing and playback target.
- **Mixxx** — external DJ engine/hardware workflow. Browser UI does not pretend to be a hardware driver.
- **Ubuntu Studio** — inspiration for a workflow-oriented creator workstation: audio, MIDI, routing, recording, and live production.
- **Streamplace / Germ** — future service adapters for live video and private communication.
- **Obsidian** — human-facing workspace and durable local control plane. PIXIE IDs remain the machine identity.

## Current build boundary

The v0.2 local workflow is the default entry point. The tools control panel at `tools.html` provides task launchers, shared readability controls, explicit storage status, recovery export and contributor testing tools. The pre-alpha story/audio workflows remain available inside it. See [control panel behavior and checks](docs/tools-control-panel.md). Direct publishing, account authentication, recording, and automatic distribution remain disconnected. Drafts are kept in memory until explicitly downloaded; re-import preserves `pixie_id` and requires fresh review. Desktop browser observations and device validation limits are recorded in [the artist workflow contract](docs/artist-workflow.md). A passing CI or deployment does not establish iPad Safari, Files, VoiceOver, or live service verification.

**Stable pre-alpha handoff:** see [docs/stable-prealpha-handoff.md](docs/stable-prealpha-handoff.md). This is the continuity contract for future maintainers: it preserves the distinction between code, runtime behavior, external reality, narrative material, and proposed work, and defines the rules for strings, identity, provenance, and time-bound observations.

### Production desk and device-first workflow

The Creator review entry places the private project route (My PIXIE) and device
capability check beside the local workflow. The current piece, three prepare/review
steps, and four production paths expose existing tools without replacing them.
See [production desk design and acceptance](design-qa.md#production-desk--31-december-2026).
Companion owns private project persistence; its explicit handoff and save
confirmation are unchanged. Audio, story, visual production and rehearsal
remain separate existing/manual workflows, not newly connected services.
The external-sharing clearance hold still applies.

### Default artist workflow

- **Find source sounds** in My Studio: search the pinned 132-record Citizen DJ public-domain-dedicated FMA metadata subset, review an item and explicitly export a private provenance record. Audio acquisition remains a user action at the official source. See [Citizen DJ workflow and limits](docs/artist-workflow.md#find-source-sounds--citizen-dj-metadata-picker). No live LoC API or automatic media import is connected.

[Johnson ↔ DAW ↔ PIXIE](docs/artist-workflow.md#johnson-to-daw-to-pixie) covers the synthetic test. [Try both products](docs/artist-workflow.md#try-both-products) or [help develop the handoff](docs/artist-workflow.md#help-develop-the-handoff). External sharing remains on hold even after local confirmation.

- Select and preview local audio, video or image media; no upload or remote fetch.
- Prepare a title, caption, credits/rights, public link and accessibility description.
- Review and confirm the current text before copying/downloading a manual handoff.
- Save and re-import a portable draft; media bytes, filenames, local paths and credentials are excluded.
- Record user-reported publication links without claiming external delivery.
- Open chosen services explicitly; Repurpose requires media in a supported source, not a PIXIE JSON file.

See [ADR 002](docs/adr-002-artist-workflow.md) and [workflow and verification](docs/artist-workflow.md).

### Tools control panel (local pre-alpha)

- Accessible retro desktop shell with keyboard navigation and visible focus.
- Skip navigation and reduced-motion support.
- Local crate with five demonstration tracks.
- Local dual-deck Web Audio playback from user-selected audio files.
- Local EQ, crossfader, and master controls with value feedback; deck activity indicators are not signal-level meters.
- Accessible panel switching with focus moved to the active panel heading.
- Explicit local/native capability status UI.
- Browser-safe JavaScript bridge boundary for the native iOS/iPadOS shell.
- Obsidian vault selection through the File System Access API where supported.
- Durable Obsidian writes for PIXIE object JSON plus human-readable Markdown notes.
- Persisted vault capability in IndexedDB; browser runtime state is not used as canonical workspace content.
- Stable `pixie_id` identity independent of human filenames and folders.

### Explicitly not connected

- No microphone, camera, Photos, MIDI/HID, Bluetooth, AirPlay, notifications, Siri/App Intents, Sign in with Apple, or Apple Music service connection.
- No AT Protocol authentication or publishing connection.
- No plyr.fm publishing connection.
- No Mixxx hardware-driver connection.
- No Streamplace or Germ service connection.
- No native macOS/iOS filesystem implementation in this branch.
- No network credentials or private keys are embedded.

## Storage contract

Names are presentation. IDs are identity. Paths are implementation details.

- **Obsidian** is the durable workspace for sessions, projects, notes, setlists, and project metadata.
- **Source services** remain authoritative for source-owned records when a write API exists.
- **Writable PDS** is the interoperability fallback for portable creator records when appropriate.
- **Apple/native filesystem** is an asset plane, not the identity system; machine-safe paths are derived from `pixie_id`.
- **Browser memory/IndexedDB** may hold capabilities, temporary playback state, and runtime caches, but never canonical creator content.

A typical object uses:

```text
PIXIE/Objects/<pixie_id>.json
PIXIE/Assets/<pixie_id>.<ext>
PIXIE/Library/<human-readable-name>.md
```

This lets a user rename or reorganize a note without breaking references to the underlying PIXIE object.

## Status vocabulary

- **WORKING** — implemented and demonstrable in the current build.
- **LOCAL ONLY** — functional without an external service.
- **ADAPTER READY** — an interface/boundary exists, but the external integration is not connected.
- **PLANNED** — mapped for future development.
- **NOT IMPLEMENTED** — deliberately absent from the stable build.
- **BLOCKED** — requires external account, entitlement, hardware, credential, or other dependency.

## Native iOS / iPadOS

A SwiftUI + WKWebView shell and JavaScript/native capability boundary are scaffolded for local Xcode testing. The development bundle identifier is `com.local.pixie`; it is not an App Store Connect identifier. Production entitlements and external service configuration are intentionally not claimed.

See `docs/architecture.md`, `docs/native-ios.md`, and `obsidian-plugin/README.md` for the system model and native boundary.

## ATProto community workspace

For interoperability review and community contribution, see [docs/atproto-community.md](docs/atproto-community.md) and GitHub Issue #15. The companion 50 Ways repository carries the live Pixie v0.1 verification handoff.


## Contributor path

If you are joining at the current demo boundary, start with [CONTRIBUTING.md](CONTRIBUTING.md), [docs/stable-prealpha-handoff.md](docs/stable-prealpha-handoff.md), [docs/architecture.md](docs/architecture.md), [docs/network-intelligence.md](docs/network-intelligence.md), and [docs/demo-to-next-stable.md](docs/demo-to-next-stable.md).

**Current demo boundary:** Network Intelligence is local/demo-only. ADD CARD creates a proposed local record and may use the existing PIXIE storage seam. SEND INVITATION prepares a local pending record; it does not send a message. Made-Sick intake accepts a source URL for provenance; it does not crawl the source.

The next stable version requires explicit source contracts, verification states, durable PIXIE object handling, tests, and separately permissioned external adapters. Do not enable those capabilities by implication or UI copy alone.


## Atmosphere Story Router — local harness

Import Story Finder ledger v2 (or degraded v1) from Files in the Atmosphere panel. Select references, choose a simulation destination, add context, preview, and confirm a local simulation. Intentions and simulated receipts use the existing Story Engine storage/recovery path. Destination changes require a new preview; separate resharing preserves prior receipts.

ATProto authentication and real publishing remain disconnected. The current UI is reference-only; the contract tests exercise identity-aware embed/quote rules, consent, capabilities, and idempotent retry with fake adapters. See [the Story Router contract and pilot order](docs/story-router.md).

## Shared PIXIE pathways

The [Device Stewardship example](https://ibloud.github.io/pixie-device-stewardship/) now provides consent-aware scenarios and an editable feedback draft. See [ecosystem responsibilities](https://github.com/ibloud/pixie-device-stewardship/blob/main/docs/ECOSYSTEM-COORDINATION.md) and the [shared hardware reference](https://github.com/ibloud/pixie-device-stewardship/blob/main/docs/HARDWARE-PATHWAYS.md) for iPad/iPhone, Intel/T2 Macs, Apple Silicon, Android, repair and recovery. AetherOS remains interaction inspiration; the existing Streamplace embed is optional viewing, not a configured broadcast service. Hardware support still requires task-specific device evidence.


## Local creator-session pilot

[Open the creator-session page](https://ibloud.github.io/pixie-creator-os/session.html). Select local audio or skip it, name the session, write or skip a next-step note, pause/resume, review the exact record, confirm, then download or copy JSON. Import restores the stable session ID as a draft requiring fresh review. Audio and source-file names/paths are excluded. No browser persistence, automatic vault writes, transcription, translation, reminders, publication or hardware input is added by this pilot.

Both workstation Streamplace tiles now use one optional viewer module: strict domain handles, explicit external-contact disclosure, no handle persistence, no-referrer, removal on edit and a Remove player control. Requesting an iframe does not verify a live stream.

See [session contract and device checks](docs/creator-session.md). These features remain pre-alpha; automated checks do not establish iPad Safari, VoiceOver, Files or Cyber-G behavior.

## Morgue experience desk — local demo

Open [the Morgue workspace](morgue/) to rehearse an Ink-driven experience with operator controls, a same-device simulated participant preview, preview-before-release cues for Violet, Mortis and the Pennywise reference label, and a local event feed. Start, pause, resume, end, leave and reset are implemented. No remote participants or Germ/Roomy messaging are connected. A simulated win shows a reward preview linking to the real Violet’s Revenge game; it does not distribute an invitation. See [demo contract](docs/morgue-demo.md).

## Rave Lab event alpha

Open `rave.html` from the existing workspace for a Tarantula/Inpatient-referenced event rehearsal. It implements local downloadable/returnable virtual test passes, an optional shared Streamplace viewer, quiet break/exit, public host configuration export and an explicit Roomy handoff. Real tickets, capacity enforcement, payments, live room moderation and reaction-camera production are not connected. See [onboarding, source research, test evidence and live-pilot requirements](docs/rave-alpha.md). The existing central `styles.css` styles this journey; no replacement app or chat system is created.

### Creator environment review slice

The existing Rave Lab review now also contains the bounded creator environment
and explicit private-project handoff to Companion. Public production has not been
updated. See the [existing workflow contract](docs/artist-workflow.md#atmosphere-creator-environment--review-slice-27-october-2026)
for exact ownership, supported adapters, tests and blocked acceptance. Earlier
“not connected” statements describe the existing public release, not successful
acceptance of the two unreleased review candidates.


### My Apps review amendment

My Apps now supports a selected, ordered collection from the existing adapter
registry: Add, configure the public viewer, Launch and Remove. Local shortcut
preferences survive browser reopening; private-project choices travel through the
existing draft/export and reviewed Companion save. A launch is neither an install
nor authorization to control an app. All pages reuse the authoritative shared
`styles.css`; existing surface identities are preserved. See the [working scope,
states, permissions and checks](docs/artist-workflow.md#my-apps-amendment--27-october-2026)
and [existing design/token record](design-qa.md).


## Atmosphere Control Plane — app coordination and privacy

**Breadcrumb:** [Creator OS](README.md) → My Apps / Connections → [PIXIE Holdings control plane](https://github.com/ibloud/pixie-holdings) → [PIXIE Ecosystem Guide](https://github.com/Loptr-Lab/pixie-ecosystem-guide).

Creator OS coordinates creative projects and user-selected services across Atmosphere; it is not a replacement for blog, audio, streaming, messaging, DAW, or distribution apps. My Apps should separate four states: **Discovered** (catalog entry), **Added** (user selected), **Connected** (explicit supported authorization), and **Adapter available** (capability implemented but not necessarily authorized). A launch, viewer, URL, or manual handoff is not a service connection.

The curated catalog should be provenance-aware: source URL/type, discovered/checked timestamps, confidence, supported capabilities, compatibility and limitations, and status. Prior candidates such as Leaflet, Streamplace, WhiteWind, and Plyr.fm remain candidates until individually re-verified and capability-tested; do not describe them as installed or connected. Hardware services require separate device evidence and permission checks.

Private project context belongs to the existing Companion/private persistence boundary. Handoffs carry only the minimum user-reviewed draft/context, destination, and stable PIXIE IDs; no credentials, unrelated project data, or media bytes. PDS is for user-approved portable records—not private storage. Disconnect/revoke and export/recovery must be explicit and tested.

**Delivery path:** audit the current adapter registry and My Apps behavior → define catalog provenance and capability contract → implement one verified adapter/handoff → test consent, denial, disconnect, stale entries, focus/accessibility, and leakage → publish a reviewable demo with limitations. This is a plan, not a claim that these integrations are currently live.

See the [Holdings control-plane proposal](https://github.com/ibloud/pixie-holdings) and the [ecosystem decision/review breadcrumb](https://github.com/Loptr-Lab/pixie-ecosystem-guide).


## Digital Jockey Network — product space and breadcrumbs

**Breadcrumb:** [PIXIE Creator OS](README.md) → **My Audience** → [Digital Jockey Studio](digital-jockey.html) → [Digital Jockey Network architecture](docs/digital-jockey-network.md) → [Play It Forward / Your Week on Air](https://loptr-lab.github.io/pay-it-forward/radio/).

Creator OS is the creator-side operating workspace: define a station, prepare a show, generate a reusable project prompt, preserve credits and rights, and choose where to publish. Play It Forward is the public-facing community experience and first reference implementation. The two products remain separate and keep their own source-of-truth and data boundaries.

The Digital Jockey Studio prompt generator is a local browser utility. It turns a creator's answers into an editable project prompt; it does not call an AI model, transmit the brief, create a repository, connect accounts, or deploy anything. See [Digital Jockey Network](docs/digital-jockey-network.md) for product roles, phases, permissions, social-network direction, and acceptance gates.

The intended social model is **one network, many stations**: DJs own their profiles and shows; listeners can discover and follow stations, share tracks with context, recommend artists, and collaborate. AT Protocol / Atmosphere is the preferred interoperability direction, but Creator OS currently has no ATProto authentication or publishing connection. Do not describe planned follows, feeds, public profiles, Apple Music import, or live broadcasting as working features.
