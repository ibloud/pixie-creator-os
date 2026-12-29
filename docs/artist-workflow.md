# Artist workflow — v0.2 local build

## Use it

1. Open `index.html`. Select an audio/video/image file, or continue to Prepare with a public work link.
2. Add title, caption, credits and rights, and an accessibility description. Confirm that you own or have permission to share the selected work and public details.
3. Choose an intended destination for local draft review. Review the exact plain text and confirm only that local review; it is not clearance approval.
4. External-sharing copy/download/destination handoffs are unavailable pending clearance verification. Keep preparing privately and use Download draft for recovery; this build does not offer an external sharing path from this screen.
5. Optionally record an existing public HTTPS link as self-reported history. It is not fetched, verified or proof that PIXIE published anything.
6. Download a draft before closing/reloading. Import it later to restore text, identity and reported links; select media again and review again.

Clear this workspace asks for confirmation and clears only this tab. Original files and downloads are not modified. No private note field is added to the public preparation form. The existing practice-session note exclusion remains unchanged.

## Find source sounds — Citizen DJ metadata picker

In My Studio, open **Find source sounds → Explore the Citizen DJ sample catalogue**. Search by title, contributor or subject and select one item. The local, metadata-only snapshot contains 132 records from the Library of Congress Citizen DJ public-domain-dedicated Free Music Archive subset. It is deliberately not a live API connection, the whole FMA, or a copy of the audio library. The [upstream project](https://github.com/LibraryOfCongress/citizen-dj) identifies itself as an unmaintained experiment; a separate live Library of Congress [metadata API](https://www.loc.gov/apis/json-and-yaml/) exists, is heterogeneous, and [limits requests](https://www.loc.gov/apis/json-and-yaml/working-within-limits/) to 20/minute. We do not query it for this curated catalogue, assume rights from general catalogue records, or add an undocumented API/backend. Loading this panel makes one same-origin metadata request.

Source evidence: upstream [metadata snapshot](https://github.com/LibraryOfCongress/citizen-dj/blob/216bda2dc80b4ec53b3d279d67923eea020dcce7/data/metadata/loc-fma.json), blob ba442a8a541ba987a399b64baf9df1dd5c84cd73, and [collection-specific rights statement](https://citizen-dj.labs.loc.gov/loc-fma/use/), checked 26 December 2026. The collection identifies selected records as public-domain-dedicated by their creators and encourages credit; a representative [item page](https://citizen-dj.labs.loc.gov/items/loc-fma/fma-182157/) confirms individual rights, author, source and download options. Check the actual item and intended use; other archives, artist recordings, charts and arrangements have separate rights. No audio was fetched for this feature.

1. Open the selected item at Citizen DJ to check source details and rights; use the official Download option yourself if appropriate. The collection browse page also offers short excerpts. Do not download bulk archives for this workflow.
2. Confirm that you reviewed the item. PIXIE prepares a private `pixie-sample-provenance/v1` JSON record with item identity, attribution, subject tags, source and rights URLs and snapshot provenance. Review the preview, then explicitly choose Download source record. Keep the record with the audio in Files. The record contains no audio, private path, draft info or tokens; it is not a rights clearance and is not persisted or published automatically. If Files download is unavailable, copy the JSON. Changing selection resets review.
3. Bring the file into your chosen tool manually; [GarageBand Sampler on iPad](https://support.apple.com/guide/garageband-ipad/use-the-sampler-chs392814a5/ipados) is a reference route. Johnson teaches rhythm, arrangement and comparison; PIXIE coordinates the private project record and can accept your revised mix in [Practice session](../session.html). Neither assistant controls the DAW or publishes your work automatically. Preserve separately any source permissions for the completed arrangement, game chart, synchronization and distribution.
4. Closing or clearing the workspace clears the transient selection; previously downloaded records remain yours. No source-record import into the sharing draft or Companion is performed. The existing artist-sharing hold remains unchanged. Physical iPad Files, DAW and VoiceOver acceptance are separate.

### Archive-first provenance and handoff (27 December 2026)

The owner’s production goal is positive, credited music-history education and preservation. **PIXIE is the floppy-disk-era guide:** small working sets, early sampler/session constraints, stewardship and provenance. **Johnson is the Zip-drive-era production mentor:** expanded session/asset exchange and production craft. Learn both in historical order; the metaphors define their roles, not literal hardware, age or emulation. Use the [existing Rhythm and preservation pathway](https://loptrlab.com/training/tracks/audio.html#rhythm-and-preservation) and [listening index](https://playitforward.loptrlab.com/field-notes/from-the-floppy-disk-to-the-feed/#homework). A surviving release is not evidence of surviving session media, stems or sampler disks. Track located, unreadable, confirmed lost or unknown with dated evidence; retain originals and fixity hashes when permitted, refer fragile media to a preservation specialist, and do not reconstruct unavailable protected works.

- **Discovery:** source before synthesis. Choose an exact, individually rights-vetted public-domain or public-domain-dedicated item via the existing metadata picker (or source a creator-supplied, authorized original). Open the item and verify the [collection's rights statement](https://citizen-dj.labs.loc.gov/loc-fma/use/) and [copyright and ethics guide](https://citizen-dj.labs.loc.gov/guide/). Establish recording and underlying composition/text status, credit, intended use (including packaging/sync), performer and cultural-context constraints. Missing or uncertain evidence stops reuse. Never scrape or mirror Suno’s library, extract another creator’s stream/preview, bypass membership, or fetch protected external music. A listening link is not a reusable sample.
- **Johnson / DAW / PIXIE:** Johnson teaches pocket, one-shot selection, A/B listening, controlled chop/isolation of authorized nonmusical hits, historically suitable speech/radio inserts and optional original synthesis only where a permitted source is unavailable. The learner/producer makes edits in the DAW and decides which human and synthesized layers serve the story. PIXIE retains the explicitly selected private project and rights/handoff record; it never downloads audio, operates the DAW, trains on a performer’s voice, publishes or grants clearance automatically. Respect the performer’s voice and agree scope, voice consent, credits and compensation before engaging talent. Suno, if separately authorized, may audition original briefs privately; creative approval is not sync or commercial permission.
- **Record hygiene:** use the existing `pixie-sample-provenance/v1` export unchanged. Keep additional evidence in the user’s separate local rights/project notes alongside the permitted original, dry and processed one-shots, manifest and mix: source/collection/item ID and URL, title/creator/performer/date, rights statement and check date, jurisdiction/uses, attribution, exact excerpt boundaries, original and processed version IDs, edits, file hashes where possible, human/synthetic layers and unresolved rights. This is a manual checklist, not a new schema or automatic archive. Keep paths, media and private records out of public issues and exports. Confirm consent and publication scope independently.
- **Fair packaging:** a proposed vintage-constraint drum kit or annotated rights-cleared lesson pack may pay people for agreed performance, curation, preservation and engineering work, with explicit written scope, fee/royalties as appropriate, permission, credits, accessible descriptions and distribution terms. Web discovery and educational evaluation remain open; no ownership claim over public-domain materials, no resale of unverified sounds, no checkout, sale, participation or income promise. Preserve current project-specific rights and sharing holds.

#### Client-approved brief to Creator OS: one evidence-led production handoff

1. **Approve the brief, not the generator.** Record a client-approved version (identifier, date and change history) with story/cue objective, audience, duration, use/media, creative constraints, deliverables, allowed source categories, revision scope and listening acceptance criteria. If the approval is pending, declined or the brief changes, do not present it as approved.
2. **PIXIE assembles the package.** Show the provenance of the original human-made beat and each source sound: creator/performer, recording or archive item and stable URL/ID, rights basis and evidence/check date, exact excerpt/processing, credit, permitted use and source version. Keep dry/processed one-shots, original beat/arrangement and a separate human-origin/synthetic-layer inventory. Source-era history and public-domain status are separate facts. Keep the client-approved brief, rights review, source manifest, original audio and shareable talent-guide version separate; identify missing artifacts and disputes as held. No scraping or transfer of another creator's Suno content.
3. **Creator OS is the project workstation.** PIXIE brings the selected records into the existing creator workflow. Today the Citizen DJ picker produces a metadata-only JSON record; the creator manually selects authorized audio in Files/the DAW, imports into their chosen tool and explicitly selects any returned mix and private session note. Package and resume through existing reviewed handoffs, not a new automated import/export schema, media repository, provider adapter or background transfer. Johnson and other chosen tools may teach or produce against the approved brief; the creator stays in control of the DAW.
4. **Test an optional Suno audition, do not presume improvement.** After separately authorizing every input, the provider terms, the processing purpose and any cost, audition an original human-made beat or a rights-vetted archival input privately; retain the source unchanged. Compare the original and candidate by similar time segment/listening level, assess clarity, groove, pacing, texture, emotional fit and the client's stated criteria, explain audible changes versus intention, and record the candidate ID/version, AI assistance, strengths/gaps and client accept/revise/reject decision. A generator's output is not evidence of increased quality or clearance. Keep either version if it better serves the brief; no new generation, upload or provider connection is initiated by this documentation.
5. **Give consenting human talent the approved guide.** Supply only the reviewed source manifest, accepted brief, reference version, role, deliverables, revisions, compensation, credits, permitted use and informed specific voice consent. Invite independent human musical interpretation; no voice imitation, upload, replica/training rights or forced reproduction. Separate client acceptance from documented composition/master/samples/performer permission, sync/commercial/distribution clearance and explicit publication review. No transfer, producer engagement, payment or public release is implied by packaging or acceptance.

Acceptance evidence for a pilot: both original and alternative are identified, source and rights trace is reviewable, the comparison is attributable and available as text, the client’s decision is recorded and no media/notes pass outside the selected scope. An absent file, denied rights, unapproved client brief or withheld voice consent keeps the affected step on HOLD. This extends the documented handoff purpose; it is not implemented automatic ingest or demonstrated audio enhancement.

The synthetic WAV pair is still the existing technical test harness (stable sample rate, timing and comparison), not the artistic sourcing priority. No automatic ingestion, audio download, additional catalogue API, DAW integration, publication or commercial sale is implemented by this guidance.

Maintenance: the compact JSON removes stream URLs, audio filenames and other nonessential fields from the pinned structured metadata; retains only exact titles, stable source IDs, contributor names and subjects. Recheck the official collection rights statement and source version before updating the snapshot; no scheduled scraping or mirroring. Model/unit tests enforce bounded item count, identity, provenance and valid records; Chromium CI checks selection, source link, export, retry, private draft boundaries and reflow.

## What is connected

Nothing is authenticated in this workflow. The artist sharing screen blocks its external handoffs pending clearance verification; other service links remain explicit navigation. Core work does not contact a service. ATProto sign-in, live posting, Repurpose API/workflows, recording, transcription, conversion, automatic clipping, instrument control, and external delivery verification are not implemented.

Repurpose does not accept direct media uploads: connect a supported source such as Dropbox. Bluesky is a video destination, not a source, in Repurpose's supported-platform list. A JSON draft or public work URL is not a media source. Audio/image compatibility depends on the selected Repurpose workflow; the interface does not assert that they can be sent to Bluesky through Repurpose.

Sources checked 2026-10-04:
- https://support.repurpose.io/en/article/supported-platforms-roles-and-media-types-j22278/
- https://support.repurpose.io/en/article/how-scheduling-works-in-repurpose-setup-and-limits-iyhn5d/
- https://atproto.com/guides/reads-and-writes
- https://restream.io/learn/what-is/obs/

## Storage and recovery contract

`pixie-artist-draft/v1` is a local portable draft. Its explicit fields are title, link, caption, credits, accessibility description, rights choice, destination, `pixie_id`, and user-reported publication history. Unknown imported fields are discarded. Unsafe URLs, credentials in URLs, malformed IDs and oversized text/history are rejected. Imports are limited to 512 KB and restore no confirmation or media capability.

Media bytes, media filenames, local paths, object URLs and credentials never enter draft JSON or sharing text. Download selected media returns the user's original file separately, without conversion. The browser's before-unload prompt is best effort; iPad app termination may not display it. Download and verify the draft in Files before relying on recovery.

## Verification

Automated model tests cover fresh-review requirements, permission checks, media requirements for Repurpose, stable identity, stripped imported capabilities, malformed drafts, unsafe links, and historical self-reported links. Existing Story/session/router/viewer tests remain required. Pages deployment depends on CI.

Desktop browser preview observed during implementation:
- All four primary views render; navigation moves focus to their headings.
- A linked original work with title/caption/credits cannot pass review without the rights checkbox.
- After rights confirmation, exact public text can be reviewed and the manual handoff unlocked.
- A resulting HTTPS link is recorded as user-reported, not verified.
- Editing a confirmed caption removes the handoff controls and requires a new review.

Pending device verification: actual iPad Safari portrait/landscape, larger text and VoiceOver; audio/video/image format playback on the device; download/copy/Files recovery; interrupted-session and app-switch behavior. Responsive CSS is implemented, but is not evidence of device testing. No live external publication is verified.

## Reproduce

Serve the repository root over HTTP and open `index.html`. Run:

```sh
node tests/interoperability.test.js
node tests/story-engine-smoke.js
node tests/story-storage.test.js
node --test tests/source-cards.test.js tests/story-router.test.js tests/session.test.js tests/streamplace.test.js tests/creator.test.js
```

For browser acceptance, perform the steps above; edit the caption after confirmation and ensure the handoff disappears. Select Repurpose without media and ensure review is refused. Export/import a draft and ensure identity survives, media must be reselected, and no confirmation is restored. Submit a malformed import and ensure the current work survives. Repeat on the physical iPad before marking that device verified.

## Caption and viewing support

Caption starters are local editable templates, not AI output. Applying one explicitly replaces the current caption and invalidates review. Accessibility descriptions remain in portable drafts but are excluded from sharing text. The separate reviewed description can be copied after confirmation; 2000 text units is a workspace maximum, not a minimum or a guarantee of destination compatibility. Rights confirmation is the artist’s statement, not sample clearance.

Connections now includes the existing optional Streamplace viewer. No embed loads until Load player; editing the handle or Remove player disconnects it. This does not add broadcasting, authentication or proof that a stream exists.

## Atmosphere creator environment — review slice, 27 October 2026

The existing shell now groups work as My Studio, My Apps, My Audience, My Events,
My Money, My Hardware, My Rights and My PIXIE. Prepare and Share remain the same
media/rights/manual-publishing workflow. The central styles.css and existing
Streamplace module remain in use. Text-size preferences use the existing style
variables. Public shortcut preferences also use localStorage as documented below; private project content is not stored there.

Companion remains the private administration/identity/persistence owner. From its
selected project, **Open selected project in Creator OS** asks explicit consent
before sending name, purpose and last saved creative draft into the opened tab.
No notes, other projects, tokens or media bytes are transferred. The connection
checks exact origin AND opened-window identity. Return is a draft for review;
only **Save returned draft to its private project** adds a creator note through
the existing authenticated/CSRF-protected workspace service. Save rechecks the
verified DID, rejects account changes/expiry, and targets the originally granted
project rather than a caller-supplied project ID. A repeated identical receipt is
not appended again in the sequential review flow. This is not a distributed
idempotency mechanism or a grant to a third-party app.

Sign-out/disconnect clears linked private text/media from the Creator tab. Closing
Companion also disconnects when detected. The browser cannot revoke an explicitly
exported/downloaded file or guarantee instant revocation in a suspended tab. Keep
private work off shared devices. Reopening through the same signed-in Companion
project restores the last reviewed saved draft, with fresh publishing review and
media re-selection. There is no second OAuth provider, connection key, project
database, automatic synchronization or source relocation.

Both review candidates must be installed to use this handoff. Current production
and original Site are unchanged. Browser policy may sever window.opener; detect a
missing connection and retain portable export/import rather than weakening the
origin checks. The trusted Creator origin is ibloud.github.io, shared with the
owner's other GitHub Pages repositories; those pages' origin integrity is part
of release security review. Never add arbitrary preview origins to the trust list.

### External compatibility checked for this slice

| Surface | Implemented boundary and evidence | Remaining dependency |
|---|---|---|
| AT Protocol | Reuses Companion's DID session; no new scope/client metadata. [OAuth](https://atproto.com/specs/oauth), [permissions](https://atproto.com/specs/permission), [Lexicon](https://atproto.com/specs/lexicon) | Live provider acceptance and protected production release remain open |
| plyr.fm | Explicit public search uses documented /search/?q=…&type=tracks&limit=5; opens /track/{id}, stores creator-supplied rights plus URI/CID when supplied. No token/private context sent. [Developer docs](https://docs.plyr.fm/developers/) | Live API/CORS and actual playback NOT VERIFIED; no ownership or reuse rights inferred |
| Streamplace | Existing opt-in /embed/{handle} viewer retained. [Embed docs](https://stream.place/docs/features/embed/) | Real live stream/account/moderation acceptance; no broadcasting |
| OpenMeet / atmo.rsvp | Keep community.lexicon.calendar.event URI, title and app URL as a source reference; external actions remain in the app. [OpenMeet](https://openmeet.net/bluesky-login-one-year-later), [atmo.rsvp](https://atmo.rsvp/) | No automatic event retrieval, RSVP write or audience authorization |
| Smoke Signal | Read-only archive reference, not new registration destination. [Source status](https://tangled.org/smokesignal.events/smokesignal/tree/sunset-read-only) | No mutation adapter |
| Tickets | Read-only local availability presentation; official signed callback fixtures tested outside production. [Build](https://atmosphere.tickets/docs-build), [callbacks](https://atmosphere.tickets/docs-callbacks) | App registration, test environment, organizer/buyer grants, durable verified receiver, capacity/check-in sandbox acceptance |
| ATM | Primary payment candidate; information handoff only, checkout disabled. [App terms](https://atmosphere.money/app-terms) | Closed beta access, merchant/organizer approvals, payment status and settlement verification |
| atcash | UNAVAILABLE: current public API, licensing, restrictions and settlement could not be verified | Investigate authoritative source; retrieval failure is not proof of absence |
| Hardware | Browser API presence only; existing tools/native bridge and canonical Device Stewardship guidance reused | Physical iPad/iPhone, audio/MIDI/controller/display tests; no driver claim |

WORKING means a demonstrated local function; CONNECTED means an active explicit
Companion handoff or actual received service data, not blanket service authority.
AVAILABLE links open another app. PLANNED has no implemented operation.
UNAVAILABLE reports missing permissions, connectivity or unverified capability.
Public metadata does not establish creator ownership, playback, licensing or
permission to publish. Financial/ticket records never enter public PDS writes.

Official local test tooling is pinned to @atmosphere-money/app-node 0.0.0-beta.5
and @atmosphere-money/testing 0.0.0-beta.3 (MIT, from npm). It is CI/test-only;
no SDK or secret ships in the page. Default beta.3 ticket helpers still use tierId;
use the generic signed fixture helper with current ticketTypeId fields. The static
ticket-fixture.json is a safe, docs-shaped availability example and summary of
synthetic callbacks, not authoritative inventory or a checkout backend. Missing
capacity remains “not supplied”; zero is preserved as zero. No local inventory,
scan-token authority, or payment success is implemented.

Cross-application browser reproduction: build Companion's reviewed module, then
run its tests/browser-creator.cjs with PIXIE_CREATOR_ROOT pointing to this checkout
and PIXIE_PLAYWRIGHT_MODULE / PIXIE_CHROMIUM selecting the existing test runner.
It exercises a real local Companion server with synthetic upstream OAuth and
public music responses: sign-in → private project → original local asset → music
reference → synthetic event/availability → reviewed save → reopen → logout,
account separation and resume. This does not establish real provider/sandbox,
production persistence, physical Safari/VoiceOver or payment acceptance.

The shared Companion account-picker correction preserves the submit pointer
gesture until click completes. Previously, hiding suggestions/status on blur
could move Continue before the click landed. The cross-app test requires one
pointer gesture to submit and verifies the resulting DID; no identity or OAuth
metadata was changed. Original Site/static-origin identity regressions also pass.

Local full-slice result: PASS with synthetic A/B accounts, real private HTTP routes,
reviewed note persistence, media re-selection and fresh publishing review on
resume. Keyboard focus and sampled text contrast pass across all eight panels;
320/390/820/1440px reflow passes with 28px text. The test validates actual callback
303/location responses but routes their follow-up locally to avoid accidental live
requests from the browser harness. Real provider cryptography is not mocked into
a production success claim.


## My Apps amendment — 27 October 2026

`interoperability.js` remains the adapter registry. Its optional `app` metadata
owns names, fixed destinations, capability boundaries and categories. My Apps
is a personal selection from that registry, not a copy of the Atmosphere catalog
or another OAuth system. `my-apps.js` renders that selection through the existing
Creator draft and navigation. No custom URL, token, provider permission or
connection claim is accepted from a saved app entry.

**Working locally:** Add, Launch in a separate tab, Return, Remove, category/name
filter, earlier/later ordering, public Streamplace handle configuration, existing
public music search and existing optional viewer. Launch keeps the creative tab
open, sends no draft data and uses `noopener noreferrer` and no-referrer.
No application is installed by Add or Launch. Native/PWA installation stays
with the target and platform; this slice does not claim an installer.

**Persistence:** app IDs/order and the optional public viewer handle travel in
`environment.apps` in the existing `pixie-artist-draft/v1`. Older drafts without
apps still import. Unknown/duplicate IDs and unsafe handle values are rejected;
extra credentials, URLs, owner claims and connection flags are stripped. Public
sharing text excludes the collection. In a connected project, app choices are
kept by the same reviewed Companion save as the creative draft; reopen that
project to resume. This is a per-project collection, not a claimed global account
catalog. Private selections never write the device shortcut key. Locally, only
public shortcut preferences use `pixie.creator.apps.v1`, following the existing
device-preference localStorage pattern. Storage denial is disclosed; export is
the fallback. Clear this workspace removes those local app preferences.

**State:** Available/Added describe catalog and selection, not proof of a live
service. Connected requires the existing explicit Companion project handoff.
Authorization required points to that handoff, not a second browser key. A tab
without a handoff does not know whether Companion is signed in; the badge and
My Apps now state that fact. Unsupported labels the unimplemented **account
control** operation, not the ability to launch an app. atcash is Unavailable
because a supported destination was not verified. No third-party account is
marked connected merely because the person signed in to Atmosphere. The
Streamplace control requests public viewing only; no broadcast or account grant.

**Consent/revocation:** connect the selected private project using Companion's
existing consent and Disconnect clears that granted context. Existing Streamplace
Load/Remove player controls start/stop its public frame. Removing a shortcut does
not revoke a provider grant. Third-party OAuth control adapters are not implemented;
authorize and revoke in the source app/account host. This work adds no scopes.

**Maintained discovery, verified 27 October 2026:**
[Atmosphere Account Apps](https://atmosphereaccount.com/apps) provides an app
catalog and categories; [Eurosky Portal](https://portal.eurosky.tech/) provides
app discovery and its own account-management UI. PIXIE links them on demand.
Neither has a verified catalog-sync API in this review; no account scraping,
catalog mirroring, auto-sync or private data request is made. The existing
canonical ecosystem map and source links above retain project responsibility.
App descriptions are concise summaries, not endorsement or affiliation claims.
Approved third-party logo artifacts were not recovered in this checkout; this
slice uses actual app names and no invented logos. The referenced Eurosky
screenshot was not available in the current attachments; no screenshot was copied.

Presentation authority and preserved tokens are recorded in existing
[design QA](../design-qa.md). Every executable HTML page now loads only
`styles.css`, with surface-scoped rules preserving existing layouts and identities.

### Repeatable checks

- `node tests/my-apps.test.js`: registry, state, strict portable preferences,
  backward compatibility, sole stylesheet and no inline competing rules.
- `node tests/browser-my-apps.test.js`: Add/configure/order/Launch/return/restore/
  Remove, denied storage, filtering, keyboard, large text and page layout smoke.
  Uses the existing Playwright dependency; `PIXIE_CHROMIUM` can select a local
  Chromium executable. External launch destinations are synthetic fixtures.
- `PIXIE_CREATOR_ROOT=$PWD PIXIE_COMPANION_ROOT=/path/to/reviewed/apps/companion
  node tests/browser-companion-apps.cjs`: extends the existing paired Companion
  acceptance journey using its actual server/private storage and synthetic OAuth
  fixtures. Use reviewed Companion commit `fbd7d3f`; no live credentials. Checks
  Add/Launch/return/private save/reopen/Remove, exact project continuity,
  isolation, sign-out and explicit connection revocation. This paired test is
  local acceptance, not Creator-only CI or a production release.

The paired Companion correction remains separately staged and release-blocked.
The protected Vercel preview cannot demonstrate private handoff: its origin is
not trusted, and that boundary is preserved. Live OAuth/provider revocation,
service availability, native/PWA installation and physical iPad Safari/VoiceOver
remain unverified. No merge, Companion branch update, Railway change or production
publication is authorized by this amendment.


### Canonical Companion cutover

Owner direction, 27 October 2026: the one Companion application runtime is the
existing Railway service at https://pixie-project-companion-production.up.railway.app/.
The Creator My Apps registry, My PIXIE project route and preserved Network
Intelligence enquiry card use that destination. ChatGPT is a client integration,
not another Companion instance. No sessions, data or permissions synchronize
merely because an app link opens. Existing selected-project consent and fixed
origin/window checks are unchanged. Coordinate source acceptance with Companion
PR #5 and its existing deployment/RAILWAY.md cutover gates. The old Site remains
a migration source pending verified private-data export/transfer, OAuth/client
and MCP dependency resolution, live acceptance and explicit retirement approval.
No Site, plugin, domain or production data change is made by this navigation patch.

## Reviewed Standard.site context extension — review 9 November 2026

The existing artist-draft v1 contract has no field for Standard.site identities or
Companion imported drafts. Adding source text to its caption would lose that
boundary. This increment therefore extends the existing origin-bound popup
handoff with `pixie.standard-creator-context/v1` and a v2 message/receipt envelope;
it does not replace artist-draft v1 or create another project store.

Companion must first explicitly permit Creator OS in the selected project's
import definition, select one saved source and review the exact outbound payload.
The extension contains project ID; source AT-URI, CID, author DID, title, canonical
URL and source/retrieval dates; permission declaration; and optionally a separately
labelled local draft (maximum 5,000 characters). Its total context limit is 8,000
characters. It excludes media, credentials, other imports, local file paths and
rich-body structures. See `standard-context.js` for the strict shared validator;
Companion uses its byte-identical copy.

Creator advertises `standardContextVersions: [1]` in the existing ready message.
Companion sends `pixie-creator-project/v2` only after this compatibility check;
a v1-only receiver receives no project/context payload when the extension was
requested. With no selected import context, existing v1 messages still work.
Unknown context versions and mismatched project IDs fail explicitly. Incoming
context is rendered with textContent under My PIXIE, remains untrusted and
read-only, and is kept in memory. It is not merged into captions or canonical
records, nor silently restored from a prior receipt.

The explicit return sends `pixie-creator-return/v2`, retaining the original
context beside the existing validated artist draft. The combined receipt limit
is 9,500 characters, fitting the existing private-note pathway. If oversized,
Creator reports the failure and offers the existing artist-draft download route;
source context remains in Companion. No success acknowledgement is shown until
Companion reviews and saves through its authorized project service. Companion
rechecks initiating DID/project, the current destination permission, and unchanged
source/local-draft payload before saving. A changed policy or local draft requires
fresh review. Disconnect/sign-out clears the in-memory context and its preview.

`tests/standard-context.test.js` covers strict schema/version, provenance, unsafe
URL, rights and size rejection. `tests/browser-standard-handoff.cjs` extends the
existing synthetic-identity Companion/Creator test harness with a real private
save and logout clearing. Set `PIXIE_COMPANION_ROOT` and `PIXIE_CREATOR_ROOT` to
the reviewed checkouts. No external account or publishing credential is used.
The normal Creator unit/browser suite and existing artist handoff remain
regression checks. Physical Safari/VoiceOver and compatible live releases at both
approved origins remain separate acceptance gates. No Pages release, OAuth
change, publishing scope, automatic upload or synchronization is performed.

## Assistant-producer audio requirements — owner direction, 14 November 2026

The primary [Companion use-case record](https://github.com/Loptr-Lab/pixie-ecosystem-guide/blob/docs/assistant-producer-use-case/apps/companion/review/ASSISTANT_PRODUCER_USE_CASE.md)
owns the intended journey: PIXIE walks the owner through a producer's directions
while the owner uses GarageBand on iPad/iPhone and the producer uses Logic on a
Mac. This section records supporting audio requirements, not a second app or
use-case authority. The owner does not need to operate a Mac for their side.

Reuse Creator OS's local media selection/preview, draft, provenance and reviewed
handoff seams. Required audio work is still missing or unverified:

- A take/reference identity and selection contract preserving original audio,
  versions and attribution. Existing Companion context messages do not carry
  arbitrary audio; extend only through an explicitly reviewed contract.
- Vocal pitch analysis against an intended melody/reference, timing comparison,
  confidence and limitations. Loudness, band balance and clipping hints cannot
  substitute for performance assessment. Real-time versus after-take analysis
  remains to be specified; this record chooses neither.
- A device-tested iPad/iPhone audio workflow alongside GarageBand, including
  permissions, interrupted work, readable/accessible feedback and deliberate
  review before saving or sharing. No microphone/DAW-control access is established.
- Verified exchange with the producer's Logic workflow and preservation of source
  takes/local edits. Do not assume desktop plugin settings, MIDI or editable
  project structure survive an untested round trip.

[Draft PR #64](https://github.com/ibloud/pixie-creator-os/pull/64) provides a possible
macOS measurement/DSP component. It does not deliver the mobile assistant,
vocal-pitch/timing feedback, recording or GarageBand/Logic control. Its setup
installs a vendor-neutral local stdio server without desktop AI-client registration.
PIXIE remains the assistant and OpenAI is preferred; no app/provider connection
is claimed until its permissions and behavior are tested.
The draft must not be presented as the owner's usable iPad/iPhone workflow.

Document implementation choices against these requirements before expanding the
runtime. This documentation adds no native wrapper, cloud service, model, audio
upload, project database, synchronization, publishing or new identity authority.
Use synthetic repository fixtures; private recordings/instructions stay private.
No merge, deployment or release is authorized by these requirements.

## Clearance enforcement inventory — review 15 November 2026

Owner requirement: creator-controlled media preparation and reviewed sharing must
retain attribution and permissions. Uncleared samples, disputed licences, missing
permissions or incomplete attribution must block any external sharing action that
requires those clearances. Proposed checks are not implemented enforcement.

| Check | Current owning source / evidence | Status and limit |
| --- | --- | --- |
| Self-declared right to share | creator-model.js review; tests/creator.test.js rejects rights:false | Implemented boolean gate, not source/licence verification. A true checkbox cannot establish sample clearance. |
| Current preview and explicit confirmation | review/confirm/requireConfirmed; edits/import invalidate review | Implemented revision gate; existing creator tests exercise fresh review and invalidation. Does not resolve disputed rights. |
| Source/credits/accessibility text | Prepare form, export and sharingText | Informational creator-supplied fields. Completeness and the truth of attribution are not independently verified. |
| Sample/composition/master permissions and disputed licences | No verified clearance-state contract/test found in the inspected default artist workflow | Required, not implemented. Do not claim automatic rights approval or lawful publication from existing flags. |
| Manual handoffs and public links | creator.js copy/download/service actions; self-reported publication records | No connected publisher or automatic upload. A manual action can still expose uncleared work, so its availability needs the required gate. |

External sharing requiring verified clearance is a release blocker until the
app can represent unresolved/disputed/missing permissions and attribution and
executable negative tests demonstrate refusal at every applicable handoff. A
visible blocked/unavailable state is required where enforcement is absent; a
warning or checkbox alone must not be described as enforcement. The owner authorized the visible sharing block for this review.
Do not infer clearance from a public source, analysis, transformation, stem split,
AI suggestion or imported Standard.site reference. Keep private drafts and
originals recoverable while a share is held; build no parallel rights registry.

The separate real Charlie J services concept in 50 Ways is unapproved and
non-operational. Fictional Charlie/NIGHT BUS in Creator OS are design material,
not endorsement, likeness permission or an agreed producer engagement. Johnson's
pre-hire lessons likewise create no contract; Companion's project assistance
follows separately agreed scope. Existing cross-project identities remain distinct.

### Visible hold implemented on the review branch

External sharing is now visibly unavailable pending clearance verification.
`externalSharingStatus` has no UI or imported-field bypass; the shared
`requireExternalSharing` guard refuses even a self-declared, reviewed and locally
confirmed draft. The existing public text/accessibility copy, sharing-text/media
download and destination handoff controls are disabled/blocked in the artist
workflow, including forced event invocation. Editing, media preview, private draft
backup/import, local review and the existing private Companion return remain.
This is an unavailable gate, not a clearance verifier. No registry or automated
rights decision was added. Manually recorded links remain self-reported history.
Other research/tool surfaces retain their own existing contracts; this change does
not claim universal enforcement throughout every prototype. Synthetic unit/browser
negative tests must pass before treating this artist-workflow block as verified.

## Johnson to DAW to PIXIE

**Today.** Johnson plays rule-based sketches and exports text. PIXIE can preview
selected local media and save a private draft without media bytes. The Johnson test branch exports a synthetic WAV pair
and manifest. In [Creator session](../session.html), choose **Bring back a revised mix** to approve local audio and a change note. Review and confirm to save session JSON. Keep the mix and its rights records separately. Physical DAW acceptance is pending.

A producer configures Johnson for potential collaborators and learners. Approved
song references and production explanations lead to original A/B exercises and
a brief. Johnson cannot book a producer, grant reuse rights or speak for an
artist. No Ren involvement or endorsement is implied. Exclude his recordings from tests. Whenever a PIXIE project or handoff references Ren's (or another artist's) work, keep the creator and applicable recording/composition/image/photography rights holders credited with the authorized source link; all third-party rights remain reserved. The linked educational demo is independent and noncommercial, not a blanket fair-use clearance or a commercial license. See [Johnson's identity and rights record](https://github.com/ibloud/tarantula-clone-hero/blob/main/docs/JOHNSON.md) and [lesson rights policy](https://github.com/ibloud/tarantula-clone-hero/blob/main/docs/ETHICAL_MUSIC_LESSONS.md). Do not extract protected media or carry this image into paid deliverables, marketing, voice replication or new sync without separate verified authorization; keep rights review and creator-selected private data separate.

The DAW owns the editable session, recordings and mix. The producer uses Logic
Pro on Mac and the learner uses GarageBand on iPad as reference setups. Both
use manual file import and mix export. Neither Johnson nor PIXIE controls the
timeline in v1.

PIXIE is Loptr Lab’s private creative companion. It keeps the creator’s brief,
project history, rights and decisions. Import only what the creator selects
and approves. Private notes and work in progress never return automatically
to Johnson. Producer access still requires separate agreement.

### Try both products

Use the paired review builds from [Johnson #10](https://github.com/ibloud/tarantula-clone-hero/pull/10)
and [PIXIE #75](https://github.com/ibloud/pixie-creator-os/pull/75). These instructions
cover the test branches. The public sites may lack these controls.

1. **Compare in Johnson.** Open `tutor.html#groove-panel` and expand **DAW test**.
   Read the comparison or play straight A and delayed B. Download and extract
   `Johnson-groove.zip` in Finder or Files. Keep the four files together.
   This fixed exercise excludes your answers and any personal brief.
2. **Edit in your DAW.** Start a 120 BPM, 4/4 project. In Logic Pro on Mac,
   drag the WAVs from Finder onto separate audio tracks. In GarageBand on
   iPad, set the song section to at least four bars and use Loop Browser →
   Files to drag each WAV into Tracks. Start both at bar 1. Solo one at a
   time. Both end at bar 5. Only B’s offbeat hats move later, by 40 ms.
   Try fading B out over the last bar. Mute A and bounce or export the song
   as a new audio file. Keep the editable project and original WAVs.
3. **Return privately in PIXIE.** Open `session.html`. Back up an existing
   session first. Choose **Bring back a revised mix**, select the new audio
   and write “I faded B out over the final bar.” **Cancel** leaves the
   session unchanged. **Approve mix and note** replaces its audio and note
   and selects the note for export. Listen in the local player and check
   the note. If the file fails, try a PCM WAV export.
4. **Keep your work.** Choose **Review session**, inspect the exact record,
   then **Confirm this record** and **Download session JSON** before reloading.
   Uncheck note inclusion before review to omit the sentence. Later, use
   **Return to an exported session**, select that session JSON and reselect
   the audio separately. Review again after changes or import.

Johnson’s `manifest.json` describes the original exercise. PIXIE’s session
JSON restores session details and the included note. It contains no audio,
filename or path. Keep the brief, rights evidence and mix separately. Session
approval grants no sharing permission. The artist workflow sharing hold remains.

### Help develop the handoff

Read [PIXIE contribution guidance](../CONTRIBUTING.md) and the Johnson README.
Check both linked PRs and existing issues before proposing a small change.
Agree scope, time, credit, visibility and exit terms first. Reviews are voluntary
and unpaid.

For a fresh local test, run these commands from one parent directory with Git
and Python 3. Run the two server commands in separate terminals from that directory. Stop each with Ctrl+C.

```sh
git clone --branch test/synthetic-groove https://github.com/ibloud/tarantula-clone-hero.git
git clone --branch test/synthetic-groove https://github.com/ibloud/pixie-creator-os.git
python3 -m http.server 18120 --bind 127.0.0.1 --directory tarantula-clone-hero
python3 -m http.server 18121 --bind 127.0.0.1 --directory pixie-creator-os
```

Open [Johnson locally](http://127.0.0.1:18120/tutor.html#groove-panel)
and [PIXIE locally](http://127.0.0.1:18121/session.html)
on the same computer. For iPad testing use a tester-accessible review build.
Localhost on iPad points to the iPad itself.

| Where to help | Suggested first check | Run from that repo with Node 24 |
| --- | --- | --- |
| Johnson • `groove.js` | Check ZIP entries and alignment against the manifest | `node --test tests/*.test.js` |
| PIXIE • `session.js` and `session-model.js` | Test that Cancel and malformed audio preserve an existing note and mix | `node --test tests/session.test.js tests/creator.test.js` |

Report on the relevant PR or issue with the tested commit, device, OS, browser,
DAW and input method, exact steps, expected and observed results, and anything
untested. For example, report the bar where drift begins or the control whose
state VoiceOver misses. Use synthetic examples only. Omit private files, notes,
paths and account details. Link paired changes, include regression checks and
leave physical acceptance to human testers.

### Portable test folder

Keep both WAVs, readable `brief.txt` and `manifest.json` together through every
transfer. Render both WAVs at the same sample rate and frame count from the
same bar boundary, preserving leading silence. In the brief, state the goal,
what stayed fixed, what changed and what the listener should compare. For
example, “Which groove leaves more room for the melody? Only the offbeat
hi-hat timing changes.”

Shared manifest fields apply to both files in this synthetic example. Record
different sources, credits, methods or restrictions per variant if they differ.

```json
{
  "version": 1,
  "bpm": 120,
  "meter": "4/4",
  "startBar": 1,
  "source": "Original synthesized tones and noise",
  "credit": "Pilot exercise author",
  "allowedUse": "Private alignment test only",
  "generationMethod": "Rule-based synthesis",
  "files": [
    { "variant": "A", "file": "A.wav" },
    { "variant": "B", "file": "B.wav" }
  ]
}
```

Use the actual agreed credit and check source evidence before use. Missing or
disputed permission stops reuse. MIDI may later add editable notes alongside
the WAVs. It cannot preserve the rendered sound on its own.

### Acceptance for the synthetic pilot

1. Generate four bars of synthetic audio only. Keep tempo, melody, sounds and
   levels fixed. Delay only the offbeat hats in B. Check the manifest against
   both files and the written comparison.
2. In each reference DAW set 120 BPM and 4/4. Import onto separate tracks at
   bar 1 without stretching or trimming. Alternate solo playback against the
   click. Both downbeats and melody onsets must stay aligned through the last
   bar, with both regions ending at bar 5. Reject drift or a clipped pickup.
3. Revise B in the DAW and export a mix. In PIXIE select and approve only
   that mix and one sentence such as “I moved the hats closer to the beat.”
   Preview the mix and verify the note in the private project. Cancel once
   to check nothing transfers. Keep the audio separately from draft JSON.
4. Verify edits and imports invalidate review. Require fresh rights review,
   preview and explicit confirmation. Even after confirmation, external copy,
   sharing downloads and destination handoffs must remain blocked under the
   [sharing hold](#visible-hold-implemented-on-the-review-branch).
   A manifest cannot clear rights or bypass consent.
5. Complete comparison, stop/replay, export, selection, cancel and review by
   keyboard with visible, logical focus and no traps. With VoiceOver, identify
   A/B, read the written difference, hear names, roles, states, progress,
   failures and recovery actions without relying on color or sound alone.
   Fix accessibility defects in code. Human testers own physical iPad Safari,
   VoiceOver, Files/provider and GarageBand checks after merge. Record device,
   versions and results. Leave these unverified until reported. Missing device
   access alone does not block merge.

### Follow-up order

1. Prove the existing synthetic WAV pair and manifest as a technical transport test, not as the default production source.
2. For actual production, inspect one specific, suitable, rights-vetted Citizen DJ sample or creator-authorized original before synthesizing a missing sound. Record the item URL, creator, item-level terms, evidence for the intended use and exact credit before including it.
3. Optionally test Suno for an original private audition only after reviewing upload terms, authority to upload each input and rights for the intended output. No library scraping or third-party stream extraction; preserve any future sync and commercial holds.

Keep accounts disconnected. Defer AUv3 and direct DAW control until the file
workflow proves useful.

## Independent Partnership — artist-to-producer audition (29 December 2026)

**Worked example, not an installed integration or an artist engagement.** [Safe Harbor composition and rhythm-review PR](https://github.com/Loptr-Lab/training/pull/122) preserves a seven-track original 100 BPM MIDI session, sample-free 69-second audition, simplified four-bar MusicXML and accessible preview/score. It demonstrates a founder-authored creative brief and original lyrics being translated into an editable, reviewable production direction. Lyrics and private takes remain private. No celebrity likeness, borrowed master, or external artist participation is assumed.

1. **Artist/client owns intention:** select an original lyric, melody, mood, media/use, desired cue duration, non-negotiables, deliverable and budget. PIXIE records the selected brief and permission state locally, preserves the original and provides a short explanation and opt-out. No access to intimate communications or performer health data.
2. **Creator OS owns private working context:** record version IDs, original author, MIDI/score, source and rights, which asset may leave the device, exact producer instruction, budget and clearance status. Use existing reviewed manual handoff; retain draft JSON and files separately. The DAW owns the editable music and recordings.
3. **Johnson helps teach/produce:** identify one musical change, create a neutral A/B exercise or source sketch, explain the measured change and send back a concise result plus original. The actual producer remains a person responsible for their own craft and agreed scope. No autonomous booking, voice cloning, DAW control or automatic sharing.
4. **Optional provider audition:** the owner authorized a sample-free rendition of the same source for Suno's free-plan v6-mini Cover. Two instrumental versions were shown as 2:35 and 2:45; two with the owner's exact lyric words were shown as 1:28 and 1:17. These are metadata, not verified performance, tempo or improved quality. Record prompts, input and version, method, rights, duration and listening observations separately. Compare clarity, lyric omissions/repetitions, pronunciation, arrangement, tempo and cue fit before spending any more credits. [Free-plan output is noncommercial](https://help.suno.com/en/articles/9601601); no paid release, redistribution or commercial sync based on these takes.
5. **Human review and collaboration:** the artist receives the smallest useful, explicitly optional example (the same principle as the [independent legal-literacy gift](https://ceo.loptrlab.com/legal-rights/#15-for-5-legal-literacy)). A producer may accept, refine, politely decline, or quote a paid scope. Offer a short conversation or a written review, whichever is comfortable. Respect creative differences, give each party a way to stop, and pay agreed professional work; do not make friendship, disclosure or emotional availability a condition of production.
6. **Listener experience:** free timed or untimed rhythm preview before an optional source download. No score gate, tracking, demand for money or emotional labor. A future separately cleared master plus chart may be tested at $1.99 against the market; current draft and free-plan auditions are not monetizable. No checkout or royalties are implemented.

**Acceptance:** the artist can identify exactly what changed and what remains unknown, reopen the original editable version, reject a candidate without losing the original, specify a paid or unpaid feedback scope, and retain exclusive control over the next handoff. Keep the existing external sharing hold and every prior rights/consent gate. This is a design and documentation result, not evidence of live integration, agency agreement, endorsement, clinical benefit or technical listening acceptance.


## Compose a local score (pilot)

My Studio now offers a short MusicXML pitch editor, optional reference tone, and revised local copy. Source and rights stay with the artist; no automatic project or publishing handoff. Keep full MIDI and recorded mix separate pending producer review. See [composition and native Files handoff](score-handoff.md) for supported formats, review asks and limitations. The native adapter needs physical-device acceptance.
