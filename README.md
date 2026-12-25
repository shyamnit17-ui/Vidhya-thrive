# Vidhya Thrive

An educational web application for JEE and NEET aspirants — built for conceptual clarity, structured practice, and calm exam readiness.

> **Current Phase:** Phase 5 — MongoDB & Read-Only Content APIs (`v0.1.0`) — Mongoose models (`Subject`, `Chapter`, `Topic`, `Quiz`), idempotent `npm run seed`, and read-only published APIs in `server/`. No auth, scoring, write APIs, or frontend API wiring yet.

## Tech Stack

- **Frontend Framework:** React 19 (`^19.0.0`)
- **Build Tool:** Vite 6 (`^6.3.0`)
- **Language:** JavaScript (ES Modules)
- **Styling:** Tailwind CSS v4 (`^4.1.0`, via `@tailwindcss/vite`)
- **Routing:** React Router v7 (`^7.5.0`)
- **Icons:** Lightweight inline SVG components (no third-party icon library)
- **Fonts:** `Plus Jakarta Sans` and `Inter` (loaded via Google Fonts)
- **Backend Foundation (`server/`):** Express 5 (`^5.1.0`), Mongoose, `cors` (`^2.8.5`), `helmet` (`^8.1.0`), `express-rate-limit` (`^7.5.0`)

## Implemented Features (Phase 1 — Frontend Foundation)

- **Design System:** Semantic color tokens (`brand`, `accent`, `growth`, `canvas`, `surface`, `ink`), typography scale, focus-visible outlines, subtle shadows, light/dark theme overrides (via `@custom-variant dark` and `html.dark`), and `prefers-reduced-motion` support in `src/index.css`. Dark theme follows system preference on first visit, persists in `localStorage` with error handling, and applies before first paint via an inline script in `index.html`.
- **Reusable Components:**
  - `Button` — supports `primary`, `accent`, `secondary`, `ghost`, and `outlineLight` variants across `sm`, `md`, and `lg` sizes, rendering as `<button>`, React Router `<Link>`, or `<a>`.
  - `Navbar` — sticky scroll-aware header with active section highlighting, accessible theme toggle in desktop navbar and mobile header (`useTheme`), accessible mobile menu drawer (`aria-expanded`, closes on route change and `Escape`), and skip-to-content support via `MainLayout`.
  - `Footer` — responsive 4-column layout with navigation links, exam track switcher links, contact link, and dynamic copyright year.
  - `Container`, `SectionHeading`, `BrandLogo`, and `Icon`.
- **Responsive Landing Page (`/`):**
  - **Hero Section** — headline, CTAs, feature highlights, and an interactive **JEE / NEET Exam Blueprint** preview card powered by `AppContext` (shows Physics, Chemistry, Maths for JEE; Physics, Chemistry, Biology for NEET; and learning loop steps, with no unverified weightage figures).
  - **Features Section** — responsive 1/2/3-column grid highlighting platform workflows; unbuilt features are labeled `Coming soon`.
  - **About Section** — philosophy, target stages (Class 11, Class 12, Droppers), and core principles.
  - **Call-to-Action Section** — direct inquiry (`mailto:`) and track review links.
- **Routing & Error Handling:**
  - Client-side routing via `BrowserRouter` (`/`, `/subjects`, `/subjects/:subjectId`, `/subjects/:subjectId/chapters/:chapterId`, `/subjects/:subjectId/chapters/:chapterId/topics/:topicId`, and wildcard `*`).
  - Smooth scroll handling for hash links (`/#features`, `/#about`, `/#get-started`) in `MainLayout`.
  - Dedicated **404 Not Found** page (`NotFoundPage`) with shared `Navbar` and `Footer`; invalid subject, chapter, or topic IDs render `NotFoundPage`.
- **Learning Flow (Phase 2 — Sample Content Only):**
  - Linked from **Start Learning** in `Navbar` to `/subjects`.
  - **Subjects (`/subjects`)** — follows the active JEE/NEET selection (`AppContext`) with a track toggle (`Physics`, `Chemistry`, `Maths` for JEE; `Physics`, `Chemistry`, `Biology` for NEET).
  - **Chapter List (`/subjects/:subjectId`)** and **Chapter Overview (`/subjects/:subjectId/chapters/:chapterId`)** — display chapter summary, focus points, and topics.
  - **Topic Revision (`/subjects/:subjectId/chapters/:chapterId/topics/:topicId`)** — renders title, theory paragraphs, formulas, diagram/video placeholders, previous/next topic navigation, and either a `Start Quiz` link (where available) or a disabled `Quiz coming soon` button (plain JSX only, no `dangerouslySetInnerHTML`).
  - All mock content lives in `src/data/learningData.js` (1 chapter per subject, 2 short topics each) and is labeled as **Sample content**.
