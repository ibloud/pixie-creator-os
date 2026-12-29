# Creator OS · composition handoff (review, 29 December 2026)

## What has been built

My Studio now has an optional **Compose · edit a local score** workbench. It reuses the bounded score model from [Training review #122](https://github.com/Loptr-Lab/training/pull/122), source revision `b8f7417e6c32c44999b3abbf7867f680dff19bdc`. The original four-bar Safe Harbor fixture has been embedded as an exact local JavaScript string so a bundled iPad webview can open it without network access. The mirrored parser/editor remains source-equivalent apart from native-picker and lifecycle controls; compare the pinned source before changing the contract. Keep a single model and reconcile future fixes with both owning repositories, not independent implementations.

Artist: own the musical brief, original notes and permission. PIXIE: preserve creator agency and context. Johnson: explain pitch, rhythm and version comparisons. Creator OS: keep the original media, editable revised MusicXML and source decisions separate; no automatic upload or mutation of the private draft. A producer renders or revises the seven-track MIDI and master using their approved tools. Current local score limits are deliberate: uncompressed, single-part, simple pitched notes/rests, 32 measures, 256 KB, no external declarations or ties/chord notes/transposing parts. This is pitch editing, not full notation/MIDI interchange. Do not treat a successful score save as a publishing/sync license or revised full mix. Private state clears on workspace reset or Companion connection transition; save to Files before closing or changing projects.

## Native iPad development slice, not a release

The existing SwiftUI shell now registers a separate `pixieScoreFiles` WebKit message handler **only for bundled main-frame My Studio**. The browser remains usable without the host. A user-selected document picker import accepts one bounded UTF-8 MusicXML file. A native export stages a temporary copy and requests a user-selected destination; cancel/error is returned separately, with the original file retained. No path, data or score contents appear in logs, credentials or web requests. Native code does not allow generic file browsing, remote requests, signing, Apple Music, sharing, PDS or entitlements. Other bridge capabilities stay unconfigured. There is no assertion native code has compiled or been tested on physical iPad. The JS UI can be tested with a mocked reply handler; this cannot establish native acceptance.

On a Mac with Xcode/XcodeGen: run `python3 scripts/stage-ios-web.py` in the repo root (whitelist public web assets; never include private files), then `cd ios/PIXIE && xcodegen generate`. Select the local Personal Team and test with an iPad. Generated Web/ and .xcodeproj are intentionally ignored. Do not commit signing information. The score path is offline; the existing other web tools may have separate service limitations in WKWebView and are not part of this acceptance claim.

## 15 for 5: what we cannot verify independently

| Candidate reviewer | Bounded ask | Customer/business value and measure |
|---|---|---|
| Apple Accessibility Feedback / developer resources | Identify a supported physical-device Safari/WKWebView, Files and VoiceOver procedure for the four-bar import/edit/export/reopen task; flag the one biggest accessibility risk. No new entitlement or bug claim. | More independent iPad creators; fewer blocked file handoffs and support requests. Measure task completion, elapsed effort, file recovery, VoiceOver labels, keyboard/reflow failures and cancellations. |
| Muse Group (MuseScore Studio / StaffPad) | Open the original/revised four-bar files in an existing product and advise how to preserve pitch spelling, explicit accidentals, rests, durations and harmony during a real import/export. Advise on any native iPad route, its actual cost and constraints. | Lower first-use friction and support burden, more learners capable of becoming informed customers. Measure lossless round-trip success, time to first edit and cost; no claimed sales lift. |
| Local assistive technology testers (Minnesota STAR/State Services for the Blind existing contact; no repeat unsolicited pitch) | Identify a qualified native iPad user for a properly scoped **compensated** test using their usual accessibility settings. Ask for referral first, not unpaid testing; no private records. | One repeatable accessible creative-work task for consumers and trainers; actual task success, error/fatigue feedback and accommodation support. |

No partnership, compensation, endorsement, device test, sales or revenue is assumed. Do not contact parties twice for the same request. Apple feedback uses only the public review example; keep private creative IP and personal health information out. If a response provides no technical path, record it and leave the question open. No external outreach is required to use the browser exercise.

## Reproduction / acceptance

1. Open My Studio → Compose; load the public sample. Select first pitch D5, change to C-flat5, save the revised score to Files.
2. Reload/import the new copy; compare pitches, 19 durations, harmony, original unchanged and titles/credits retained. Try local file rejection for unsupported constructs. Cancel picker and ensure working score remains.
3. Try with no network, with VoiceOver and larger text, switch/alternate input and keyboard. Check focus, labels, contrast, no overflow (320/390/820/1440 CSS px at normal and enlarged text). Native file picker must report cancel, failure and completion honestly.
4. Test cross-app MusicXML re-export in a full editor and compare. Full MIDI import/edit/export is later work, not implied.
5. Only after real-device results, decide if production native App Store work is justified; no upgrade or purchase now.

## Review evidence

Local Chromium 158 ran the actual My Studio route and downloaded/reopened the revised score: 12 editable pitched notes, 19 note/rest durations unchanged, same harmonies and unchanged other pitches, no external requests or artist draft mutation. The explicit native bridge request/cancel contract passed using a browser mock; the mock is not a native picker. Score workbench reflow passed at 320/390/820/1440 CSS px with 20px and 40px creator text. Sample-picker, sharing-hold, draft import and My Apps browser regressions passed. Source Training score section also passed desktop Chromium import/edit/download and reflow at 16px/32px root sizes after label-width correction.

The unsigned simulator build checks use a standard public-repository macOS runner only, skip if repository is private, and require no Apple membership or paid signing. This is a compilation and bundled-file check, not native VoiceOver/Files acceptance. Track the build result separately from this local web evidence.
