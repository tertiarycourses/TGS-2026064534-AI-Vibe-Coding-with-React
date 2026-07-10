# Build Full Stack React Web App with Vibe Coding

**WSQ Course Code: TGS-2020505042** · Tertiary Infotech Academy Pte Ltd

Build and deploy **SkillForge Academy** — a full-stack React course-catalogue app
with a Neon Postgres database, authentication and multi-page navigation — by
prompting an AI coding agent, then reading, understanding and correcting what it
writes.

> **Start here → [LEARNER_GUIDE.md](LEARNER_GUIDE.md)**

![SkillForge Academy — the course catalogue learners build](screenshot.png)

<sub>The catalogue as it stands at the end of Topic 3 — components, props, lists and keys, search and filtering, running on local seed data. Topics 5 and 6 replace that array with a live Neon Postgres database, add accounts and a private dashboard, and deploy it.</sub>

---

## The stack

| | |
|---|---|
| **Build tool** | Vite |
| **UI** | React 19 (function components + hooks only) |
| **Routing** | React Router 7 |
| **Backend** | Neon — serverless Postgres, Data API, Neon Auth, Row Level Security |
| **Styling** | Plain CSS with custom properties (no framework) |
| **Deploy** | Vercel (GitHub Pages as an alternative) |
| **AI agent** | Claude Code, Cursor, or GitHub Copilot |

Node 20+ required (22 recommended).

> `@neondatabase/neon-js` is currently a **beta** release (0.6.x). Pin the exact
> version in `package.json` before running a class.

---

## The six topics, 24 labs

| Topic | Labs | What you learn |
|---|---|---|
| **1 — Build a React Web App Using Vibe Coding** | 1.1 – 1.3 | JSX, components, props; the Prompt → Generate → Read → Understand → Correct loop |
| **2 — Deploy Your React Web App to the Cloud** | 2.1 – 2.3 | Git as your AI safety net, production builds, CI/CD, env vars, SPA rewrites |
| **3 — Improving Your App by Learning Core React Concepts** | 3.1 – 3.4 | Virtual DOM, composition, `children`, lists & keys, events, controlled forms |
| **4 — React Hooks (The Vibe Way)** | 4.1 – 4.5 | `useState`, `useEffect` + cleanup, `useRef`, `useContext`, `useReducer`, custom hooks |
| **5 — Integrating APIs and Data into Your React App** | 5.1 – 5.4 | `fetch`, loading/error states, Neon Data API CRUD, Neon Auth, GRANTs and RLS |
| **6 — React Router for Real App Navigation** | 6.1 – 6.5 | Routes, layouts, dynamic params, protected routes, capstone, deploy to Vercel + Neon |

Each lab is progressive: it builds on the app you had at the end of the last one.

---

## Quick start

```bash
# 1. Scaffold your own app (Lab 1.1 walks through this)
npm create vite@latest skillforge -- --template react
cd skillforge
npm install
npm install react-router-dom @neondatabase/neon-js

# 2. From Topic 5 onward you need a Neon project
cp .env.example .env.local     # then paste in your Data API URL + Auth URL
npm run dev
```

To run the **finished reference app** in this repo instead:

```bash
cd skillforge
npm install
cp .env.example .env.local     # fill in your own Neon Data API + Auth URLs
npm run dev
```

Before either will load data:

1. Create a free Neon project, then enable **Neon Auth** and the **Data API**.
2. Add `http://localhost:5173` to Neon's **allowed origins** (Neon Auth enforces
   CORS — skip this and the app looks permanently signed out).
3. Paste [`neon/schema.sql`](neon/schema.sql) into the Neon **SQL Editor** and run
   it once. It creates the `courses` and `enrollments` tables, the `GRANT`s, the
   Row Level Security policies, and the seed data.

> Without `.env.local` the app deliberately fails fast with a clear message rather
> than rendering a mysterious blank page.

### Secrets

The two `VITE_NEON_*` URLs are **public** and safe to ship in the browser bundle —
RLS on the server is what protects your data. Your Neon **connection string**
(`DATABASE_URL`) is not: it carries the database password and bypasses RLS. It must
never appear in client code or in any `VITE_`-prefixed variable.

---

## Repository layout

