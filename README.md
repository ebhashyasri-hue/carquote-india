# CarQuote India

A full-stack, multi-brand automotive quotation marketplace that brings vehicle discovery, dealership offers, negotiation and test-drive scheduling into a single pre-purchase workflow.

Car buyers can compare itemised on-road quotations before visiting a showroom. Dealerships manage their own inventory, incoming leads, quotation revisions and appointments through an independent business portal.

## Overview

The platform models two distinct roles: customers and dealerships. The public experience combines a dark automotive interface, an automatically looping multi-brand cinematic montage, vehicle photography, catalogue filters and location-based dealer discovery. Authenticated activity persists in a relational database.

**Catalogue:** 26 catalogue vehicles across 10 manufacturers, including hatchbacks, sedans, SUVs, pickups, MPVs and electric or hybrid powertrains. Five concept or unverified international models are browse-only. Prices and dealership records in the local seed dataset are illustrative, not live offers.

## Features

| Customer | Dealership |
| --- | --- |
| Browse, search, filter and compare up to four vehicles | Register and sign in through a separate portal |
| Save vehicles, configurations and comparisons | Maintain model, variant, colour, stock and delivery estimates |
| Discover dealerships by location | Review incoming requests and optional customer notes |
| Request quotations from selected or all matching dealerships | Create, revise or decline offers and requests |
| Compare, negotiate, accept or decline individual offers | Respond to messages and counteroffers |
| Book or cancel test drives | Publish appointment slots and manage reservations |
| Download finalized quotation PDFs | Track accepted offers and demand by vehicle |

Guest users can explore and compare freely. Saving activity or initiating a transaction requires customer authentication. A dedicated sign-in route preserves the intended action; transactional submissions still require confirmation. Customer and dealer permissions are enforced independently by the server. Dealership registration is direct, with validated account details and unique email addresses; it does not establish manufacturer authorization. Model-specific dealership links preserve variant, colour and transmission. Appointment selection is scoped to the model and date; the general dealership directory retains full inventory. Test drives are reserved at model level and can retain trim and colour preferences.

## Project Demonstration

[![Watch CarQuote India Demo](docs/screenshots/homepage.jpg)](docs/demo/CarQuote-Demo-Final.mp4)

**[Watch the full application demonstration (2 min 24 sec)](docs/demo/CarQuote-Demo-Final.mp4)**

The demonstration covers vehicle discovery, car comparison, dealership quotation requests, dealer responses, price negotiation, counteroffers, PDF quotation generation, and test-drive booking.

All transactions, customer accounts, dealership records, and prices shown are fictional demonstration data. Third-party media attribution is documented in [MEDIA_CREDITS.md](MEDIA_CREDITS.md).


## Application Showcase

### Homepage

![CarQuote Homepage](docs/screenshots/homepage.jpg)

### Vehicle Discovery and Comparison

| Vehicle Catalogue | Vehicle Details |
| --- | --- |
| ![Vehicle Catalogue](docs/screenshots/catalogue.webp) | ![Vehicle Details](docs/screenshots/vehicle-details.webp) |

![Four-Car Comparison](docs/screenshots/comparison.webp)

### Customer and Dealer Portals

| Customer Dashboard | Dealer Dashboard |
| --- | --- |
| ![Customer Dashboard](docs/screenshots/customer-dashboard.webp) | ![Dealer Dashboard](docs/screenshots/dealer-dashboard.webp) |

### Dealership Quotations

![Itemized Quotation](docs/screenshots/quotation.webp)

### Negotiation and Counteroffers

![Negotiation Interface](docs/screenshots/negotiation.webp)

### Test-Drive Scheduling

![Test Drive Booking](docs/screenshots/test-drive.webp)

All screenshots demonstrate the application running locally with fictional customer accounts, dealership records, and prices.

Third-party media retain their applicable licenses. See [Media Credits](MEDIA_CREDITS.md) for creator attribution, source links, licensing terms, and modifications.


## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | Semantic HTML, responsive CSS, native JavaScript, hash-based navigation |
| Backend | Node.js HTTP server, JSON REST API |
| Database | SQLite through `node:sqlite`, foreign keys, transactions, unique indexes |
| Authentication | Salted scrypt password hashing, cookie sessions, optional Google OAuth with PKCE |
| Maps | OpenStreetMap and Nominatim for interactive location discovery |
| Notifications | Persistent in-app notifications, optional Resend email |
| Documents | Server-generated quotation PDF |
| Testing | Node.js test runner, HTTP integration tests, view-template tests |
| CI | GitHub Actions |

The dependency-free local architecture keeps setup reproducible and avoids requiring a separate database server or frontend build service.

## System architecture