- **Topic Quizzes (Phase 3 — Sample Client-Side Preview):**
  - Separate quiz data in `src/data/quizData.js` for the first Physics topic (`motion-in-1d`) and first Biology topic (`prokaryotic-eukaryotic-cells`), 3 MCQs each (4 options + explanation). All other topics remain `Quiz coming soon`.
  - Route: `/subjects/:subjectId/chapters/:chapterId/topics/:topicId/quiz` (`TopicQuizPage`); invalid IDs or topics without a quiz render `NotFoundPage`.
  - One question at a time with progress bar, `Previous`/`Next`, answer locking on `Submit Answer` with instant explanation, optional skipping, and `Finish` results view (`Total`, `Attempted`, `Correct`, `Incorrect`, `Unattempted`, full review, `Retry Quiz`, and `Back to Topic`).
  - **Important:** Correct answers and explanations are stored client-side temporarily for preview only and must move server-side before real assessments are enabled.
- **API-Ready Architecture:**
  - Minimal `fetch` wrapper in `src/services/apiClient.js` configured via `VITE_API_BASE_URL` (no backend endpoints wired to the frontend yet).
  - Shared UI state context in `src/context/AppContext.jsx` (persists `selectedTrack` as `jee` or `neet` in `localStorage` with storage error handling, defaults to `jee`, and syncs from Biology/Maths URLs).
- **Express Backend Foundation (Phase 4 — `server/`):**
  - Standalone Node.js ESM Express server in `server/` with `helmet`, CORS restricted to `CLIENT_ORIGIN` (default `http://localhost:5173`), rate limiting (100 req / 15 min), JSON body size limit (`100kb`), JSON 404 handler, and central error handler that hides stack traces.
- **MongoDB & Read-Only APIs (Phase 5 — `server/`):**
  - Connects via `MONGODB_URI` (`src/config/db.js`) and fails with a clear message without revealing the URI.
  - Mongoose models (`Subject`, `Chapter`, `Topic`, `Quiz`) with validation and `published` flag; `correctIndex` and `explanation` use `select: false`.
  - Idempotent `npm run seed` (`src/seed.js`) upserts the existing sample subjects, chapters, topics, and quizzes.
  - Read-only endpoints for published content; quiz endpoint never returns correct answers or explanations.

## Folder Structure

```text
Vidhya-thrive/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
├── .env.example
├── README.md
├── server/
│   ├── package.json
│   ├── package-lock.json
│   ├── .env.example
│   └── src/
│       ├── app.js
│       ├── seed.js
│       ├── server.js
│       ├── config/
│       │   └── db.js
│       ├── middleware/
│       │   ├── errorHandler.js
│       │   └── notFound.js
│       ├── models/
│       │   ├── Chapter.js
│       │   ├── Quiz.js
│       │   ├── Subject.js
│       │   └── Topic.js
│       └── routes/
│           ├── contentRoutes.js
│           └── healthRoutes.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── assets/
    │   └── README.md
    ├── components/
    │   ├── common/
    │   │   ├── Button.jsx
    │   │   ├── Container.jsx
    │   │   ├── Icons.jsx
    │   │   └── SectionHeading.jsx
    │   ├── home/
    │   │   ├── AboutSection.jsx
    │   │   ├── CtaSection.jsx
    │   │   ├── FeaturesSection.jsx
    │   │   └── HeroSection.jsx
    │   └── layout/
    │       ├── Footer.jsx
    │       └── Navbar.jsx
    ├── context/
    │   └── AppContext.jsx
    ├── data/
    │   ├── learningData.js
    │   └── quizData.js
    ├── hooks/
    │   ├── useScrolled.js
    │   └── useTheme.js
    ├── layouts/
    │   └── MainLayout.jsx
    ├── pages/
    │   ├── ChapterListPage.jsx
    │   ├── ChapterOverviewPage.jsx
    │   ├── HomePage.jsx
    │   ├── NotFoundPage.jsx
    │   ├── SubjectsPage.jsx
    │   ├── TopicQuizPage.jsx
    │   └── TopicRevisionPage.jsx
    ├── routes/
    │   └── AppRoutes.jsx
    ├── services/
    │   └── apiClient.js
    └── utils/
        ├── cn.js
        └── constants.js
```

