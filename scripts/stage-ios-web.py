#!/usr/bin/env python3
"""Build the developer-only bundled web folder from the local Creator OS source."""
from pathlib import Path
from shutil import copy2
import sys

root = Path(__file__).resolve().parent.parent
target = root / "ios/PIXIE/Web"
assets = [
    "index.html", "styles.css", "manifest.webmanifest", "native-bridge.js",
    "interoperability.js", "creator-model.js", "streamplace.js", "creator.js",
    "standard-context.js", "creator-environment.js", "my-apps.js",
    "sample-picker-model.js", "sample-picker.js", "data/citizen-dj-fma.json",
    "score-bridge.js", "data/score-example.js", "ticket-fixture.json",
    "assets/social-preview.jpg", "session.html", "session-model.js", "session.js",
    "digital-jockey.html", "rave.html", "rave-model.js", "rave.js", "tools.html",
    "spotify-controller.js", "storage-router.js", "creator-constitution.js", "constitution-engine.js",
    "story-model.js", "story-engine.js", "story-engine-bridge.js", "source-memory.js",
    "network-intelligence.js", "app.js", "narrative.js", "ink-flow.js", "story-ledger.js",
    "story-router.js", "story-router-ui.js", "tools-control.js",
    "recon/jobs/sweep.js", "recon/atproto/broadcast.js", "recon/atproto/terminate.js",
    "recon/atproto/ghost.js", "recon/atproto/tombstone.js", "recon/recon.js",
    "recon/recon-queue.json", "morgue/index.html", "morgue/app.js", "morgue/model.js",
    "morgue/story.js", "morgue/vendor/ink.js", "morgue/vendor/INKJS-LICENSE.md",
    "morgue/vendor/README.md",
]
# Never package an unrelated file already present in the generated folder.
if target.is_symlink():
    sys.exit("Refusing a symlinked Web output directory.")
if target.exists():
    for item in target.rglob("*"):
        if item.is_symlink() or (item.is_file() and item.relative_to(target).as_posix() not in assets):
            sys.exit("Unexpected Web output entry; move it aside before staging: " + str(item.relative_to(target)))
for asset in assets:
    source = root / asset
    if not source.is_file() or source.is_symlink():
        sys.exit("Missing or invalid public bundle source: " + asset)
    output = target / asset
    output.parent.mkdir(parents=True, exist_ok=True)
    copy2(source, output)
print("Staged", len(assets), "explicit public web assets for the local score pilot.")
