# Verification

## Run

```bash
npm run build
npm test
```

On Windows PowerShell use `npm.cmd run build` and `npm.cmd test` if scripts are restricted. Tests create isolated databases, not the application's personal data directory.

## Coverage

- Customer/dealer registration, separate login roles, access control and resource ownership.
- Catalogue, media serving, matching inventory, saved activity and comparison data.
- Customer request notes, dealer-specific response and decline state, offer isolation, itemised calculations and revisions, messages, counteroffers, acceptance, decline, cancellation and final PDF.
- Model-specific appointment selection, retained configuration, guest login continuation, slot conflicts, appointment transitions and database migration.
- Public and authenticated template rendering, role-specific header/footer/account/mobile menus, absence of intrusive simulation labels, hidden optional sign-in, and retired routes.
- Native montage configuration, reduced-motion handling and media-error fallback; optional Google OAuth redirect and callback with simulated provider responses.

## Limitations

Real-browser coverage is reported separately in [release verification](RELEASE-VERIFICATION.md). Template tests execute the actual view functions with real HTTP data using a minimal DOM stub; they do not verify pixel layout, keyboard events, real browser form submission or video playback. Live Google OAuth, email delivery, external map search and precise Indian market/trim information have not been verified. No external service configuration is required for the core local application. This is not an independent security or production readiness certification.

For final visual acceptance, inspect the customer catalogue and dealer portal at desktop and mobile widths, send one quotation between separate browser profiles, and verify the cinematic loop and vehicle-specific booking interface. Consult the README for local test accounts. Keep private data and unlicensed media out of Git. This release includes an explicit media allowlist and per-asset credits.