## Installation & Setup

### Prerequisites
- Node.js (verified with `v24.13.0`)
- npm (verified with `11.6.2`)

### Steps
1. Clone the repository and enter the project directory:
   ```bash
   git clone https://github.com/shyamnit17-ui/Vidhya-thrive.git
   cd Vidhya-thrive
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
   > **Windows PowerShell note:** If script execution policy blocks `npm.ps1`, use `npm.cmd` instead (e.g., `npm.cmd install`, `npm.cmd run dev`).
3. *(Optional for future backend integration)* Copy the environment template:
   ```bash
   cp .env.example .env
   ```
   On PowerShell:
   ```powershell
   Copy-Item .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

### Backend (`server/`)
1. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```
   *(Or from the repo root: `npm --prefix server install`; on PowerShell use `npm.cmd`.)*
2. Optional: copy the environment template:
   ```bash
   cp server/.env.example server/.env
   ```
   On PowerShell:
   ```powershell
   Copy-Item server\.env.example server\.env
   ```
3. Start the API server:
   ```bash
   npm run dev   # auto-reloads with node --watch
   # or
   npm start
   ```
   Runs at `http://localhost:5000` by default.

## Available Commands

### Frontend (repo root)
| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server on port `5173` |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

### Backend (`server/`)
| Command | Description |
| --- | --- |
| `npm run dev` | Start the Express API with `node --watch` (loads `server/.env` if present) |
| `npm start` | Start the Express API (loads `server/.env` if present) |
| `npm run seed` | Idempotently upsert sample subjects, chapters, topics, and quizzes into MongoDB |

## Environment Variables

Use `.env.example` and `server/.env.example` as references. Never commit `.env` files, credentials, or secrets.

| File | Variable | Purpose | Placeholder / Example |
| --- | --- | --- | --- |
| `.env` | `VITE_API_BASE_URL` | Base URL for the future frontend API client (`src/services/apiClient.js`) | `http://localhost:5000/api` |
| `server/.env` | `PORT` | Port the Express server listens on | `5000` |
| `server/.env` | `CLIENT_ORIGIN` | Allowed CORS origin for frontend requests | `http://localhost:5173` |
| `server/.env` | `MONGODB_URI` | MongoDB connection string | `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>` |

## API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Returns `{ status: "ok", service: "vidhya-thrive-api", timestamp }` (`200 OK`). Unknown routes return JSON `404`. |
| `GET` | `/api/subjects` | Lists published subjects (optional `?exam=JEE` or `?exam=NEET`). |
| `GET` | `/api/subjects/:subjectSlug/chapters` | Lists published chapters for a published subject. |
| `GET` | `/api/subjects/:subjectSlug/chapters/:chapterSlug` | Returns a published chapter overview and its published topics. |
| `GET` | `/api/subjects/:subjectSlug/chapters/:chapterSlug/topics/:topicSlug` | Returns a published topic with `hasQuiz`, `prevTopic`, and `nextTopic`. |
| `GET` | `/api/subjects/:subjectSlug/chapters/:chapterSlug/topics/:topicSlug/quiz` | Returns published quiz questions/options only (no correct answers or explanations). |

## Known Limitations & Pending Features

### Known Limitations
- Backend (`server/`) currently provides read-only published content/quiz APIs and `GET /api/health`; no auth, server-side quiz scoring, or write APIs exist yet, and the frontend is not wired to the backend yet.
- No authentication, signup, login, or user accounts exist yet.
- The contact CTA uses a static `mailto:` link rather than a backend-connected form.
- Learning pages display mock sample content from `src/data/learningData.js` (1 chapter per subject, 2 topics per chapter) with diagram/video placeholders.
- Sample quizzes (`src/data/quizData.js`) exist only for `motion-in-1d` (Physics) and `prokaryotic-eukaryotic-cells` (Biology); client-side answer checking is temporary and must move server-side later.
- Full practice banks, mock tests, analytics, and quiz persistence are not implemented yet.
- Automated visual browser verification (desktop/tablet/mobile screenshots and live console inspection) has not yet been run because Chrome remote debugging was not enabled in the verification environment.

### Pending Features (Upcoming Phases)
- Additional frontend pages and interactive learning workflows.
- Backend API server and database integration.
- User authentication and role/session management.
- Study modules, daily practice problems (DPPs), revision cycles, and progress tracking.
- Automated testing and linting setup.

## Documentation Policy

`README.md` is updated alongside every development phase to reflect only implemented features, current architecture, accurate setup commands, environment variable placeholders, and known limitations.