```mermaid
flowchart TD
    UI[Public site and role-specific portals] -->|HTTP / JSON| API[Node.js REST API]
    API --> AUTH[Session authentication and authorization]
    API --> DB[(SQLite)]
    API --> PDF[Quotation PDF generator]
    API --> OUT[Notification outbox]
    AUTH --> GOOGLE[Optional Google OAuth]
    OUT --> EMAIL[Optional email provider]
    UI --> GEO[OpenStreetMap / Nominatim]
```

Quotation requests are matched against dealer inventory by city, model, variant, colour and transmission. Recipients are persisted so only invited dealerships can respond. Initial requests contain vehicle preferences and optional notes, not customer-entered prices. Dealers can decline an unanswered request without affecting other recipients. Customers can decline a single offer or accept its current revision. Offers are versioned, itemised totals are calculated on the server, and acceptance records a snapshot of the selected revision. An indexed booking constraint prevents simultaneous reservations of the same slot.

### Database relationships

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : authenticates
    USERS ||--o{ SAVED : owns
    USERS ||--o{ INVENTORY : manages
    CARS ||--o{ INVENTORY : listed_as
    USERS ||--o{ REQUESTS : creates
    CARS ||--o{ REQUESTS : requested
    REQUESTS ||--o{ RECIPIENTS : targets
    USERS ||--o{ RECIPIENTS : receives
    REQUESTS ||--o{ QUOTES : receives
    USERS ||--o{ QUOTES : submits
    QUOTES ||--o{ QUOTE_HISTORY : revisions
    QUOTES ||--o{ MESSAGES : discussion
    QUOTES ||--o{ COUNTERS : counteroffers
    USERS ||--o{ SLOTS : publishes
    CARS ||--o{ SLOTS : scheduled_for
    SLOTS ||--o{ BOOKINGS : reserved_as
    USERS ||--o{ BOOKINGS : books
    USERS ||--o{ NOTIFICATIONS : receives
```

## Getting started

**Prerequisite:** Node.js 22.13 or newer. The application has no external npm runtime dependencies.

```bash
npm ci
npm start
```

Open **http://localhost:3000**. SQLite initializes `data/carquote.sqlite` automatically. On Windows PowerShell, use `npm.cmd ci` and `npm.cmd start` if script execution is restricted.

The repository includes all 26 vehicle photographs, a 25.6-second silent HD homepage film and its poster. No separate media download or provider credentials are needed. See [media credits](MEDIA_CREDITS.md) for exact source, creator, license and editing information.

### Local test accounts

These accounts are available only in local demonstration mode. The shared test password is `DemoDrive!2026`.

| Role | Email | Entry point |
| --- | --- | --- |
| Customer | `buyer@carquote.demo` | Login |
| Dealer | `deccan@carquote.demo` | Dealers → Dealer login |
| Second dealer | `metro@carquote.demo` | Dealers → Dealer login |
| Tata dealer | `tatacity@carquote.demo` | Dealers → Dealer login |

The sample customer starts with a Kia quotation request and two competing offers. Use separate browser profiles to test customer and dealer sessions at the same time.

### Environment configuration

Copy `.env.example` to `.env` when enabling optional services. The core application runs without an environment file.

| Variable | Purpose |
| --- | --- |
| `PORT`, `HOST`, `APP_URL` | Local server and canonical origin |
| `DEMO_MODE` | Enable local sample accounts (`1`); use `0` for a fresh non-demo database |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth web client |
| `RESEND_API_KEY`, `EMAIL_FROM` | Transactional email and password recovery |

See [Google OAuth configuration](docs/GOOGLE_OAUTH.md) for the callback URL and setup steps. Google sign-in is shown only when configured. Email/password login remains available independently. Environment files, private credentials and local databases are excluded from version control. Keep downloaded credentials outside the repository. Review staged changes and history before pushing.

## Vehicle media

Each active model includes an exterior photograph. Paint, trim and transmission selections remain configurable preferences; the picture may show a different colour or market trim. Multi-angle, trim-specific photography and 360° imagery are not included in this release. The Grand Vitara image is a lower-resolution fallback. See [media credits](MEDIA_CREDITS.md) for the selected assets and [upgrade notes](docs/UPGRADE.md) for existing databases.

## REST API

All protected endpoints enforce account role and resource ownership on the server. Representative routes:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/cars?city=Hyderabad` | Catalogue and local dealer counts |
| GET | `/api/dealers?city=Hyderabad&car=1` | Matching dealership listings |
| GET | `/api/dealers/:id?car=27` | Model-scoped inventory and future appointment slots (omit `car` for full profile) |
| GET | `/api/vehicle-configs?car=1&city=Hyderabad` | Inventory configurations |
| POST | `/api/register`, `/api/login` | Account registration and authentication |
| GET / POST / DELETE | `/api/saved` | Persistent personal activity |
| GET / POST | `/api/inventory` | Dealer inventory |
| GET / POST | `/api/requests` | Quotation requests and recipient matching |
| POST | `/api/requests/:id/quotes` | Submit or revise an offer |
| GET / POST | `/api/quotes/:id/messages` | Negotiation messages |
| GET / POST / PATCH | `/api/quotes/:id/counters` | Counteroffer workflow |
| PATCH | `/api/requests/:id` | Accept/decline an offer, cancel a request or decline an unanswered request (dealer) |
| GET | `/api/quotes/:id/pdf` | Final quotation document |
| GET / POST | `/api/slots` | Dealer appointment slots |
| GET / POST | `/api/bookings` | Test-drive reservations |
| GET / PATCH | `/api/notifications` | In-app notifications |

## Security and data integrity

- Passwords are salted and hashed with scrypt, rather than stored in plaintext.
- Session tokens are randomly generated, hashed at rest and delivered in HttpOnly, SameSite cookies. Secure cookies are used for configured HTTPS or non-local non-demo hosting.
- Role-based access checks, resource ownership checks, server-side validation, origin checks, security headers and rate limits protect core workflows.
- SQL statements use bound parameters. Transactions preserve offer acceptance and booking consistency.
- Google OAuth uses state validation, PKCE and verified account identities. Booking submissions validate the selected vehicle and dealership against the reserved slot.

This project has not undergone an independent production security audit. A public instance requires HTTPS, securely configured provider credentials, non-demo accounts, licensed assets, verified market data, independent dealership verification, abuse controls and persistent database backups. This release is intended for local portfolio use.

## Testing and CI

```bash
npm run build
npm test
```

The build command validates JavaScript syntax. Tests exercise actual HTTP requests against isolated databases, role and ownership boundaries, persistent saved activity, inventory matching, quotation revision and acceptance, negotiation, test-drive conflicts, model-scoped scheduling, persisted booking preferences, OAuth callback behavior with simulated provider responses, PDF generation, catalogue migration and frontend template rendering. The GitHub Actions workflow runs installation, syntax validation and tests on pushes and pull requests.

See [TESTING.md](TESTING.md) for manual browser and provider acceptance checks. Actual provider credentials are not required. CI also checks that the bundled media are served successfully.

## Project structure

```text
carquote/
├── public/                 # HTML, CSS, JavaScript and local media
├── src/
│   ├── db.mjs              # Schema, seed data and migrations
│   ├── server.mjs          # HTTP API and application workflows
│   ├── integrations.mjs    # Optional provider transports
│   └── pdf.mjs             # Quotation PDF generation
├── tests/                 # Automated verification
├── docs/                  # Configuration and upgrade documentation
├── MEDIA_CREDITS.md        # Per-asset source and license information
├── .github/workflows/ci.yml
├── .env.example
└── package.json
```

## What I Learned

CarQuote India started with a real-world problem and became an opportunity to explore full-stack development through hands-on, project-based learning.

Throughout this project, I gained practical exposure to:

- **Full-Stack Architecture:** Understanding how the frontend, backend, database, and APIs work together to create a functional application.
- **REST APIs:** Learning about endpoints, HTTP methods, request-response cycles, and communication between different application components.
- **Database Management:** Understanding relational databases, data persistence, table relationships, and database migrations.
- **Authentication and Security:** Exploring password hashing, session management, role-based access control, and secure handling of credentials.
- **UI/UX Design:** Translating user requirements into intuitive interfaces while maintaining visual consistency and usability.
- **Business Logic and Workflows:** Designing customer and dealer interactions, quotation management, price negotiations, and test-drive booking systems.
- **Testing and Debugging:** Identifying bugs, testing end-to-end workflows, validating edge cases, and understanding the importance of regression testing.
- **Version Control and CI/CD:** Learning Git, GitHub, repository management, automated testing pipelines, and continuous integration.
- **Media Licensing and Copyright:** Understanding Creative Commons licenses, attribution requirements, and responsible use of third-party digital assets.

Beyond the technical concepts, this project taught me the importance of breaking complex problems into manageable components, thinking from a user's perspective, and making informed decisions throughout the software development lifecycle.

Most importantly, it showed me that building software is not just about writing code — it is about understanding problems, designing solutions, and bringing different technologies together to create something meaningful.


## Roadmap

- Authentic 360-degree vehicle sequences and verified trim-specific colour photographs.
- Verified Indian-market specifications, current prices and authorized dealership onboarding.
- Live validation of external authentication, email and map services.
- Full browser end-to-end coverage and production deployment with an independent security review.

## Attribution and licensing

CarQuote is an independent portfolio implementation and is not endorsed by the vehicle manufacturers. Manufacturer trademarks and third-party media retain their respective ownership. The bundled media are distributed under their individual Creative Commons terms documented in [MEDIA_CREDITS.md](MEDIA_CREDITS.md). The source-based audit was supplied with the project; it is not an independent legal clearance of incidental rights. No endorsement or vehicle availability is implied by homepage footage. The application source code is separate from the media licenses; no open-source code license has been selected.
