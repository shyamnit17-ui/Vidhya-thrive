# Vidhya Thrive

An educational web application for JEE and NEET aspirants — built for conceptual clarity, structured practice, and calm exam readiness.

> **Current Phase:** Phase 3 — Topic Quizzes (`v0.1.0`) — responsive landing page, sample-data learning flow, and client-side sample MCQ quizzes for two topics. Backend, database, and authentication are not implemented yet.

## Tech Stack

- **Frontend Framework:** React 19 (`^19.0.0`)
- **Build Tool:** Vite 6 (`^6.3.0`)
- **Language:** JavaScript (ES Modules)
- **Styling:** Tailwind CSS v4 (`^4.1.0`, via `@tailwindcss/vite`)
- **Routing:** React Router v7 (`^7.5.0`)
- **Icons:** Lightweight inline SVG components (no third-party icon library)
- **Fonts:** `Plus Jakarta Sans` and `Inter` (loaded via Google Fonts)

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
  - Minimal `fetch` wrapper in `src/services/apiClient.js` configured via `VITE_API_BASE_URL` (no backend endpoints wired yet).
  - Shared UI state context in `src/context/AppContext.jsx` (persists `selectedTrack` as `jee` or `neet` in `localStorage` with storage error handling, defaults to `jee`, and syncs from Biology/Maths URLs).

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

## Available Commands

### Frontend
| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server on port `5173` |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

### Backend
No backend service is present yet. Backend commands will be documented here once backend development begins.

## Environment Variables

Use `.env.example` as a reference. Never commit `.env` files, credentials, or secrets.

| Variable | Purpose | Placeholder / Example |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL for the future Vidhya Thrive backend API (used by `src/services/apiClient.js`) | `http://localhost:5000/api` |

## API Endpoints

No backend API endpoints are implemented yet. Endpoints will be documented here as they are built.

## Known Limitations & Pending Features

### Known Limitations
- Frontend only — no backend server, database, or live data persistence is connected.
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
