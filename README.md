# Build Full Stack React Web App with Vibe Coding

**WSQ Course Code: TGS-2020505042** · Tertiary Infotech Academy Pte Ltd

Build and deploy **Cook & Bake Academy** — a full-stack React website for a
cooking & bakery school, with a 20-course catalogue, a Neon Postgres database,
a serverless API, authentication and multi-page navigation — by prompting an AI
coding agent, then reading, understanding and correcting what it writes.

The finished app is live at **[cookbake-academy.vercel.app](https://cookbake-academy.vercel.app)**.

**Register for this course:** [WSQ Build Full Stack React Web App with Vibe Coding](https://www.tertiarycourses.com.sg/wsq-build-full-stack-react-web-app-with-vibe-coding.html)

> **Start here → [LEARNER_GUIDE.md](LEARNER_GUIDE.md)**

![Cook & Bake Academy — the course catalogue learners build](cookbake-home.png)

<sub>The finished app, live on Vercel. The catalogue is served from a Neon Postgres database through serverless <code>/api</code> functions; the header carries sign-in and a cart. You reach this in stages — Topic 3 builds the same grid from a local seed array (components, props, lists and keys, search and filtering), and Topics 5 and 6 replace that array with the live database, add accounts and a private dashboard, and deploy it.</sub>

> This course teaches **React, not JavaScript**. It assumes you are already
> comfortable with modern JS — arrow functions, destructuring, `map`/`filter`,
> template literals and `async`/`await`. There is no JavaScript refresher.

---

## The stack

| | |
|---|---|
| **Build tool** | Vite |
| **UI** | React 19 (function components + hooks only) |
| **Routing** | React Router 7 (`react-router-dom`) |
| **Backend** | Vercel serverless functions (`/api/*`) — the only tier that holds the DB password |
| **Database** | Neon — serverless Postgres, reached over SQL from the API with `@neondatabase/serverless` |
| **Auth** | `bcryptjs` password hashing + `jsonwebtoken` (JWT) — verified server-side |
| **Styling** | Plain CSS with custom properties (no framework) |
| **Deploy** | Vercel (GitHub Pages as an alternative for the static front end) |
| **AI agent** | Claude Code, Cursor, or GitHub Copilot |

Node 20+ required (22 recommended).

> **Three-tier architecture.** The browser never talks to Postgres:
> `React (browser) --fetch--> /api/* (serverless) --sql--> Neon`. The connection
> string lives only in the serverless functions' environment, so the database
> password is never inside anything a visitor downloads.

---

## The six topics, 25 labs

| Topic | Labs | What you learn |
|---|---|---|
| **1 — Build a React Web App Using Vibe Coding** | 1.1 – 1.3 | Vite, JSX, components, props; the Prompt → Generate → Read → Understand → Correct loop |
| **2 — Deploy Your React Web App to the Cloud** | 2.1 – 2.3 | Git as your AI safety net, production builds, CI/CD, env vars, SPA rewrites |
| **3 — Improving Your App by Learning Core React Concepts** | 3.1 – 3.4 | The real DOM vs the Virtual DOM, how Babel compiles JSX, composition, `children`, lists & keys, events, controlled forms |
| **4 — React Hooks (The Vibe Way)** | 4.1 – 4.5 | `useState`, `useEffect` + cleanup, `useRef`, `useContext`, `useReducer`, custom hooks |
| **5 — Backend API & Neon** | 5.1 – 5.4 | The three-tier split, serverless `/api` routes over Neon Postgres, `fetch` with loading/error states, parameterised SQL, bcrypt + JWT auth, protected CRUD |
| **6 — React Router for Real App Navigation** | 6.1 – 6.6 | Routes, layouts, dynamic params, protected routes, capstone, deploy — and a solo mini-capstone (add course reviews) |

Each lab is progressive: it builds on the app you had at the end of the last one.

---

## Quick start

```bash
# 1. Scaffold your own app (Lab 1.1 walks through this)
npm create vite@latest cookbake -- --template react
cd cookbake
npm install
npm install react-router-dom
# From Topic 5, the serverless API adds its own dependencies:
npm install @neondatabase/serverless bcryptjs jsonwebtoken

# 2. From Topic 5 onward you need a Neon project and env vars
cp .env.example .env.local     # then paste in DATABASE_URL + JWT_SECRET
npm run dev                    # Topics 1–4: front end only
```

To run the **finished reference app** in this repo instead:

```bash
cd cookbake
npm install
cp .env.example .env.local     # fill in DATABASE_URL + JWT_SECRET
vercel dev                     # runs Vite AND the /api functions together
```

> `npm run dev` runs only the Vite front end — perfect for Topics 1–4, which use
> local seed data. From Topic 5 the app calls `/api/*`, so use **`vercel dev`**
> (or a deployed Vercel preview) to run the serverless functions alongside it.

Before the data-driven parts will load:

1. Create a free Neon project and copy its connection string into `DATABASE_URL`.
2. Set a strong `JWT_SECRET` (the key the API signs and verifies login tokens with).
3. Run [`neon/schema.sql`](neon/schema.sql) once against your database:

   ```bash
   psql "$DATABASE_URL" -f neon/schema.sql
   ```

   It creates the `users`, `courses`, `enrollments` and `reviews` tables and
   seeds the catalogue with all 20 courses.

> Without `.env.local` the app deliberately fails fast with a clear message rather
> than rendering a mysterious blank page.

### Secrets

`DATABASE_URL` (which carries the database password) and `JWT_SECRET` are
**server-side only**. They live in the serverless functions' environment and must
**never** appear in client code or in any `VITE_`-prefixed variable — anything
prefixed `VITE_` is compiled straight into the browser bundle every visitor
downloads. The only credential the browser ever holds is a short-lived JWT in
`localStorage`, which carries no secrets and can only be verified — not forged —
by the server.

---

## Repository layout

```
├── LEARNER_GUIDE.md      # the full course: concepts, walkthroughs, appendices
├── cookbake/             # the finished reference implementation
│   ├── src/              # the React SPA — src/lib/api.js is the browser's only door to the server
│   ├── api/              # Vercel serverless functions (the backend tier) + api/_lib helpers
│   └── vercel.json       # SPA rewrite that leaves /api/* alone
├── skillforge/           # legacy reference only (the previous SkillForge Academy build) — fallback
├── neon/schema.sql       # users + courses (20) + enrollments + reviews, seed data
├── courseware/           # WSQ deliverables (PPT / LP / LG) + their build pipeline
│   ├── Full Stack React with Vibe Coding-v4.0.pptx
│   ├── LP-Full Stack React with Vibe Coding.docx
│   ├── LG-Full Stack React with Vibe Coding.docx
│   └── build/            # course_data.py + data_domainN.py drive all three artifacts
└── labs/                 # 25 lab folders — a README, and a src/ snapshot where code changes
    ├── topic-1-vibe-coding/
    ├── topic-2-deploy-to-cloud/
    ├── topic-3-core-react-concepts/
    ├── topic-4-react-hooks/
    ├── topic-5-backend-api/
    └── topic-6-react-router/     # …6.4 capstone · 6.5 deploy · 6.6 mini-capstone
```

> The app now lives in **`cookbake/`**. The older `skillforge/` folder is kept
> only as a legacy reference/fallback and is not part of the current course.

### One project, built from scratch

The whole course builds **one app** — Cook & Bake Academy — from an empty folder to a deployed
full-stack product, in six phases. Every lab adds a feature to the *same* project; nothing is a
throwaway demo. The course ends with a **mini-capstone** (Lab 6.6): you add a course-reviews &
ratings feature — a `reviews` API route with server-side ownership checks, a controlled form, a
derived average rating — mostly on your own by vibe-prompting, then `git push` and watch Vercel
redeploy it live.

| Phase | You make the app… | Concepts |
|---|---|---|
| 1 | show its first screen | components, JSX, props |
| 2 | live on the internet | Git, production build, Vercel |
| 3 | real, not hardcoded | real DOM vs Virtual DOM, Babel & JSX, lists & keys, events |
| 4 | remember and react | useState, useEffect, useRef, useContext, useReducer |
| 5 | talk to a real backend | three-tier split, serverless /api routes, Neon Postgres, bcrypt + JWT |
| 6 | a shippable product | routing, protected routes, deploy — then the mini-capstone |

### Courseware (trainer deliverables)

| Artifact | File |
|---|---|
| Slide deck (219 slides) | `courseware/Full Stack React with Vibe Coding-v4.0.pptx` |
| Lesson Plan | `courseware/LP-Full Stack React with Vibe Coding.docx` |
| Learner Guide | `courseware/LG-Full Stack React with Vibe Coding.docx` |

The deck assumes working JavaScript (no JS refresher), and carries an explained slide for every
concept (bullets + a real code snippet + a plain-English analogy + the one thing to remember)
plus visual explainers.

All three are generated from one source of truth — `courseware/build/course_data.py`
plus `data_domain1..6.py` — so the deck, the Lesson Plan, the Learner Guide and the
`labs/` folder can never drift apart. Rebuild them all with:

```bash
cd courseware/build && ./build_courseware.sh
```

**Every lab folder is a checkpoint.** If you fall behind — or an AI agent mangles
your code — copy the snapshot over your own `src/` and keep going:

```bash
cp -R labs/topic-4-react-hooks/lab-4.3-useref/src/. cookbake/src/
```

Three files are shared across all labs and live only in the app, never in a
snapshot: `src/index.css` (design tokens), `src/data/courses.js` (seed data for
Topics 1–4) and `src/lib/api.js` (the browser's client for the `/api` backend,
created in Lab 5.2).

---

## What makes this a *vibe coding* course

An AI agent will hand you working React in seconds. It will also hand you a
`key={index}` that corrupts your list on delete, a `useEffect` with no cleanup that
leaks a timer, and a `fetch` that never checks `response.ok` and renders an error
payload as if it were a course.

So every lab gives you a **🎤 Vibe prompt** to generate the code, a
**🔍 Read what the AI wrote** checklist to audit it, and a **🧠 Why it works**
section that teaches the React (or backend) concept underneath. The course's real
deliverable is
[Appendix A — The AI React Bug Checklist](LEARNER_GUIDE.md#appendix-a--the-ai-react-bug-checklist):
the ~28 mistakes AI agents reliably make, and how to catch each one.

---

## Assessment

The capstone ([Lab 6.4](labs/topic-6-react-router/lab-6.4-capstone/README.md))
assembles the whole stack and includes a self-grading rubric that maps every concept
in the course — components, props, `children`, lists and keys, conditional
rendering, events, controlled forms, `useState`, `useEffect` with cleanup, `useRef`,
`useContext`, `useReducer`, custom hooks, remote data with loading and error states,
a serverless API over Neon with parameterised SQL, bcrypt + JWT authentication,
routing, dynamic params and protected routes — to the file where you can point at it
in your own app.

[Lab 6.5](labs/topic-6-react-router/lab-6.5-deploy-full-stack/README.md) then ships
it: Vercel + Neon, production environment variables (`DATABASE_URL`, `JWT_SECRET`),
SPA rewrites, and a security review of the deployed bundle to confirm no secret ever
reached the browser.

---

## References

- [Course registration — WSQ Build Full Stack React Web App with Vibe Coding](https://www.tertiarycourses.com.sg/wsq-build-full-stack-react-web-app-with-vibe-coding.html)
- [30 Days of React](https://github.com/Asabeneh/30-Days-Of-React)
- [Tertiary Courses — WSQ React](https://github.com/tertiarycourses/WSQ-React)
- [Tertiary Courses — Advanced React Training](https://github.com/tertiarycourses/AdvancedReactTraining)
- [React documentation](https://react.dev)
- [Neon documentation](https://neon.com/docs)

---

*© Tertiary Infotech Academy Pte Ltd.*
