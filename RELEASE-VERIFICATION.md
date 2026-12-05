# Release 4.1.0 verification

## Scope

This release updates the 4.0.0 application with audited media, a 26-model active catalogue and public-repository documentation. Authentication, quotation, negotiation, appointment, PDF and navigation behavior is unchanged for retained models. Stylesheet, index, PDF generator, provider integration and GitHub Actions workflow are byte-identical to the base release. The only server route changes hide retired models in active dealer inventory and slot lists. Frontend changes disable unavailable colour-specific photos and update the existing privacy/media information link.

## Checks performed

- Node.js 22.16: `npm ci`, JavaScript syntax checks and all 26 automated tests passed (including nested integration subtests). The test suite now checks exact media inventory and credits, retired-model migration and the live view-template behavior of the updated catalogue.
- A separate live API exercise created a genuine 4.0.0 database, including a Verna request, offer, chat, saved vehicle, booking and authenticated sessions. The 4.1.0 upgrade kept these rows, retained existing inventory and preserved all other vehicle IDs, prices, colours and variants. Foreign-key check returned no violations. New transactions for retired vehicles were refused.
- All 26 exterior photographs were decoded and inspected as a contact sheet. The release contains 27 WebP files (including the poster) and one 1920 × 1080 H.264 MP4, 25.6 seconds at 30 fps. FFmpeg decoded the full video without errors; ffprobe reported one video stream and no audio stream. All media are new replacements; no original press-kit assets are bundled.
- Per-asset source links, creator names, licenses, transformation details and audit limitations are in `MEDIA_CREDITS.md`. The same information is accessible from the site's Privacy & media page. The supplied audit is the basis for licensing decisions; no independent online re-verification was possible.
- GitHub-ready repository checked by staging from a fresh directory and running the syntax checks and tests on the staged files. The allowlist includes the audited assets; secrets, local databases, raw source ZIPs and unaudited media are excluded. No private data, real provider credentials or Git history are packaged.

## Limitations

Chromium navigation to the local application was blocked by environment policy (`ERR_BLOCKED_BY_ADMINISTRATOR`). API tests and minimal-DOM rendered template checks do not establish live browser layout, animations or video autoplay on every device. Actual external services and market data are not independently verified. This is not an independent production security or legal certification. Some images show international trims; the Grand Vitara is a smaller fallback. One exterior photograph per model is available, so colour selection is a preference rather than a photographic preview. The film includes vehicles not in the active catalogue; attribution remains intact in the files and credits. Source-code licensing is left to the repository owner; the media licenses remain separate.