```
├── LEARNER_GUIDE.md      # the full course: concepts, walkthroughs, appendices
├── skillforge/           # the finished reference implementation
├── neon/schema.sql       # tables, GRANTs, RLS policies, seed data
├── projects/             # 4 standalone illustration apps (no backend needed)
│   ├── notes-app/        # QuickNotes — forms, keys, effects, custom hooks
│   ├── kanban-gantt/     # TaskFlow — useReducer, the key={index} bug, useRef
│   ├── crypto-dash/      # Crypto Dash — loading/error/empty, AbortController
│   └── shopping-cart/    # ShopKart — prop drilling → Context + useReducer
├── courseware/           # WSQ deliverables (PPT / LP / LG) + their build pipeline
│   ├── Full Stack React with Vibe Coding-v2.0.pptx
│   ├── LP-Full Stack React with Vibe Coding.docx
│   ├── LG-Full Stack React with Vibe Coding.docx
│   └── build/            # course_data.py + data_domainN.py drive all three artifacts
└── labs/                 # 24 lab folders — a README, and a src/ snapshot where code changes
    ├── topic-1-vibe-coding/
    ├── topic-2-deploy-to-cloud/
    ├── topic-3-core-react-concepts/
    ├── topic-4-react-hooks/
    ├── topic-5-apis-and-data/
    └── topic-6-react-router/
```

### Illustration projects

SkillForge shows how the pieces fit together — which makes it a poor place to meet any one piece
for the first time. Four small standalone apps in [`projects/`](projects/) each isolate one concept
cluster. No database, no API key, no account: `npm install && npm run dev`.

| Project | Illustrates | Maps to |
|---|---|---|
| [QuickNotes](projects/notes-app/) | Controlled inputs, one-object forms, lists & keys, effects, custom hooks | Topic 3, Topic 4 |
| [TaskFlow](projects/kanban-gantt/) | `useReducer`, immutable updates, a **live `key={index}` bug toggle**, `useRef` | Topic 4 |
| [Crypto Dash](projects/crypto-dash/) | Loading / error / empty / success, `response.ok`, `AbortController` | Topic 5 |
| [ShopKart](projects/shopping-cart/) | Prop drilling → Context, `useReducer`, `useMemo` on the provider value | Topic 4 |

### Courseware (trainer deliverables)

| Artifact | File |
|---|---|
| Slide deck (346 slides) | `courseware/Full Stack React with Vibe Coding-v2.0.pptx` |
| Lesson Plan | `courseware/LP-Full Stack React with Vibe Coding.docx` |
| Learner Guide | `courseware/LG-Full Stack React with Vibe Coding.docx` |

The deck now carries a JavaScript prerequisites section, an explained slide for every concept
(bullets + a real code snippet + a plain-English analogy + the one thing to remember), and ten
visual explainers.

All three are generated from one source of truth — `courseware/build/course_data.py`
plus `data_domain1..6.py` — so the deck, the Lesson Plan, the Learner Guide and the
`labs/` folder can never drift apart. Rebuild them all with:

```bash
cd courseware/build && ./build_courseware.sh
```

**Every lab folder is a checkpoint.** If you fall behind — or an AI agent mangles
your code — copy the snapshot over your own `src/` and keep going:

```bash
cp -R labs/topic-4-react-hooks/lab-4.3-useref/src/. skillforge/src/
```

Three files are shared across all labs and live only in the app, never in a
snapshot: `src/index.css` (design tokens), `src/data/courses.js` (seed data for
Topics 1–4) and `src/lib/neon.js` (the database client, created in Lab 5.2).

---

## What makes this a *vibe coding* course

An AI agent will hand you working React in seconds. It will also hand you a
`key={index}` that corrupts your list on delete, a `useEffect` with no cleanup that
leaks a timer, and a Neon query that leaves your UI spinning forever on a typo.

So every lab gives you a **🎤 Vibe prompt** to generate the code, a
**🔍 Read what the AI wrote** checklist to audit it, and a **🧠 Why it works**
section that teaches the React concept underneath. The course's real deliverable is
[Appendix A — The AI React Bug Checklist](LEARNER_GUIDE.md#appendix-a--the-ai-react-bug-checklist):
the ~28 mistakes AI agents reliably make, and how to catch each one.

---

## Assessment

The capstone ([Lab 6.4](labs/topic-6-react-router/lab-6.4-capstone/README.md))
assembles the whole stack and includes a self-grading rubric that maps every concept
in the course — components, props, `children`, lists and keys, conditional
rendering, events, controlled forms, `useState`, `useEffect` with cleanup, `useRef`,
`useContext`, `useReducer`, custom hooks, remote data with loading and error states,
Neon CRUD, authentication with RLS, routing, dynamic params and protected routes —
to the file where you can point at it in your own app.

[Lab 6.5](labs/topic-6-react-router/lab-6.5-deploy-full-stack/README.md) then ships
it: Vercel + Neon, production env vars, allowed origins, SPA rewrites, and a
security review of the deployed bundle.

---

## References

- [30 Days of React](https://github.com/Asabeneh/30-Days-Of-React)
- [Tertiary Courses — WSQ React](https://github.com/tertiarycourses/WSQ-React)
- [Tertiary Courses — Advanced React Training](https://github.com/tertiarycourses/AdvancedReactTraining)
- [React documentation](https://react.dev)
- [Neon documentation](https://neon.com/docs)

---

*© Tertiary Infotech Academy Pte Ltd.*
