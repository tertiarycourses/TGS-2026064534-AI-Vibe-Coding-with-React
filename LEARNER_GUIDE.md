# Learner Guide

# Build Full Stack React Web App with Vibe Coding

**Course Code: TGS-2020505042**

**Tertiary Infotech Academy Pte Ltd**

---

## About this guide

Over six topics you will build and deploy **SkillForge Academy** — a real,
full-stack course-catalogue app with a Neon Postgres database, user accounts and
multi-page navigation. You will build it the way software is increasingly built
today: by prompting an AI coding agent, then reading, understanding and correcting
what it produces.

That second half is the whole point. An AI agent will hand you working React in
seconds. It will also hand you a `key={index}` that corrupts your list on delete, a
`useEffect` with no cleanup that leaks a timer, and a database call that leaves your
UI spinning forever on a typo. If you cannot read the code, you cannot ship it.

So every lab follows the same five-step loop:

> **Prompt → Generate → Read → Understand → Correct**

You will write the prompt. The agent will generate. Then — and this is the part the
course actually teaches — you will read the output against a checklist, understand
the React concept underneath it, and correct what is wrong.

By the end you will be able to build a React app *fast*, and to say exactly why
every line of it is there.

---

## What you will build

**SkillForge Academy** grows with you across the six topics:

| Topic | The app gains | The concepts you learn |
|---|---|---|
| 1 | A vibe-coded landing page | JSX, components, props, the entry point |
| 2 | A public URL on the internet | Git, the production build, CI/CD, env vars |
| 3 | A real component tree | Virtual DOM, composition, lists & keys, events |
| 4 | Interactivity and memory | useState, useEffect, useRef, Context, custom hooks |
| 5 | A Postgres database and user accounts | fetch, loading/error states, CRUD, auth, RLS |
| 6 | Navigation, a dashboard, and a live deployment | Routing, dynamic params, protected routes, shipping |

The finished app has a course catalogue read live from Postgres, a search box whose
filters live in the URL, a shopping-cart-style enrollment flow, email/password
authentication, a private dashboard that only the signed-in owner can reach — and a
production URL anyone can visit.

---

## Prerequisites

You should be comfortable with:

- **HTML and CSS** — elements, attributes, classes, the box model.
- **A little JavaScript** — variables, functions, arrays, objects, `map` and
  `filter`. Arrow functions and destructuring are used constantly; if they are new,
  skim a refresher before Topic 3.

You do **not** need any prior React, backend, or database experience.

---

## What you need installed

| Tool | Why | Check it works |
|---|---|---|
| **Node.js 20 or newer** (22 recommended) | Runs Vite, the build tool | `node --version` |
| **A code editor** — VS Code recommended | Writing and reading code | — |
| **Git** | Version control, and your safety net when an AI edit goes wrong | `git --version` |
| **An AI coding agent** — Claude Code, Cursor, or GitHub Copilot | The "vibe" in vibe coding | — |
| **A GitHub account** | Hosting the repo, and deploying from it | — |
| **A Neon account** (free tier) | The Postgres database and auth, from Topic 5 | — |
| **A Vercel account** (free tier) | Deploying, from Topic 2 | — |

Lab 1.1 walks through installing each of these.

---

## The stack

| | |
|---|---|
| **Build tool** | Vite |
| **UI** | React 19 — function components and hooks only |
| **Routing** | React Router 7 |
| **Backend** | **Neon** — serverless Postgres, the Data API, Neon Auth, Row Level Security |
| **Styling** | Plain CSS with custom properties (no framework) |
| **Deploy** | Vercel (and GitHub Pages as an alternative) |

### A word about Neon

Neon is serverless Postgres. You will use three parts of it:

- **Postgres** itself — real tables, real constraints, real SQL.
- **The Data API** — a PostgREST-compatible REST layer generated automatically in
  front of your tables, which your React app calls directly over HTTPS with
  `@neondatabase/neon-js`. Its query syntax is `neon.from('courses').select('*')`.
- **Neon Auth** — email/password accounts. It issues a signed JWT, which the client
  attaches to every Data API request. Postgres reads the user's id back out of that
  token with `auth.user_id()`, and **Row Level Security** policies decide, row by
  row, what that user may see and change.

Two consequences worth internalising now, because they shape Topic 5:

1. **The two `VITE_NEON_*` URLs in your `.env.local` are public and safe** to ship
   in the browser bundle. Security does not come from hiding them; it comes from
   RLS on the server.
2. **Your Neon connection string (`DATABASE_URL`) is not safe.** It carries the
   database password and bypasses RLS entirely. It must never appear in client code
   or in any `VITE_`-prefixed variable.

> **Note on versions.** `@neondatabase/neon-js` is currently a **beta** release
> (0.6.x). Pin the exact version in `package.json` before running a class, so a
> breaking change upstream cannot derail a lab.

---

## How this repository is organised

```
.
├── LEARNER_GUIDE.md          <- you are here
├── skillforge/               <- the reference implementation (the FINISHED app)
│   ├── src/
│   ├── .env.example
│   └── package.json
├── neon/
│   └── schema.sql            <- run this once in your Neon SQL Editor
├── labs/
│   ├── topic-1-vibe-coding/
│   │   ├── lab-1.1-setup-workspace/
│   │   ├── lab-1.2-first-component/
│   │   └── lab-1.3-landing-page/
│   ├── topic-2-deploy-to-cloud/
│   ├── topic-3-core-react-concepts/
│   ├── topic-4-react-hooks/
│   ├── topic-5-apis-and-data/
│   └── topic-6-react-router/
└── projects/                 <- four standalone illustration apps (see below)
    ├── notes-app/            (QuickNotes)
    ├── kanban-gantt/         (TaskFlow)
    ├── crypto-dash/          (Crypto Dash)
    └── shopping-cart/        (ShopKart)
```

**You build your own app.** In Lab 1.1 you scaffold a fresh `skillforge/` project.
The `skillforge/` folder already in this repo is the **finished reference app** —
look at it when you are stuck, or run it to see where you are heading.

**Every lab folder is a checkpoint.** Each contains a `README.md` (the lab itself)
and, where code changes, a `src/` snapshot holding the finished source files for
that lab. If you fall behind, or an AI agent mangles your code beyond repair, copy
the snapshot over your own `src/` and carry on:

```bash
cp -R labs/topic-3-core-react-concepts/lab-3.2-components-and-props/src/. skillforge/src/
```

Three files are shared by every lab and live only in the app, never in a snapshot:
`src/index.css` (the design tokens), `src/data/courses.js` (seed data for Topics
1–4) and `src/lib/neon.js` (the database client, created in Lab 5.2).

---

## The 24 labs

| Lab | Title | Key concepts |
|---|---|---|
| **1.1** | Set Up Your Vibe Coding Workspace | Node, Vite, the AI agent, the entry point |
| **1.2** | Your First Vibe-Coded Component | Components, JSX, props, destructuring |
| **1.3** | Vibe-Code the Landing Page | Composition — and reading AI code critically |
| **2.1** | Version Control with Git and GitHub | `.gitignore`, commits, the AI safety net |
| **2.2** | Deploy to Vercel | Production build, `VITE_` env vars, SPA rewrites |
| **2.3** | Deploy to GitHub Pages with Actions | CI/CD, the `base` path, deep-link 404s |
| **3.1** | JSX and the Virtual DOM | Declarative vs imperative, reconciliation, XSS |
| **3.2** | Components and Props | One-way data flow, `children`, composition |
| **3.3** | Lists, Keys and Conditional Rendering | `key` identity, the `0 &&` footgun |
| **3.4** | Handling Events and Forms | Synthetic events, controlled inputs, derived state |
| **4.1** | useState | Snapshots, updater form, immutability, lifting state |
| **4.2** | useEffect | Dependencies, cleanup, StrictMode, the anti-pattern |
| **4.3** | useRef | DOM access, values that don't re-render, React 19 refs |
| **4.4** | useContext and useReducer | Prop drilling, providers, pure reducers |
| **4.5** | Custom Hooks | Sharing logic (never state), `useDebounce` |
| **5.1** | Fetching from a REST API | Loading/error/success, `response.ok`, `AbortController` |
| **5.2** | Reading from Neon | The Data API, `{ data, error }`, GRANTs vs RLS |
| **5.3** | Full CRUD with Neon | insert/update/delete, the missing `.eq()`, optimistic UI |
| **5.4** | Neon Auth and RLS | Sessions, JWTs, `auth.user_id()`, the initial-load flash |
| **6.1** | Routes, Links and Layouts | SPAs, `<Link>` vs `<a>`, `<Outlet/>` |
| **6.2** | Dynamic Routes | `useParams`, `useNavigate`, URL state, 404s |
| **6.3** | Protected Routes | Guards, `replace`, why client guards aren't security |
| **6.4** | Capstone — Assemble the App | Every concept, in one codebase |
| **6.5** | Deploy the Full-Stack App | Vercel + Neon, build-time env vars, CORS origins |

Topic 2 and Lab 6.5 have no `src/` snapshots — those labs change configuration and
deployment, not components.

## The illustration projects

The `projects/` folder holds four small, standalone React apps that sit *alongside*
SkillForge. SkillForge shows how the pieces fit together into a real application —
which is exactly why it is a poor place to meet any one piece for the first time.
Each project below strips everything else away so that one cluster of concepts has
nowhere to hide. None of them needs a database, an API key or an account: clone,
`npm install`, `npm run dev`, then break them on purpose. Each project's own
`README.md` carries the full walkthrough.

| Project | Illustrates | Maps to |
|---|---|---|
| [`notes-app/`](projects/notes-app/) — **QuickNotes** | Controlled inputs, one-object forms, lists & keys, effects + cleanup, custom hooks, prop drilling | Topic 3 (Labs 3.3–3.4), Topic 4 (Labs 4.2, 4.5) |
| [`kanban-gantt/`](projects/kanban-gantt/) — **TaskFlow** | `useReducer`, immutable nested updates, the `key={index}` bug (live toggle), `useRef`, derived data | Topic 4 (Labs 4.1–4.4) |
| [`crypto-dash/`](projects/crypto-dash/) — **Crypto Dash** | Loading / error / empty / success, `response.ok`, no-async-effect, `AbortController`, `useFetch` | Topic 5 (Lab 5.1) |
| [`shopping-cart/`](projects/shopping-cart/) — **ShopKart** | Prop drilling → Context, `useReducer`, guard hooks, `useMemo` on the provider value | Topic 4 (Lab 4.4) |

---

## How to read a lab

Each lab README has the same shape:

- **What you will build** and **Concepts you will meet** — the destination.
- **Steps** — do these in order.
- **🎤 Vibe prompt** — a copy-pasteable prompt for your AI agent. It produces this
  lab's code. Read it: notice how naming the traps up front stops the agent falling
  into them.
- **🔍 Read what the AI wrote** — the audit checklist. Run it against the generated
  code *before* you run the app.
- **🧠 Why it works** — the teaching payload. Read this even if the code already
  works. Especially if the code already works.
- **✅ Check your work** — observable outcomes.
- **🛠 Your turn** — extensions, no solutions given.
- **Common errors** — what breaks, why, and the fix.

---

## A note on the vibe

"Vibe coding" gets caricatured as *don't read the code*. That is not what this
course teaches, and it is not what works. What actually works is this:

1. **Prompt precisely.** Name the file, the exports, the props, and the traps you
   know about. A prompt that says "handle the error branch and clear loading in a
   `finally`" gets you code that does.
2. **Never accept code you cannot read.** If a line is mysterious, ask the agent to
   explain it, then verify the explanation against the docs. Agents state wrong
   things fluently — and they are especially confident about database libraries
   they half-remember.
3. **Commit before you prompt.** `git diff` is how you see what changed, and
   `git restore` is how you undo it. This is covered in Lab 2.1, and it is the
   single habit that makes fast AI editing safe.
4. **Know the failure modes.** By Topic 6 you will have a checklist of the bugs AI
   agents reliably ship in React. That checklist is the real qualification.

The agent is a very fast junior developer with an excellent memory and no judgement.
You supply the judgement.

---


# Topic 1 — Build a React Web App Using Vibe Coding

## What this topic is about

This topic is where you go from an empty folder to a real, presentable web page —
the landing page for **SkillForge Academy**, the course-catalogue app you will
keep building for the rest of this course. But the deeper subject of Topic 1 is
not React and it is not Vite. It is a way of working called **vibe coding**:
building software by prompting an AI coding agent, then reading, understanding and
correcting what it produces.

That distinction matters, so let us be blunt about it up front. Plenty of people
can get an AI to spit out a working React page. Very few can look at that page's
code and say, with confidence, *"this line is right, this line is a bug waiting to
happen, and this pattern will bite us in three weeks."* The second person is an
engineer; the first is a passenger. This course exists to make you the engineer.
Every lab therefore runs the same loop out loud:

> **Prompt → Generate → Read → Understand → Correct.**

You will meet three ideas that the whole of React is built on — **components,
JSX and props** — and you will meet them the way a working developer does: by
having an AI draft the code and then auditing it against what you know. By the end
of Topic 1 you will have installed the toolchain, scaffolded the app, written your
first component, and composed a full landing page out of six course cards. You
will also have felt, on purpose, the first real code smell of the course:
repetition. We leave it in. Topic 3 is where you earn the right to remove it.

Here is the shape of the topic:

- **Lab 1.1** sets up your workspace — Node 22, VS Code, an AI agent — and
  scaffolds the app with Vite. You learn what every generated file does and how
  React actually gets onto the page.
- **Lab 1.2** is your first component: a `CourseCard` that displays one course.
  You learn what a component is, the rules of JSX, and how props flow into a
  component.
- **Lab 1.3** composes the full landing page — navbar, hero, a grid of six cards,
  footer — deliberately monolithic and repetitive, so that the Topic 3 refactor
  has something honest to fix.

Assumed background: you know a little HTML, CSS and JavaScript. You have never
used React. That is the perfect starting point.

## Key concepts

### Vibe coding: the Prompt → Generate → Read → Understand → Correct loop

Vibe coding is not "type a wish and walk away". It is a disciplined loop, and the
discipline lives in the second half of it.

- **Prompt.** You describe what you want in specific terms — the file to create,
  the props it takes, the classes to use, what *not* to do. Vague prompts get
  vague code. Every lab in this course gives you a copy-pasteable "Vibe prompt"
  that is specific enough to actually work, so you can study what a good prompt
  looks like.
- **Generate.** The agent writes the code and puts it in your files. This part is
  fast and, frankly, the least interesting.
- **Read.** You read every line it produced. Not skim — read. This is the step
  beginners skip and later regret.
- **Understand.** For each line you ask: *do I know what this does and why it is
  here?* If not, you ask the agent to explain, or you look it up. You never let
  code you don't understand into your project.
- **Correct.** Where the code is wrong, unclear, or jumps ahead of what you need,
  you fix it — by editing directly or by prompting again.

The AI is a fast, tireless, occasionally-wrong junior developer. You are the one
who signs off. That framing — you stay the engineer — is the single most
important idea in this whole course. The `🔍 Read what the AI wrote` section in
every lab is training for the "Read" and "Understand" steps.

A concrete example of *why* the loop matters: agents love to be "helpful" and
jump ahead. In Lab 1.3 you ask for six hardcoded cards, and an agent may instead
import a data file and loop with `.map()` — which is genuinely better code, but it
is *next week's lesson*. Recognising that and reverting it is exactly the judgment
this course builds.

### Node, npm and Vite: the toolchain under the app

React code is not something a browser runs directly. The `.jsx` you write has to
be transformed into plain JavaScript first, and your dependencies have to be
fetched and served. Three tools do this:

- **Node.js** is a JavaScript runtime that runs on your machine (not in the
  browser). Your build tools are themselves JavaScript programs, and Node is what
  runs them. This course targets **Node 22 LTS**.
- **npm** (Node Package Manager) ships with Node. It reads `package.json`,
  downloads libraries into `node_modules/`, and runs the scripts you define
  (`dev`, `build`, `preview`).
- **Vite** is the build tool. In development it serves your files to the browser
  and hot-swaps changed modules the instant you save (**Hot Module Replacement**),
  so feedback feels immediate. For production, `npm run build` bundles and
  minifies everything into a `dist/` folder of plain static files.

You scaffold the whole thing with one command:

```bash
npm create vite@latest skillforge -- --template react
```

`npm create vite@latest` runs Vite's project generator, `skillforge` names the
folder, and everything after `--` is passed to the generator — `--template react`
picks the plain-JavaScript (not TypeScript) React template.

### The React entry point: how `<App/>` reaches the screen

A React app has exactly one HTML file, and it is almost empty. The important line
in `index.html` is:

```html
<div id="root"></div>
```

React does not generate HTML files. It fills that one empty box at runtime. The
next line loads your JavaScript entry point:

```html
<script type="module" src="/src/main.jsx"></script>
```

And inside `main.jsx`:

```jsx
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(<App />)
```

Read that chain slowly, because it is the foundation of everything:

1. `document.getElementById('root')` grabs the empty `<div>` from `index.html`.
2. `createRoot(...)` hands that element to React and returns a "root".
3. `.render(<App />)` tells React to build the output of your `App` component and
   place it inside the box.

So the flow is **`index.html` provides the container → `main.jsx` finds it and
starts React → `App.jsx` is the content React renders into it.** Every component
you ever write lives somewhere inside that `<App />` tree. If the `id="root"` in
the HTML and the `getElementById('root')` in `main.jsx` ever disagree, React has
nowhere to render and you get a blank page — a good first thing to check when a
page mysteriously won't show.

### A component is a function that returns JSX

This is the whole idea of React, and it is smaller than people expect. A component
is an ordinary JavaScript function whose job is to return a description of some
UI. React calls your function, takes what it returns, and turns it into real DOM.

```jsx
export default function CourseCard() {
  return <article className="card">Hello</article>
}
```

Two rules to internalise immediately:

- **The name must be capitalised** — `CourseCard`, not `courseCard`. React uses
  the leading capital to distinguish your components from built-in HTML tags like
  `<article>`. A lowercase `<courseCard>` is treated as an unknown HTML element and
  silently renders nothing.
- **You compose components by nesting them**, like Lego. A page is just the
  component at the top of a tree of smaller components.

### JSX and its rules

The markup inside `return ( … )` looks like HTML but it is **JSX** — an extension
that Vite compiles into plain JavaScript function calls before the browser sees
it. Because it is really JavaScript, some HTML habits change:

- **`className`, not `class`.** `class` is a reserved word in JavaScript, so JSX
  uses `className`. Likewise `for` becomes `htmlFor`, and multi-word DOM
  attributes are **camelCase**: `onClick`, `tabIndex`, `fontSize`.
- **One root element.** A component must return a single element. If you need
  several siblings with no wrapper, use an empty **fragment** `<>…</>`, which
  groups them for React without adding a node to the DOM.
- **`{ }` embeds a JavaScript expression.** To drop a value into the markup, wrap
  it in curly braces: `{title}`, `{price}`, `{seats} seats left`,
  `{price.toFixed(2)}`. Anything that *produces a value* is allowed — a variable,
  a sum, a function call. Statements like `if` and `for` are not expressions and
  cannot go there.
- **Inline styles take an object.** `style={{ fontSize: '2rem' }}` — the outer
  braces mean "a JavaScript expression follows", the inner braces are the object
  literal itself. A single brace is an error, and CSS properties are camelCased.

```jsx
function CourseCard({ title, price, seats }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <strong>SGD {price}</strong>
      <p className="muted">{seats} seats left</p>
    </article>
  )
}
```

### Props: a component's inputs

Props are how a parent component passes data down to a child. You write them like
HTML attributes:

```jsx
<CourseCard title="React Fundamentals" price={480} />
```

React gathers those attributes into a single object —
`{ title: 'React Fundamentals', price: 480 }` — and passes it as your function's
first argument. You could name it `props` and read `props.title`, but it is
cleaner to **destructure** in the parameter list:

```jsx
function CourseCard({ title, price }) { … }   // each field is now a local variable
```

Two things worth burning in:

- **Strings use quotes; other values use braces.** `title="React Fundamentals"`
  passes a string; `price={480}` passes the *number* 480. `price="480"` would pass
  the string "480" — it looks identical on screen but is wrong the moment you do
  arithmetic. Watch for agents quoting numbers.
- **Props flow one way.** The parent decides the values; the child displays them.
  A child never edits its own props. This one-way data flow is what makes React
  predictable: to change what a card shows, you change what its parent passes in.

### Composition, reuse, and the repetition smell

Once you have a `CourseCard`, a grid of courses is just that one component used
many times with different props:

```jsx
<div className="grid">
  <CourseCard title="React Fundamentals" price={480} … />
  <CourseCard title="Mastering React Hooks" price={620} … />
  {/* …four more… */}
</div>
```

That is reuse working as intended — you wrote the card once and get many for free.
But notice the other half of the picture: you are typing the same
`<CourseCard … />` line over and over, changing only the values. That copy-paste
is a **code smell**. It is the code telling you the data wants to live in a list
and the structure wants to be written once. We leave it in Topic 1 on purpose;
Topic 3 fixes it with `.map()`. Feeling the pain first is what makes the fix stick.

## The labs

### Lab 1.1 — Set Up Your Vibe-Coding Workspace

**What you do.** You install the three things every lab depends on — Node 22, VS
Code (with the ESLint and Prettier extensions), and an AI coding agent — then
scaffold the SkillForge app and run it.

The primary agent for this course is **Claude Code**, Anthropic's official CLI:

```bash
npm install -g @anthropic-ai/claude-code
claude
```

You run `claude` from inside the project so it can read and edit your files.
**Cursor** (an AI-native VS Code fork) and **GitHub Copilot** (a VS Code
extension) are perfectly good alternatives — the prompts in this course work with
any of them.

Then you scaffold and launch:

```bash
npm create vite@latest skillforge -- --template react
cd skillforge
npm install
npm run dev        # serves at http://localhost:5173
```

**The vibe prompt.** You can even let the agent scaffold and explain the project:

```text
In this folder, scaffold a new Vite + React (JavaScript, not TypeScript) app
named "skillforge" with `npm create vite@latest`, install dependencies, and start
the dev server. Then explain what each of these does and how they connect:
index.html, src/main.jsx, src/App.jsx, vite.config.js, package.json.
```

**What to notice.** Read the agent's explanation against reality. `index.html`
holds the single `<div id="root">`; `main.jsx` is the entry point that renders
`<App/>` into it; `App.jsx` is your root component; `vite.config.js` enables the
React plugin; `package.json` lists dependencies and scripts. If the agent says
anything you can't verify, ask it to go deeper — that back-and-forth *is* vibe
coding, and this lab is where the habit starts.

**The concept payoff.** By the end you can trace the entry-point chain
(`index.html` → `main.jsx` → `App.jsx`) and explain how a component reaches the
screen. Because this is a config lab, its checklist is a *verification* checklist —
`node -v` prints v22, the dev server serves at 5173, editing `App.jsx` hot-reloads
the browser — rather than a code audit.

### Lab 1.2 — Vibe-Code Your First Component

**What you do.** You create `src/components/CourseCard.jsx` — a function that takes
a course's fields as props and returns a styled card — and render one card from
`App.jsx`. The card reuses the shared `.card`, `.badge`, `.muted` and `.row`
classes from `index.css`, so it looks right with no new CSS.

The component's signature is a **flat list of props**, and it stays that way for a
reason:

```jsx
export default function CourseCard({
  emoji, title, category, level, price, hours, rating, seats, summary,
}) {
  return (
    <article className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontSize: '2rem' }}>{emoji}</span>
        <span className="badge">{category}</span>
      </div>
      <h3>{title}</h3>
      <p className="muted">{level}</p>
      <p>{summary}</p>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>SGD {price}</strong>
        <span className="muted">{hours} hours</span>
      </div>
      <p className="muted">⭐ {rating} · {seats} seats left</p>
    </article>
  )
}
```

**The vibe prompt.** You ask the agent for exactly this: a default-exported
function component that destructures nine named props (kept flat, *not* wrapped in
a `course` object), returns one `<article className="card">`, uses only existing
classes, and uses no hooks and no data file. Then you have it render one card in
`App.jsx` with the React Fundamentals data.

**What to notice — the audit.** This is your first real "Read what the AI wrote"
exercise. The high-value checks:

- `className`, never `class` — the single most common JSX mistake.
- Exactly one root element in the `return`.
- Numbers passed with braces (`price={480}`), not quotes.
- The signature is `{ emoji, title, … }`, a flat list — *not* `{ course }`. This
  is deliberate. Topic 3.2 will refactor it to take a single `course` object, and
  that refactor is a planned teaching moment; keeping it flat now preserves the
  progression.
- No invented CSS — only the classes already in `index.css`.

**The concept payoff.** You now understand the three foundational ideas:
components are functions returning JSX; JSX has its own rules (`className`,
camelCase, single root, `{}` for expressions); and props are the arguments a
parent passes to a child, received by destructuring and flowing strictly one way.

### Lab 1.3 — Vibe-Code the SkillForge Landing Page

**What you do.** You rewrite `App.jsx` into the full landing page. Four small
components — `Navbar`, `Hero`, `CourseGrid`, `Footer` — are defined **inline in
`App.jsx`**, and `App` returns them in a fragment. `CourseGrid` renders **six
`<CourseCard>` elements with hardcoded literal props**. Both of those choices —
everything in one file, and six copy-pasted cards — are deliberately not
best-practice.

```jsx
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <CourseGrid />
      <Footer />
    </>
  )
}
```

**The vibe prompt.** You ask for the four inline components, a `.grid` of six
explicit `<CourseCard>` elements using the six real catalogue courses, only
existing CSS classes, and — crucially — **no `.map()`, no data-file import, no
hooks**. The cards must be written out by hand.

**What to notice — and why the "bad" code is intentional.** The agent will produce
working-but-repetitive code, and recognising that *is the skill this lab teaches*.
Two things are deliberate and must be left alone:

- **Six near-identical cards.** They differ only in prop values. That repetition
  is a genuine code smell — and Topic 3.3 removes it by mapping over
  `data/courses.js`. Doing it by hand first is what makes that lesson land.
- **Everything in one file.** `Navbar`, `Hero`, `CourseGrid`, `Footer` all in
  `App.jsx` won't scale; Topic 3.2 moves each into its own file. Notice how bloated
  `App.jsx` feels — that feeling is the motivation for the refactor.

If the agent jumps ahead and imports the data file or loops with `.map()`, revert
it. It wrote better code, but not *this* lab's code, and the Topic 3 arc depends on
you meeting the problem before the solution.

**The concept payoff.** You can now compose a page as a tree of components,
understand why `App` returns a fragment rather than an extra `<div>`, and — most
importantly — you can look at working code and honestly name what is wrong with
it. "It runs" and "it is good" are different judgments, and holding both at once
is what separates vibe coding from vibe *hoping*.

## Vibe-coding tips for this topic

- **Be specific, and say what *not* to do.** The strongest prompts in this topic
  include negative constraints — "keep props flat, not a `course` object", "no
  `.map()`, no data file, no hooks". Agents drift toward "clever"; constraints keep
  them on the lesson.
- **Read before you run.** Get in the habit of reading generated code *before* you
  look at the browser. If you check the browser first and it looks fine, you will
  not read the code — and the code is where the learning is.
- **Match numbers to intent.** When you see a prop, ask whether it should be a
  string or a number. `price={480}` and `price="480"` render identically and mean
  different things. Agents quote numbers surprisingly often.
- **Reject helpfulness that jumps the syllabus.** An agent importing a data file
  or refactoring to `.map()` in Lab 1.3 is "improving" your code past where you
  are. Revert it. You will do it properly, understanding every line, in Topic 3.
- **Use the agent as a tutor, not just a typist.** When a line puzzles you, ask
  "why is this here?" or "what breaks if I remove it?". The explanation is worth
  more than the code.
- **Keep the design system; don't let the agent restyle.** `index.css` already
  defines every class you need. If the agent adds a `<style>` block or a new `.css`
  file, delete it — new styling is almost always a sign it ignored the existing one.

## Topic 1 recap

| Concept | You now can... |
|---|---|
| Vibe-coding loop | Run Prompt → Generate → **Read → Understand → Correct**, and treat the AI as a junior dev you sign off on. |
| Toolchain | Install Node 22, VS Code and an AI agent, and scaffold a Vite + React app with one command. |
| Dev workflow | Run `npm run dev`, use hot-reload, and know what `dev`, `build` and `preview` each do. |
| Entry point | Trace `index.html` (`#root`) → `main.jsx` (`createRoot().render`) → `App.jsx`, and debug a blank page. |
| Component | Write a capitalised function that returns JSX, and nest components to compose a UI. |
| JSX rules | Use `className`, camelCase attributes, a single root (or a fragment), and `{ }` for expressions. |
| Props | Pass data from parent to child as attributes, destructure it in the parameter list, and respect one-way flow. |
| Composition & smells | Build a page as a tree of components, and recognise repetition as a code smell to be fixed later, not ignored. |


---


# Topic 2 — Deploy Your React Web App to the Cloud

## What this topic is about

In Topic 1 you built the SkillForge Academy landing page and ran it on your own
machine with `npm run dev`. That is a private preview: the site lives at
`http://localhost` and only you can see it. This topic is about the two steps
that turn a project on your laptop into a website anyone in the world can open in
a browser — **version control** and **deployment** — and about doing both in a
way that is safe to keep building on for the rest of the course.

Three ideas run through the whole topic.

First, **your project needs a history, not just a current state.** Git records
every change as a snapshot you can inspect, compare, and undo. This is the
foundation everything else stands on: GitHub hosts that history, Vercel and
GitHub Actions watch it, and — crucially for a vibe-coding course — it is the
undo button that makes letting an AI agent rewrite your code a safe thing to do
rather than a gamble with your only copy.

Second, **a React app is not a running program you upload; it is a set of static
files you build.** `npm run build` compiles your JSX and modules into plain
HTML, CSS, and JavaScript in a `dist/` folder. There is no React "server." That
single fact is why deployment is cheap and simple: any host that can serve files
can serve your whole app.

Third, **the boundary between public and secret is a real, enforced line, and
you must know which side of it every value sits on.** Some things belong in Git
and some must never touch it (secrets, build output, dependencies). Some
environment variables are safe to ship to the browser and some would be a
catastrophe. Getting these boundaries right is not fussiness — a leaked key or a
committed secret is a genuine incident.

By the end of this topic SkillForge will be live at a public URL — in fact two
public URLs, because you will deploy it both to Vercel (a managed platform) and
to GitHub Pages (raw CI/CD), and see the trade-offs between them.

## Key concepts

### Version control with Git

Git turns a folder into a **repository**: your working files plus the complete
history of every snapshot you have taken. Each snapshot is a **commit** — a
saved state of the files you chose to track, stamped with a message that says
why you made it. Because commits are complete and permanent, you can compare any
two points in time and return to any earlier one.

```bash
git init                                   # start tracking this folder
git add .                                  # stage the current files
git commit -m "Initial commit: landing"    # save a snapshot
git log --oneline                          # see the history
git diff                                   # see uncommitted changes
git restore src/App.jsx                    # throw away changes to one file
```

The two commands that matter most for vibe coding are `git diff` (show me every
line that changed) and `git restore` (undo the changes to a file). Together they
let you review anything — including an AI agent's edits — and reject it in one
command.

### What Git must never track: `.gitignore`

Git faithfully tracks whatever you stage, including things that should never be
in history. A `.gitignore` file lists paths to leave alone. Three categories,
each for a different reason:

```gitignore
node_modules      # dependencies — reinstallable from package-lock.json, huge
dist              # build output — generated from source, regenerated on demand
.env.local        # secrets — API keys; a leak is permanent in history
```

The mental rule: **Git tracks what you author, never what a tool generates or
what must stay private.** Note the asymmetry with secrets — deleting a leaked
key in a later commit does *not* remove it from earlier commits; the only real
fix is to rewrite history and rotate the key. Far easier to never commit it.

### GitHub and remotes

A **remote** is a copy of your repository hosted somewhere else. `origin` is the
conventional name for your main remote — on GitHub.

```bash
git remote add origin https://github.com/<you>/skillforge.git
git push -u origin main     # upload commits; -u sets the default upstream
```

GitHub is more than backup. It is the interface every deployment tool in this
course plugs into: Vercel and GitHub Actions both *watch* your GitHub repo and
rebuild your site when you push.

### The build step

A browser cannot run JSX. `npm run build` compiles your source into static
assets:

```bash
npm run build     # src/ -> dist/ (minified HTML, CSS, hashed JS bundle)
npm run preview   # serve dist/ locally to test the production output
ls dist           # index.html + assets/index-<hash>.js + assets/index-<hash>.css
```

The hash in each filename changes when the content changes, so browsers can
cache aggressively and still pick up new versions instantly. `dist/` is your
entire app — no server inside it. This is why `dist/` is git-ignored: it is
derived from source, so the cloud rebuilds it fresh rather than trusting a copy
you committed.

### Environment variables and the `VITE_` prefix

An environment variable is a value injected into the build. Vite has one
security-critical rule: **only variables prefixed `VITE_` are exposed to browser
code — and those get inlined into the bundle every visitor downloads.**

```
VITE_NEON_DATA_API_URL=...   # public endpoint, safe — shipped to the browser
VITE_NEON_AUTH_URL=...        # public endpoint (RLS protects data) — safe
DATABASE_URL=postgresql://... # SECRET connection string — NEVER gets a VITE_ prefix
```

The prefix is a promise: "this value is safe for the whole world to see." The two
Neon endpoint URLs keep that promise — they are public addresses, not credentials.
The Neon **connection string** (`DATABASE_URL`) is the opposite: it carries the
database password and bypasses Row Level Security entirely, so it must live only in
server-side runtimes, never in anything `VITE_`. (You will use the two public URLs
for real in Topic 5; this topic just teaches the rule.)

Remember too that a `VITE_` value is baked into the bundle **at build time**, so it
is not something you can change at runtime — editing one on your host means you must
redeploy for it to take effect. You will do this when you ship the full-stack
SkillForge — database, auth and all — to Vercel in **Lab 6.5**.

### The SPA rewrite / base path

A built single-page app has exactly one HTML file. Client-side routing (Topic 6)
swaps components while changing the URL bar — fine until a user refreshes on a
deep link, at which point the browser asks the *server* for a file that does not
exist, and a naive host returns 404. Two hosts, two answers:

```json
// Vercel: vercel.json — send every path to index.html
{ "rewrites": [ { "source": "/(.*)", "destination": "/index.html" } ] }
```

```js
// GitHub Pages: no rewrite feature, but it serves under /<repo>/, so:
export default defineConfig({ base: process.env.VITE_BASE ?? '/', plugins: [react()] })
```

Vercel's rewrite is the clean solution; Pages needs the `base` path set *and* a
404-fallback workaround. This asymmetry is why the course treats Vercel as the
primary target.

## The labs

### Lab 2.1 — Git and GitHub

**What you do.** You turn `skillforge/` into a Git repository with `git init`,
write a `.gitignore` that excludes `node_modules`, `dist`, and every local env
file, make your first commit, and push everything to a new GitHub repo — either
with `gh repo create skillforge --public --source=. --remote=origin --push` or by
creating an empty repo on github.com and running `git remote add origin …` +
`git push -u origin main`.

**The vibe prompt.** You hand even the `.gitignore` to an AI agent — it knows the
standard patterns — asking specifically for the three ignore groups with a
comment explaining each, and explicitly *not* to ignore `package-lock.json`.
Then you compare its output to the lab's version. This is the vibe loop in
miniature: prompt, generate, read, correct.

**What to notice.** After the push, GitHub shows your `src/`, `package.json`, and
`.gitignore` — but *not* `node_modules` or `.env.local`. That absence is the
entire point. Verify it with `git ls-files | grep -i env` (should be empty or
only `.env.example`) and `git ls-files | grep package-lock.json` (exactly one
line — the lock file must be tracked; AI-generated ignore files sometimes drop it
by mistake).

**The concept payoff — the vibe-coding safety net.** This lab comes first for a
reason. The loop for every future AI edit is: **commit a known-good state →
prompt the agent → read the `git diff` (not just the result) → keep it with a
commit, or throw it away with `git restore`.** Reading the diff is how you catch
the regression the agent slipped into a file it never mentioned. Without version
control, "let the AI refactor it" risks your only copy. With it, every AI edit is
a reviewable proposal you can reject in one command. That is what makes vibe
coding safe rather than reckless — the single most important habit in the course.

### Lab 2.2 — Deploy to Vercel

**What you do.** First you demystify the build: `npm run build` to produce
`dist/`, then `npm run preview` to serve that production output locally and
confirm it matches the dev server. Then you deploy: sign into Vercel with GitHub,
**Add New → Project**, import `skillforge`, confirm Vercel auto-detected the
**Vite** preset (build command `npm run build`, output dir `dist`), and click
Deploy. You also add a `vercel.json` with an SPA rewrite and commit it.

**The vibe prompt.** Two uses. The main one is debugging a failed cloud build:
you paste the red lines of the Vercel log and ask the agent to diagnose the
*CI-specific* cause — case-sensitive imports (Linux vs macOS), a dep in the wrong
section, a missing `VITE_` var, a stale lock file — without rewriting your app.
The secondary one is generating the `vercel.json` rewrite.

**What to notice.** After you `git push` to `main`, Vercel rebuilds and updates
production automatically — no button. Push a branch or open a PR and Vercel builds
a separate **preview deployment** at its own URL and comments the link on the PR.
This is how teams review UI changes before they ship, and you get it free.

**The concept payoff.** Two big ideas land here. **A React app is a build
artifact, not a running program** — `dist/` is static files, there is no React on
a server, which is why hosting is trivial and why "works locally, fails in CI"
bugs exist (the cloud builds on a clean Linux box from your lock file). And **the
`VITE_` prefix is a security boundary**: anything `VITE_*` is inlined into the
browser bundle and readable by anyone, so the anon key may carry it (it is public
by design, guarded by Row Level Security) but the `service_role` key never may.
The `vercel.json` rewrite — "send every path to `index.html`" — is what will make
React Router survive a refresh in Topic 6.

### Lab 2.3 — GitHub Pages with GitHub Actions

**What you do.** You deploy the same app a second way, entirely inside GitHub.
You copy in a `.github/workflows/deploy.yml` and a modified `vite.config.js`,
set the repo's **Settings → Pages → Source** to **GitHub Actions**, and push. The
workflow builds the app in a cloud container and publishes it to
`https://<you>.github.io/skillforge/`.

The workflow is the current, correct shape: it triggers on push to `main` (plus
manual `workflow_dispatch`); grants least-privilege `permissions` (`contents:
read`, `pages: write`, `id-token: write`); uses a `concurrency` group so deploys
never race; and has two jobs. The **build** job runs `actions/checkout@v4`,
`actions/setup-node@v4` (Node 22, npm cache), `npm ci`, `npm run build` with
`VITE_BASE=/skillforge/`, then `actions/upload-pages-artifact@v3` with
`path: dist`. The **deploy** job `needs: build`, targets `environment:
github-pages`, and runs `actions/configure-pages@v5` + `actions/deploy-pages@v4`.

**The vibe prompt.** Hand-writing CI YAML is fiddly and version-sensitive —
ideal for an agent, but exactly where agents emit *stale* action versions. You
prompt for the full workflow with a precise spec and explicitly ask which action
versions it used so you can confirm they are current. When a run fails, you paste
the log and ask for the CI-specific cause (a missing permission, Pages source not
set, an out-of-date action, a wrong `VITE_BASE`).

**What to notice — the two classic gotchas.**

1. **The base path.** Pages serves under `/<repo>/`, not the domain root. If
   `base` stays `/`, the HTML loads but the JS bundle 404s and the page is blank.
   The fix is `base: process.env.VITE_BASE ?? '/'` in `vite.config.js`, with the
   workflow setting `VITE_BASE=/skillforge/` on the build step only. One config,
   two correct outputs: unset → `/` for Vercel and local dev, `/skillforge/` for
   Pages. Because `base` is baked in at build time, it must be decided when the
   build runs — hence the env var.
2. **SPA deep-link 404s.** Pages has no rewrite feature, so once Topic 6 adds
   routing, refreshing a deep link 404s. The two workarounds are copying
   `dist/index.html` to `dist/404.html` (Pages serves `404.html` for unknown
   paths, so the app boots) or using `HashRouter` (the route lives after `#` and
   never reaches the server). Both work; neither is as clean as Vercel's native
   rewrite — which is precisely why Vercel is the course's primary deploy target.

**The concept payoff.** You see CI/CD from the inside: a workflow is YAML that
says "on this event, spin up a clean container and run these steps." `npm ci`
(not `npm install`) gives a deterministic, lock-file-exact install so the build
never depends on someone's laptop. Splitting **build** (produce the artifact) from
**deploy** (publish it) keeps the privileged publish step small, which is why
`permissions` is spelled out to least privilege. You now understand both a
managed platform (Vercel) and a raw pipeline (Actions), fed by one shared config.

## Vibe-coding tips for this topic

- **Commit before you prompt — always.** This topic exists partly to establish
  the habit. A clean commit before any AI edit is what makes `git diff` and
  `git restore` meaningful. Treat "commit, then prompt" as one motion.
- **Read the diff, not just the result.** The agent tells you what it *intended*
  to change. `git diff` tells you what it *actually* changed. The gap between
  those two is where regressions hide. Audit the diff before you commit.
- **Config and CI are great AI tasks — with one caveat.** Agents know the
  standard shapes of `.gitignore`, `vercel.json`, and Actions workflows cold, so
  let them draft these. But they are trained on a mix of old and new tutorials,
  so they frequently emit **stale action versions** (`deploy-pages@v2`,
  `checkout@v3`). Always ask which versions it used, and verify against the
  current majors: `checkout@v4`, `setup-node@v4`, `upload-pages-artifact@v3`,
  `configure-pages@v5`, `deploy-pages@v4`.
- **Paste failing logs verbatim.** For a broken build, the single most effective
  prompt is the raw red log plus "this builds locally; what is the CI-specific
  cause?" That frames the problem correctly (environment difference, not app bug)
  and gets a targeted answer instead of a blind rewrite.
- **Make the agent explain the security boundary back to you.** When an agent
  touches environment variables, ask it to confirm which values are safe with a
  `VITE_` prefix and why. If it ever proposes putting a `service_role` or any
  secret key in a `VITE_` variable, that is a hard stop — you have caught a real
  security bug, which is exactly the "read and correct" half of the loop.
- **Let the agent write the `.gitignore`, but check the lock file.** A common AI
  miss is ignoring `package-lock.json`. Verify it stays tracked; it is what makes
  the cloud build reproducible.

## Topic 2 recap

| Concept | You now can... |
|---|---|
| Git repository & commits | Initialize a repo, stage and commit snapshots, and read the history with `git log`. |
| `.gitignore` | Keep dependencies, build output, and secrets out of Git — and explain why each is excluded. |
| The secret-leak asymmetry | Explain why a committed secret is permanent in history, and rotate a leaked key. |
| GitHub & remotes | Create a repo (CLI or web), wire up `origin`, and `git push` your work to the cloud. |
| Commit hygiene | Write clear, imperative, focused commit messages that make diffs useful later. |
| The vibe-coding safety net | Commit before prompting an AI, review its `git diff`, and `git restore` bad edits. |
| The build step | Run `npm run build` to produce `dist/`, and preview it with `npm run preview`. |
| React as static assets | Explain that a React app compiles to static HTML/CSS/JS with no server inside. |
| Deploy to Vercel | Import a GitHub repo, rely on the auto-detected Vite preset, and get automatic redeploys and per-branch previews. |
| The `VITE_` boundary | Decide correctly which env vars may ship to the browser and which must stay server-side. |
| SPA rewrite | Add a `vercel.json` rewrite so client-side routing survives refresh and deep links. |
| GitHub Actions & Pages | Author a correct, current workflow that builds and publishes to Pages on every push. |
| The base-path gotcha | Set Vite's `base` from an env var so one config serves both Vercel (`/`) and Pages (`/<repo>/`). |
| Deep-link 404 workarounds | Handle Pages' missing rewrite with the `404.html` trick or `HashRouter`, and say why Vercel's is cleaner. |


---


# Topic 3 — Improving Your App by Learning Core React Concepts

## What this topic is about

In Topics 1 and 2 you did something a little unusual: you built and deployed a real,
good-looking landing page for SkillForge Academy without fully understanding the code that
made it work. You prompted an AI agent, it produced a page, you shipped it. That is the
"vibe coding" loop, and it is genuinely powerful — but it stops halfway. The agent left you
with a landing page that *works* and code that you *cannot yet reason about*. If you tried
to change it, you would be guessing.

Topic 3 is where you close that gap. This is the "now understand and fix what the AI wrote"
topic. We take the vibe-coded landing page apart, look at each flaw the agent baked in, and
repair it using the core ideas that React is actually built from. By the end you will be
able to read a React file the agent generates and say, with confidence, "this component is
too big," "this `key` is wrong," "this input is uncontrolled," or "this derived value
should not be in state." That skill — reading and correcting generated code — is worth far
more than the ability to prompt, because prompting without reading is how bugs ship.

Here is the specific starting point. The agent gave us one enormous `App.jsx` with the
navbar, hero, course grid and footer all defined inline in a single file, and a
`CourseCard` component that takes **nine** separate props. The course grid renders **six**
nearly identical `<CourseCard>` elements by hand, each with the same nine attributes typed
out again. It runs. It is also exactly the kind of code that becomes unmaintainable the
moment you need to change anything. Every lab in this topic pays off one of these flaws:

- **Lab 3.1** steps back and explains *why* React exists at all — the difference between
  mutating the DOM by hand and describing UI with a Virtual DOM.
- **Lab 3.2** breaks the monolith into real components and fixes `CourseCard` to take one
  `course` object instead of nine props.
- **Lab 3.3** deletes the six copy-pasted cards and renders the list from data with
  `.map()`, `key`, and conditional rendering.
- **Lab 3.4** makes the catalogue interactive with a search box and category filters, and
  teaches the single most common mistake AI agents make: storing data that should be
  derived.

You already know HTML, CSS and a little JavaScript. You have never needed to know how React
turns your code into pixels. After this topic, you will.

## Key concepts

Before walking through the labs, here are the ideas the whole topic rests on, each with a
small snippet. Read these once now; they will make the labs click faster.

### JSX is JavaScript in disguise

The HTML-looking syntax in a React file is **JSX**, and it is not HTML. It is a compact
syntax for writing JavaScript function calls that build objects. When your build tool (Vite)
compiles this:

```jsx
<span className="badge">{category}</span>
```

it becomes roughly this:

```js
jsx('span', { className: 'badge', children: category })
```

That call returns a plain object — `{ type: 'span', props: { className: 'badge', children:
'Frontend' } }` — and *does nothing to the page by itself*. Understanding that JSX is "just
function calls returning objects" explains almost every JSX rule you will meet: why you
write `className` instead of `class` (`class` is a reserved word in JavaScript), why a
component returns one root element (a function returns one value), and why `{}` holds an
expression but not a statement (a function call argument is an expression).

### The Virtual DOM and reconciliation

Because a component returns a tree of those plain objects, React holds a lightweight,
in-memory copy of what the UI should look like: the **Virtual DOM**. When something changes,
React builds a fresh virtual tree, compares it to the previous one (**reconciliation**),
finds the minimal set of differences, and applies only those changes to the real DOM.

```jsx
// You never write DOM updates. You describe the UI for a value:
<span>{count}</span>
// count goes 0 → 1, React patches exactly one text node.
```

You describe *what* the UI is; React works out *how* to update the page. That is the entire
value proposition, and it is the theme of Lab 3.1.

### Components

A component is a function that returns JSX. That is the whole definition.

```jsx
export default function Hero() {
  return <header className="container"><h1>Level up your dev skills</h1></header>
}
```

You use it like a tag: `<Hero />`. Because it is a function, you can name it, move it to its
own file, reuse it, and understand it in isolation — which is why we split the monolith.

### Props

Props are the inputs a parent passes to a child. They flow **one way**, parent → child, and
they are **read-only** — a component may read its props but must never assign to them.

```jsx
function CourseCard({ course }) {
  const { title, price } = course   // read
  // course.price = 0  ← never do this: props are read-only
  return <h3>{title}</h3>
}
```

Passing one `course` object instead of nine loose props is the key refactor of Lab 3.2, and
it is deliberate: that object has the same shape as a database row you will fetch in Topic 5.

### Default exports and named exports

A module can export one **default** thing and any number of **named** things. The
convention this course follows: components are **default** exports, and small
utilities or hooks are **named** exports.

```jsx
// Navbar.jsx — a component, default export
export default function Navbar() { /* ... */ }
// import with no braces, and you may rename it freely:
import Navbar from './components/Navbar'

// utils.js — helpers, named exports
export function formatPrice(n) { return n === 0 ? 'Free' : `$${n}` }
// import with braces, using the exact exported name:
import { formatPrice } from './utils'
```

The single most confusing error in early React is `Element type is invalid ... got:
undefined`. Ninety per cent of the time it is a default-vs-named mismatch: the file did
`export default function Hero` but the import wrote `import { Hero }`, so `Hero` resolves
to `undefined`. Read the two lines together whenever you see that error.

### The `children` prop and composition

`children` is the special prop holding whatever you nest between a component's tags.

```jsx
function Section({ title, children }) {
  return <section><h2>{title}</h2>{children}</section>
}
// <Section title="Catalogue"><CourseGrid /></Section>
```

This is **composition over configuration**: instead of adding endless config props to
`Section`, you nest content inside it. Most good React APIs prefer this.

### Rendering lists with `.map()` and `key`

You turn an array of data into an array of elements with `.map()`, and give each element a
stable `key`:

```jsx
{courses.map((course) => (
  <CourseCard key={course.id} course={course} />
))}
```

`key` is a hint to React's reconciler so it can track *which element is which* across
renders. Use the data's own id, never the array index (Lab 3.3 shows the exact bug).

### Conditional rendering

Three idioms, each an expression:

```jsx
{almostFull && <span className="badge">Almost full</span>}      // show or nothing
{price === 0 ? 'Free' : `$${price}`}                            // one or the other
if (courses.length === 0) return <EmptyState />                 // early return
```

Mind the footgun: `{seats && ...}` renders a literal `0` when `seats` is `0`, because `&&`
returns its falsy left operand and React prints the number. Write `{seats > 0 && ...}`.

### Events

You attach handlers as props in JSX. React wraps native events in cross-browser
**synthetic events**.

```jsx
<button onClick={() => onSelect(category)}>{category}</button>
<input value={query} onChange={(e) => setQuery(e.target.value)} />
<form onSubmit={(e) => e.preventDefault()}>…</form>
```

Pass the *function*, not its result. Wrap in an arrow to pass an argument.

### Controlled vs uncontrolled inputs

An input can hold its own value in the DOM (**uncontrolled**), or React can own the value
and feed it in (**controlled**). You make it controlled with the `value` + `onChange` pair:

```jsx
// Uncontrolled — the DOM remembers the text; React cannot read or filter on it.
<input defaultValue="" />

// Controlled — React state is the single source of truth.
<input value={query} onChange={(e) => setQuery(e.target.value)} />
```

The controlled version is what lets `App` *use* what the user typed: because the value lives
in state, the filter can read it. This is why the two attributes always travel together —
`value` without `onChange` makes the input read-only (React warns), and `onChange` without
`value` makes it uncontrolled (React does not own the value).

### `useState` and derived data

`useState` gives a component a value React remembers plus a setter to change it.

```jsx
const [query, setQuery] = useState('')
```

Topic 4 goes deep on hooks. For now the crucial rule is about what state is *for*: store
genuine user inputs (`query`, `category`), and **compute** everything you can derive from
them during render — never store derived data in its own `useState`:

```jsx
// ✅ derived — a plain const, always in sync
const visible = courses.filter(c => c.category === category)
// ❌ never mirror it into state and sync with useEffect
```

## The labs

### Lab 3.1 — JSX and the Virtual DOM

**What you do.** You render a single teaching component, `DomVsReact`, that puts two
counters side by side. The left panel increments a number the vanilla-JavaScript way —
`document.getElementById('imperative-count').textContent = ...` — with no React state at
all. The right panel does the identical thing with `useState`. You click both, watch them
behave the same, then read the two implementations and feel the difference.

**The vibe prompt.** You ask the agent for a component with an "imperative" panel that
mutates a DOM node by hand and a "declarative" panel that uses `useState`, plus a throwaway
`App.jsx` that renders only `<DomVsReact />`. This is a good first prompt to practise
*reading*, because the two panels are short and the contrast is stark.

**What to notice when you read it.** Check that the agent wrote `className`, not `class`
(React 19 warns about `class`). Check that each component returns a single root element —
if it returns two siblings, it must wrap them in a Fragment `<>...</>`. Watch for the agent
using `innerHTML` in the imperative panel; prefer `textContent`, because `innerHTML` parses
its input as HTML and is the classic cross-site-scripting hole. And confirm `useState` is
imported from `'react'` with no default `React` import — under React 19's automatic JSX
transform you never need `import React`.

**The concept payoff.** JSX compiles to `jsx(...)` calls that return plain objects; your
component returns a *tree* of them — the Virtual DOM. When state changes, React builds a new
tree, diffs it against the old (reconciliation), and patches only what changed. The
imperative panel shows the alternative: the current number lives in a DOM string, and the
handler must know the exact node id to update. That is *how*-style code, and it is where
bugs live in a large app. The React panel is *what*-style code: you change a value and
describe the UI for it; React does the DOM surgery. Everything else — `className`,
single-root/Fragments, `{}` taking expressions not statements, automatic escaping of
interpolated text (your default XSS protection) and the cost of opting out with
`dangerouslySetInnerHTML` — falls out of the single fact that JSX is JavaScript.

**Why it comes first.** Every later lab is easier once you believe, in your bones, that you
describe UI rather than mutate it. The refactors in 3.2–3.4 are all applications of that one
shift.

### Lab 3.2 — Components and Props

**What you do.** You dismantle the monolith. `Navbar`, `Hero`, `Footer` each move to their
own file as default exports. You add `Section`, a layout component that renders a title and
then its `children`. You extract `CourseGrid`. And you perform the key refactor: change
`CourseCard` from nine flat props to a single `course` object. Then you rewrite `App.jsx` so
it simply composes the five components — it reads like a table of contents.

**The vibe prompt.** You instruct the agent to create each component as a default export
using the existing CSS classes, to make `Section` use `children`, and — stated in capitals,
because agents resist it — to give `CourseCard` **one** `course` prop rather than nine. Then
you have it rewrite `App` to compose everything.

**What to notice when you read it.** The most likely disappointment is that the agent keeps
the nine flat props, because that is what the old code had; insist on the object. Look for
any prop mutation (`course.title = ...`) — props are read-only, and mutating them is a bug
even when it seems to work. Verify default-vs-named export consistency: if a file does
`export default function Hero` but you import `{ Hero }`, the import is `undefined` and the
app renders nothing. Confirm the agent reused the shared design classes rather than
inventing new CSS. And make sure `Section` actually renders `{children}` — a common slip is
to add a `content` prop instead, which quietly drops the course grid.

**The concept payoff.** A component is just a function, so splitting the monolith buys you
everything functions buy: names, reuse, isolation, testability. Props are that function's
inputs, and they flow one way and are read-only — which is precisely what makes a React app
traceable, because a value only ever comes from *above*. The nine-props-to-one-object
refactor matters for three reasons: fewer things to thread and mis-order, a prop shape that
mirrors a real domain concept, and — the big one — a shape identical to the Neon Postgres row
you fetch in Topic 5, so the component will accept live data unchanged. `Section` teaches
composition over configuration: rather than piling config props onto a component to control
what it contains, you pass content in as `children` and keep the component tiny and generic.
The lab ends with a props-vs-state table so the boundary is clear before Topic 4 introduces
state proper: props are owned by the parent and read-only; state is owned by the component
and changeable via its setter.

### Lab 3.3 — Lists, Keys and Conditional Rendering

**What you do.** You delete the six hand-written cards and render the catalogue from the
shared `courses` array: `courses.map(course => <CourseCard key={course.id} course={course}
/>)`. `App` now owns the data and passes it to `CourseGrid` as a prop. Then you make each
card respond to its own data — an "Almost full" badge when `seats < 10`, a "Free" price when
`price === 0`, a disabled "Sold out" button when there are no seats — and give `CourseGrid`
an empty state for when the list is empty.

**The vibe prompt.** You ask the agent to replace the hardcoded cards with a `.map()` keyed
by `course.id` (explicitly *not* the index), to add the empty state, and to add the three
conditional pieces — including the instruction to guard the seats line with `seats > 0`, not
a bare `seats`, so a zero never renders as a literal `0`.

**What to notice when you read it.** The signature mistake is `key={index}`. It silences
React's warning while planting a real bug, so demand `key={course.id}`. Hunt for the `0 &&`
footgun: `{seats && <p>…}` prints a stray `0` for a sold-out course, because `&&` yields its
falsy left operand and React renders the number `0` (it skips only `false`, `null`,
`undefined`). Check that the empty state is a clean early return rather than a giant nested
ternary. Make sure `key` sits on the element the `.map()` returns, not on some inner `<div>`.
And confirm Free-vs-price uses a ternary expression, since an `if` statement cannot live
inside JSX.

**The concept payoff.** Rendering a list is nothing more than mapping data to elements;
React renders an array dropped inside `{}`. `key` exists so the reconciler can answer "is
this the same item as before, or a different one in the same slot?" With stable ids it
tracks items correctly through reorders and deletes; with index keys it matches by position,
and position lies the instant the list changes. The lab walks the concrete failure: delete
the first of `[A, B, C]` under index keys and React reuses `A`'s DOM node for `B`, dragging
along any internal state (a typed value, focus, a highlight) so the on-screen state no
longer matches the data. Stable keys fix it because React sees `A` removed and `B`, `C`
merely moved. Index keys are acceptable only for static lists that never reorder, filter or
delete and whose items hold no state — which a searchable catalogue is not, as Lab 3.4
immediately proves. Conditional rendering rounds out the lab with its three expression
forms — `&&`, ternary, early return — and the `0 &&` footgun made concrete.

### Lab 3.4 — Events and Forms

**What you do.** You make the catalogue interactive. You add a controlled search box and a
row of category buttons. `App` gains two pieces of state — `query` and `category` — and
computes the visible list by filtering. `SearchBar` and `CategoryFilter` are new components;
`CourseGrid` is unchanged but now receives the filtered array and shows its empty state when
nothing matches.

**The vibe prompt.** You ask for two `useState` hooks in `App`, a derived `visible` array
computed by filtering on both title and category, a controlled `SearchBar` (`value` +
`onChange`, form `onSubmit` calling `preventDefault`), and a `CategoryFilter` mapping
categories to buttons with `onSelect`. Critically, the prompt states in capitals that
`visible` must be a plain `const` computed during render — no `useState`, no `useEffect`.

**What to notice when you read it.** This is the lab with the highest-value bug to catch.
Watch for the agent introducing `const [visible, setVisible] = useState([])` plus a
`useEffect(() => setVisible(filter…), [query, category])`. That is derived state stored and
synced by an effect — the single most common mistake AI agents make in React. It creates a
second source of truth, renders stale on first paint, adds a dependency array you must
maintain, and doubles renders. The fix is to delete both and make `visible` a plain `const`.
Also check that the input is genuinely controlled (both `value` and `onChange`), that
handlers are *passed* not *called* (`onClick={() => onSelect(cat)}`, never
`onClick={onSelect(cat)}`), that the form calls `e.preventDefault()`, and that the mapped
category buttons carry a `key`.

**The concept payoff.** React events are declarative — you attach a handler as a prop and
React dispatches a synthetic (cross-browser) event. You pass the function, not its result,
and you wrap in an arrow to pass an argument. A controlled input makes React state the
single source of truth: `value` comes from state and every keystroke fires `onChange` to
update it, so the value lives where the rest of the component can read and filter on it.
And the headline lesson: derived data must be computed, not stored. `visible` is fully
determined by `courses`, `query` and `category`, so it is a plain `const` recomputed every
render — which means it is always correct and can never go stale. State is for genuine
inputs the user changes; everything downstream is derived. This is also the lab that ties
the whole topic together: `App` passes data down (`courses={visible}`) and handlers down
(`onChange`, `onSelect`), and children send changes back up by calling those handlers —
data down, events up, the same one-way flow from Lab 3.2 now made interactive.

## Putting it together: the data flow at the end of Topic 3

By the end of Lab 3.4 the whole app is one clean flow of data down and events up. It is
worth tracing once, end to end, because this shape repeats in every React app you will ever
build:

```jsx
function App() {
  const [query, setQuery] = useState('')          // 1. genuine input state
  const [category, setCategory] = useState('All') //    (the user changes these)

  const visible = courses.filter(/* uses query + category */)  // 2. derived, never stored

  return (
    <Section title="Course catalogue">
      <SearchBar value={query} onChange={setQuery} />               {/* 3. data + handler down */}
      <CategoryFilter selected={category} onSelect={setCategory} /> {/* 3. data + handler down */}
      <CourseGrid courses={visible} />                              {/* 4. derived data down */}
    </Section>
  )
}
```

Follow one keystroke all the way through. You type "r" in the search box (step 3). The
input's `onChange` fires and calls `setQuery('r')`. React marks `App`'s state as changed and
re-renders `App` (step 1). On that render, `visible` is recomputed from scratch — it is a
plain `const`, so it is guaranteed fresh (step 2). The new `visible` array flows down into
`CourseGrid` (step 4), which `.map()`s it into cards, each keyed by `course.id`. If the array
is empty, `CourseGrid`'s early return shows the empty state instead. At no point did any
child reach up and change `App`'s state directly; they only *called functions* `App` handed
them. Data flowed down; events flowed up. That single-direction discipline is what makes a
React app something you can reason about instead of debug by guesswork — and it is exactly
the property the original vibe-coded monolith did not have.

## Vibe-coding tips for this topic

- **Prompt for structure, not just output.** Agents optimise for "it runs," which often
  means one giant component. Put your architectural requirements *in the prompt*: "each
  component in its own file," "one `course` object prop, not nine," "`visible` must be a
  plain const, not state." You will still need to read and correct, but you will start
  closer.

- **Read for the four known-bad patterns.** In this topic they are: (1) a monolithic
  component that should be split, (2) `key={index}` on a list that changes, (3) an
  uncontrolled input (missing `value` or missing `onChange`), and (4) derived state stored
  in `useState` + `useEffect`. Train your eye to scan for these four every time.

- **Make the agent explain, then verify the explanation.** Ask "why `course.id` and not the
  index here?" A good answer mentions reconciliation and reordering. If the agent hand-waves,
  that is your cue to look harder — and now, after these labs, you can check the answer
  yourself.

- **Prefer expressions in JSX.** When an agent tries to jam logic into the markup with an
  `if`, redirect it to a ternary, an `&&`, or an early return — or to a `const` computed
  above the `return`. Statements do not belong inside `{}`.

- **Guard your `&&`.** Any time a numeric value gates rendering, insist on a comparison
  (`seats > 0 &&`) rather than the bare value (`seats &&`). It costs nothing and removes an
  entire class of "why is there a 0 on my page" bugs.

- **Match prop shapes to data shapes.** When you design a prop, think about where the data
  will come from later. `CourseCard({ course })` was chosen because Topic 5 hands you
  course-shaped rows. Designing for the future data shape is what lets the topics slot
  together without rewrites.

## Topic 3 recap

| Concept | You now can... |
|---|---|
| JSX compiles to `jsx()` calls | Explain that JSX is JavaScript returning plain objects, not HTML |
| Virtual DOM & reconciliation | Describe how React diffs a new tree and patches only what changed |
| Declarative vs imperative | Say *what* the UI should be instead of hand-mutating the DOM |
| JSX rules | Use `className`, one root / Fragments, and expressions (not statements) in `{}` |
| Automatic escaping / XSS | Trust JSX to escape text, and know what `dangerouslySetInnerHTML` costs |
| Components | Split a monolith into small, named, reusable function components |
| Props | Pass read-only data down one way and destructure it in the child |
| One `course` object prop | Refactor nine flat props into one object that matches a DB row |
| `children` & composition | Build layout components that wrap arbitrary nested content |
| Default vs named exports | Match imports to exports and avoid `undefined` component errors |
| Lists with `.map()` | Render an array of data as an array of elements |
| `key` | Give list items stable identity with `course.id` and avoid the index-key bug |
| Conditional rendering | Use `&&`, ternary and early return — and dodge the `0 &&` footgun |
| Events | Wire `onClick`/`onChange`/`onSubmit`, pass args, and `preventDefault()` |
| Controlled inputs | Bind `value` + `onChange` so React owns the form state |
| `useState` (preview) | Store genuine user inputs and trigger re-renders with a setter |
| Derived data | Compute filtered/sorted lists in render — never mirror them into state |

You started this topic with a landing page you could ship but not change. You end it able to
read the code the AI wrote, name what is wrong with it, and fix it from first principles.
The SkillForge catalogue is now a proper component tree with search and filtering — and,
just as importantly, *you understand every line of it*. Topic 4 takes the `useState` you
previewed here and goes deep into hooks, giving the app real interactive state: a theme
toggle, an enrollment cart, and effects that talk to the outside world.


---


# Topic 4 — React Hooks (The Vibe Way)

## What this topic is about

In Topics 1–3 you built SkillForge Academy up from a single file into a set of
clean, reusable components: a `Navbar`, a `Hero`, a `CourseGrid` that maps over
real data, a `SearchBar` and a `CategoryFilter`. But everything you built was, in
one important sense, *dead*. The page rendered once and sat there. The search box
and category filter worked because Topic 3 gave `App` two small pieces of state,
but nothing else on the page could remember anything, respond to a click in a
lasting way, or change over time.

Topic 4 is where SkillForge comes alive. By the end you will have an enrollment
cart that fills as you click, remembers itself across page refreshes, and shows a
running total; a live countdown to when enrollment "closes"; a search box that
focuses itself and responds to a keyboard shortcut; a dark-mode toggle that themes
the whole app; and a search filter that waits politely for you to stop typing.
Every one of those features is powered by a **hook**.

A hook is a special kind of function — its name always starts with `use` — that
lets a plain function component do things plain functions cannot: remember values
between renders, run code after the screen updates, reach into the browser's DOM,
and tap into app-wide shared state. React ships a handful of built-in hooks, and
this topic covers the five that matter most: `useState`, `useEffect`, `useRef`,
`useContext` and `useReducer`. Then it teaches you the real prize — how to package
your own logic into **custom hooks** that you write yourself.

Because this is a *vibe-coding* course, the goal is not just to make these features
work. An AI agent can generate a `useState` cart in seconds. The goal is that when
it does, you can **read** the generated code, recognise the concept underneath,
spot the bug the agent slipped in (it will), and correct it. Hooks are the single
area where AI coding assistants make the most mistakes — mutating state, forgetting
effect cleanup, using an effect to compute derived data, wrapping components in the
now-obsolete `forwardRef`. Every lab in this topic pairs a "generate it with a
prompt" step with a "now read what it wrote" step, so you leave able to *audit*
hook code, not just accept it.

## Key concepts

### What a hook is, and the Rules of Hooks

A hook is a function starting with `use` that "hooks into" React's internal
machinery for a component. The two you will lean on constantly are `useState` (to
remember a value) and `useEffect` (to run side effects), but they all follow the
same two rules:

1. **Only call hooks at the top level** of a component or another hook — never
   inside an `if`, a loop, or a nested function.
2. **Only call hooks from React functions** — components, or other custom hooks.

The *why* behind rule 1 is the key to never being confused by it. React does not
know the *names* of your hooks; it tracks them purely by **call order**. The first
`useState` in a component is "state slot 1", the second is "slot 2", every render.

```jsx
function Example() {
  const [a, setA] = useState(0)   // slot 1
  const [b, setB] = useState('')  // slot 2
  // React remembers: slot 1 → a's value, slot 2 → b's value, by position.
}
```

If you hid the first `useState` behind an `if` that was sometimes false, the slots
would shift on the next render and React would hand slot 1's value to `b`. That is
why hooks must be called unconditionally, in the same order, every time.

### `useState` — remembering a value

```jsx
const [cart, setCart] = useState([])
```

`useState` returns a pair: the current value, and a setter. Calling the setter
schedules a **re-render** with the new value. Two ideas make or break your use of
it. First, **state is a snapshot**: inside one render, `cart` is a fixed value, not
a live variable that changes when you call `setCart`. Second, use the **updater
form** when the next value depends on the last one:

```jsx
setCart((prev) => [...prev, id])   // reads the LATEST value; safe if called twice
```

### Immutable updates

React decides whether to re-render by comparing the new state's *reference* to the
old one. Mutating in place keeps the same reference, so React sees no change:

```jsx
cart.push(id)              // ❌ same array — no re-render, click looks broken
setCart([...cart, id])     // ✅ new array — React sees the change
```

Always build a new array/object with spread, `filter`, or `map`.

### `useEffect` — side effects

A **side effect** is anything that reaches outside React: setting the document
title, reading `localStorage`, starting a timer, later fetching from a server.
Those belong in `useEffect`, which runs *after* render:

```jsx
useEffect(() => {
  document.title = `SkillForge (${cart.length})`
}, [cart])   // dependency array: re-run only when cart changes
```

The dependency array has three forms: **omitted** (run after every render), **`[]`**
(run once, on mount), and **`[deps]`** (re-run when a listed value changes). If an
effect *starts* something, it must *stop* it in a returned **cleanup function**:

```jsx
useEffect(() => {
  const id = setInterval(tick, 1000)
  return () => clearInterval(id)   // runs before the next effect and on unmount
}, [])
```

### `useRef` — a box that survives renders without causing one

```jsx
const ref = useRef(null)
```

`useRef` returns a stable `{ current }` object. Writing `ref.current = x` does
**not** re-render — the exact opposite of state. It has two jobs: reaching into the
DOM (`<input ref={ref}>` then `ref.current.focus()`), and holding a mutable value
you want to remember but not display (a render count, a timer id).

### `useContext` — read shared state anywhere

Context is a channel through the component tree. You broadcast a value with a
Provider and read it, at any depth, with `useContext` — no props threaded in
between. It solves **prop drilling**. It is *dependency injection*, not a state
manager.

```jsx
const value = useContext(CartContext)
```

### `useReducer` — state via a pure function

```jsx
const [cart, dispatch] = useReducer(cartReducer, [])
dispatch({ type: 'ADD', id })
```

State transitions live in a pure `reducer(state, action) => newState` function.
Prefer it over `useState` when several fields change together, the next state
depends on the previous, or you have named operations worth testing.

### Custom hooks — your own reusable logic

A custom hook is just a function named `useX` that calls other hooks. It shares
**logic**, never **state** — two components calling the same hook each get their
own independent state.

```jsx
function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}
```

## The labs

### Lab 4.1 — State with `useState`

**What you do.** You make SkillForge interactive for the first time. Each course
card gets an **Enroll** button; clicking it adds the course's id to a cart, and the
button flips to **Remove**. A `CartSummary` panel shows the count and the total
price. The cart is an array of ids that lives in `App`.

**The vibe prompt** asks the agent to put the cart in `App` as `useState`, give it
immutable `enroll`/`remove` using the updater form, make `CourseCard` a "dumb"
component that receives `enrolled` plus callbacks, and derive the total during
render.

**What to notice.** The three classic AI mistakes are all visible here if you look:
mutation (`cart.push`), reading a stale snapshot (`setCart([...cart, id])` instead
of `setCart(prev => …)`), and putting the state in the wrong place (inside
`CourseCard`, so each card gets its own private cart and the summary can never see
them). Read the diff for `.push(`, for the `prev =>` form, and for *where* the
`useState` landed.

**The concept payoff.** This lab teaches the two foundational truths of React
state — that **state is a snapshot** you must not mutate, and that changing it means
*replacing* it and letting React re-render — plus the structural habit of **lifting
state up**: shared state belongs in the closest common parent, which passes data
down as props and receives events up as callbacks. The prop drilling this creates
(`App → CourseGrid → CourseCard`) is deliberately a little annoying; that annoyance
is the setup for Context in Lab 4.4.

### Lab 4.2 — Side effects with `useEffect`

**What you do.** Three concrete effects. (a) The browser tab title tracks the cart
count. (b) The cart is saved to `localStorage` on every change and restored with
**lazy initial state**, so a refresh no longer empties it. (c) A new `Countdown`
component shows "Enrollment closes in HH:MM:SS", ticking every second with
`setInterval` — and cleaning that interval up.

**The vibe prompt** spells out all three effects, insists on lazy init for the
restore, insists on cleanup for the interval, and explicitly forbids using an
effect to compute the cart total.

**What to notice.** The countdown is the litmus test: does the effect `return () =>
clearInterval(id)`? Without it, the timer stacks up and starts skipping seconds
after any re-render — and you can *see* this in development because **StrictMode**
double-invokes effects on mount precisely to expose missing cleanup. Also check the
dependency arrays are `[cart]` (not `[]`, which would never update), and that the
total is still derived during render.

**The concept payoff.** You learn what a side effect is and why it lives outside
render; the three forms of the dependency array; the cleanup function and exactly
*when* it runs (before the next effect and on unmount); why StrictMode's
double-invoke is a feature, not a bug; and — the single most valuable lesson in the
whole topic — the **derived-state anti-pattern**. Using `useEffect` to sync a value
you could compute during render is the number-one mistake AI agents make with
hooks. If a value can be computed from state you already have, compute it in the
render body; reach for `useEffect` only to synchronise with the world *outside*
React. (Actual data fetching is a side effect too, but it has enough subtlety that
it gets its own treatment in Topic 5.)

### Lab 4.3 — Escape hatches with `useRef`

**What you do.** You add the finishing touches, all with one hook doing two jobs.
The search input focuses itself on mount and whenever you press `/`; a "Browse
courses ↓" button smooth-scrolls the grid into view; and a `RenderCounter` badge
shows how many times it has rendered — updating without ever *causing* a render.

**The vibe prompt** asks for `searchRef` and `gridRef`, focus-on-mount, a global
`/` shortcut with a cleaned-up listener, an imperative `scrollIntoView`, and a
ref-based render counter — and explicitly says **not** to use `forwardRef`.

**What to notice.** The giveaway that an agent is working from old training data is
that it wraps `SearchBar` in `forwardRef`. In React 19, `ref` is a normal prop — you
just destructure `{ ref }` and put it on the input. Also watch for reading
`ref.current` during render (it is `null` before mount — crashes), for a missing
`removeEventListener` cleanup on the `/` shortcut, and for the misuse of storing the
search *text* in a ref (it is displayed, so it must be state).

**The concept payoff.** You learn that `useRef` returns a stable `{ current }` box
for the component's whole life, that changing `.current` does **not** re-render
(the defining contrast with `useState`), and that refs are React's sanctioned
**escape hatch** from its declarative model into the imperative DOM — for focus,
scroll, media playback and measurement, and nothing more. You also see the modern
**`ref`-as-a-prop** rule and learn to recognise obsolete `forwardRef` in generated
code.

### Lab 4.4 — Global state with `useContext` + `useReducer`

**What you do.** You lift the two genuinely global pieces of state — the theme and
the cart — into React **Context**. A `ThemeProvider` + `useTheme()` power a
dark/light toggle in the `Navbar` that themes the whole app and remembers the
choice. A `CartProvider` + `useCart()` move the cart into a `useReducer` with named
actions `ADD`, `REMOVE`, `CLEAR`. `CourseCard` and `CartSummary` now read the cart
directly, and `App` stops passing cart props around.

**The vibe prompt** asks for both context files with the custom-hook guard pattern,
a memoised provider value, a pure reducer with a throwing `default`, the providers
wrapping `<App/>` in `main.jsx`, and the consumers rewired.

**What to notice.** Is the provider `value` wrapped in `useMemo`? An inline object
re-renders every consumer on every render. Is there an `if (!ctx) throw` guard in
each hook? Is the reducer **pure** — returning new arrays, never mutating, no side
effects? And did the agent *over-reach*, sweeping `search`/`category` into Context
too? Those are local to `App`; Context is for app-wide concerns only.

**The concept payoff.** You learn what prop drilling is and what Context actually
solves — and, just as important, what it does *not*: it is **dependency injection**,
not a state manager. You meet `createContext` / `<Provider value>` / `useContext`,
the custom-hook guard, and the re-render caveat that `useMemo` fixes. On the reducer
side you learn when `useReducer` beats `useState` (several fields changing together,
next-depends-on-previous, named and testable actions) and the ironclad rule that
reducers must be **pure**.

### Lab 4.5 — Write your own hooks

**What you do.** You extract two custom hooks. `useDebounce(value, delay)` returns a
value that only updates after typing pauses; you wire it into the search box so the
grid filters 300 ms after you stop. `useLocalStorage(key, initial)` is a drop-in
replacement for `useState` that also persists; you plug it into `CartContext` so
the cart survives a refresh again — with the persistence logic now living in one
reusable hook instead of a bespoke effect.

**The vibe prompt** asks for both hooks (with the right return shapes and cleanup),
wires `useDebounce` into `App` with a `pending` hint, and swaps `CartContext` to
`useLocalStorage` while keeping the same pure reducer.

**What to notice.** Does `useDebounce` clean up its timeout? Does `useLocalStorage`
return the `[value, setValue]` **tuple** so it slots in like `useState`? Is the
initial state lazy? And watch for the near-universal misconception — in comments or
code — that two components using the same hook share a value. They do not.

**The concept payoff.** You learn that a custom hook is *just a function named `useX`
that calls other hooks*, that it shares **logic and never state** (each caller gets
its own), the return-shape conventions (tuple like `useState`, object for many
fields), and how to *spot* extractable logic — a `useState`+`useEffect` pair that
keeps recurring is a hook waiting to be named. The lab also closes a loop: the
cleanup in `useDebounce` is the very same pattern as the `Countdown` interval in Lab
4.2, and the reducer from 4.4 survives untouched because a reducer is just a pure
function you can drive with any setter.

## Vibe-coding tips for this topic

Hooks are where AI coding assistants are least reliable, so this topic is the best
place to build the read-and-correct habit. A field guide to the mistakes you will
actually see:

- **Mutation instead of replacement.** Agents love `array.push(...)` and
  `object.field = ...` inside state updates. Grep every generated state update for
  `.push(`, `.splice(`, `.sort(` and direct index assignment. The fix is always a
  new value: spread, `filter`, `map`.
- **`useEffect` for derived state.** The most common hook mistake, full stop. If you
  see `useState` for a value plus a `useEffect` that `setState`s it from other
  state, delete both and compute the value during render. Effects are for
  synchronising with the outside world, not for deriving data.
- **Missing cleanup.** Any effect that starts a timer, adds an event listener, or
  opens a subscription must return a cleanup. Missing cleanup passes a quick
  eyeball test and then leaks in production. StrictMode's dev double-invoke is your
  early-warning system — if something misbehaves only after a hot reload, suspect a
  missing cleanup.
- **Stale closures.** `setCount(count + 1)` called twice in one handler only
  increments once, because both reads see the same snapshot. Prefer the updater
  form `setCount(c => c + 1)` whenever the next value depends on the previous.
- **Obsolete `forwardRef`.** React 19 made `ref` a normal prop. Generated code
  still wraps components in `forwardRef` because most training data predates the
  change. It works, but it is dead ceremony — recognise it and simplify.
- **Inline Context values.** `value={{ ...}}` on a Provider re-renders every
  consumer on every render. Look for `useMemo` around provider values.
- **Over-reaching for Context.** Not every piece of state is global. If an agent
  moves local UI state into Context, pull it back into a local `useState`.

The workflow that makes all of this safe is the one from Topic 2: **commit before
you prompt.** Get to a known-good state, let the agent generate, then read the
*diff* — not just the running result. The app can look fine and still hide a
mutated array or a leaked interval that will bite you later. Reading the diff
against the concepts in this topic is exactly the skill these labs train.

One more habit: after an agent generates a component, ask yourself "is there a
`useState`+`useEffect` block here that I have seen before?" If yes, prompt it to
"extract that into a custom hook." That single instinct turns sprawling generated
code into something reusable and testable — and it is only possible because you now
understand what the hooks underneath are doing.

## Topic 4 recap

| Concept | You now can… |
|---|---|
| Hooks & the Rules of Hooks | Explain that hooks are tracked by call order, and call them only at the top level of components/hooks. |
| `useState` | Hold state, update it immutably, and use the `prev =>` updater form to avoid stale-snapshot bugs. |
| Lifting state up | Decide where shared state should live and pass data down / events up. |
| `useEffect` | Run side effects after render, choose the right dependency array, and pair every start with a cleanup. |
| Derived vs. effect state | Compute values during render instead of syncing them with an effect — the #1 anti-pattern avoided. |
| StrictMode | Read its dev double-invoke as a cleanup smoke-test rather than a bug. |
| `useRef` | Reach into the DOM for focus/scroll/measure, and hold mutable values that survive renders without causing them. |
| `ref` as a prop | Forward refs in React 19 without `forwardRef`, and spot the obsolete pattern in generated code. |
| `useContext` | Remove prop drilling with a Provider + a guarded custom hook, and memoise the provider value. |
| `useReducer` | Model multi-action state as a pure reducer, and know when it beats `useState`. |
| Custom hooks | Extract recurring `useState`+`useEffect` logic into reusable `useX` functions with sensible return shapes. |
| Reading AI code | Audit generated hook code for mutation, missing cleanup, derived-state effects, and obsolete `forwardRef`. |


---


# Topic 5 — Integrating APIs and Data into Your React App

## What this topic is about

Up to now, SkillForge Academy has been a pretend app. The course catalogue lived
in a JavaScript array you typed by hand (`src/data/courses.js`). Nothing was
saved anywhere. If a visitor "enrolled", the enrolment vanished the moment they
closed the tab. That was the right way to learn React — one less moving part — but
it is not an application. An application talks to the outside world: it reads data
it did not author, it writes data that survives a refresh, and it knows who is
using it.

This topic connects your React front end to real data over the network. You will
do it in four deliberate steps, each one a lab:

1. **Read from a public API** you don't own (`jsonplaceholder.typicode.com`),
   using the browser's built-in `fetch`. This is where you meet the shape of every
   network read: the three states, the race conditions, the cancellation.
2. **Stand up a real backend** with Neon — serverless Postgres with an
   auto-generated, PostgREST-compatible Data API — and swap the local `courses`
   array for a live database read.
3. **Write** to that database: create, update and delete enrolment records. This
   is where the app stops being read-only.
4. **Add authentication** with Neon Auth, so the app knows who each user is and
   can keep each person's data separate and safe.

A theme runs through all four: **the network is not your computer.** It is slow,
it fails, it answers out of order, and — once real users and real data are
involved — it must be secured. React is happy to render a list; the hard,
valuable part is everything around the render: the loading state, the error
branch, the stale response you have to throw away, the row a stranger must not be
allowed to read. Beginners (and AI code generators) skip these and ship demos that
fall over the first time the Wi-Fi hiccups. You are going to build the habits that
separate a demo from software.

### How this fits the vibe-coding loop

Every lab still runs the loop you have practised since Topic 1:
**Prompt → Generate → Read → Understand → Correct.** The data layer is, if
anything, where the loop matters *most*. An AI agent will cheerfully write you a
`fetch` with no error handling, a Neon query that ignores the returned `error`,
an `update` with no `WHERE` clause, a table read that fails because nobody granted
the role any privileges, or an auth provider that flashes "logged out" at
logged-in users on every page load. None of these throw a red error in your face
during a quick demo. They are the kind of bug that surfaces in front of a real
user, on a bad connection, with real data on the line. The whole point of the
"🔍 Read what the AI wrote" sections in this topic is to teach you to spot exactly
these omissions before they ship.

## Key concepts

### The three states of every remote read

The most important idea in this whole topic is also the simplest. Any time you ask
another computer for data, there are three possible situations, not one:

```
loading ──▶ success (you have the data)
        └─▶ error   (you will never get it)
```

You start in **loading**: the request is out, nothing has come back. Then you land
in exactly one of two places — **success**, where you have data to render, or
**error**, where something went wrong and you must say so. A correct component
renders something sensible in all three:

```jsx
if (loading) return <Skeletons />
if (error) return <p className="error">{error}</p>
return <Data items={data} />
```

The trap is thinking of a fetch as merely "get the data" — one state, the happy
one. That mental model produces code that renders `data.map(...)` while `data` is
still `null` (crash) or shows a permanently blank space when the request fails (no
error branch). Hold the three-states picture in your head for the entire topic; it
reappears for `fetch`, for Neon reads, for writes, and even for authentication
(where the third state is "I don't know yet if you're logged in").

### `fetch`, `async`/`await`, and `response.ok`

`fetch(url)` is the browser's built-in way to make an HTTP request. It returns a
Promise, so you `await` it:

```js
const res = await fetch(url)
if (!res.ok) throw new Error(`Request failed with status ${res.status}`)
const data = await res.json()
```

Two things surprise people. First, `fetch` resolves to a `Response` object, not to
your data — you call `res.json()` (also async) to get the parsed body. Second, and
this one bites everyone: **`fetch` only rejects on a *network* failure** (offline,
DNS error, blocked by CORS). A `404 Not Found` or a `500 Server Error` is, as far
as `fetch` is concerned, a perfectly successful round trip — the promise
*resolves*. The only signal that something went wrong is `res.ok` (true for status
200–299). If you skip the `res.ok` check and go straight to `res.json()`, you will
happily parse an error page and render nonsense. Always gate on `res.ok`.

### Why a `useEffect` callback must not be `async`

The natural-looking code is wrong:

```jsx
// ⛔ wrong
useEffect(async () => {
  const res = await fetch(url)
  setData(await res.json())
}, [])
```

React looks at what your effect *returns*. If it returns a function, React treats
that function as **cleanup** and calls it before the next run and on unmount. But
an `async` function *always* returns a Promise — never a function — so React can't
use it for cleanup, and you lose the ability to cancel the request. There are two
correct patterns. Either define an async function *inside* the effect and call it:

```jsx
useEffect(() => {
  async function run() {
    const res = await fetch(url)
    setData(await res.json())
  }
  run()
}, [url])
```

or use a `.then()` chain. This course uses the inner-function pattern throughout.

### Race conditions and `AbortController`

Networks do not answer in the order you ask. If a value the effect depends on
changes quickly — imagine a search box firing one request per keystroke — several
requests are in flight at once, and whichever *finishes last* sets the state. That
might be an **older** request, so you end up showing stale results for the current
input. The cure is to cancel the previous request when the effect re-runs:

```jsx
useEffect(() => {
  const controller = new AbortController()
  fetch(url, { signal: controller.signal })
    .then(/* ... */)
  return () => controller.abort() // cleanup cancels the in-flight request
}, [url])
```

`AbortController` gives you a `signal` you hand to `fetch`, and an `abort()` method
you call in the effect cleanup. Aborting a request makes it throw an `AbortError`,
which you deliberately ignore — it means "this request was replaced", not "this
request failed". This is the same cleanup discipline you met in Topic 4 with
`clearInterval`: a side effect you start, you must be able to stop.

### The custom hook: `useFetch`

Every remote read has the same skeleton — loading/error/data state, an effect, a
fetch, a cleanup. Writing that by hand in every component is repetitive and
error-prone. So you extract it once into a custom hook (the technique from Lab
4.5):

```js
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(() => { /* fetch + abort, set the three states */ }, [url])
  return { data, loading, error }
}
```

Now a component is just `const { data, loading, error } = useFetch(url)`. The
machinery lives in one tested place; the component only decides what to render.

### Neon: serverless Postgres + a Data API + auth

Neon is serverless PostgreSQL. On its own that is just a database, but two
features you switch on in the Console turn it into a browser-ready backend with no
server code from you:

- the **Data API** — a REST API automatically generated in front of your tables.
  It is **PostgREST-compatible**, so `neon.from('courses').select('*')` becomes a
  secure HTTPS request that runs SQL and returns JSON, and you get the whole
  PostgREST query language: `.eq()`, `.order()`, `.single()`, `.maybeSingle()`,
  `.insert()`, `.update()`, `.delete()`;
- **Neon Auth** — a login system (Better Auth under the hood) that issues signed
  tokens.

You install one package — `@neondatabase/neon-js` (currently beta, 0.6.x) — and
create one client in `src/lib/neon.js` that does both jobs:

```js
import { createClient } from '@neondatabase/neon-js'
import { BetterAuthReactAdapter } from '@neondatabase/neon-js/auth/react/adapters'

export const neon = createClient({
  auth: { url: authUrl, adapter: BetterAuthReactAdapter() },
  dataApi: { url: dataApiUrl },
})
```

For a front-end developer this is enormous leverage: your React app gets a proper
relational database and real logins without you standing up and securing a server.

### The two public URLs, and the one secret you must hide

Your app is configured with two environment variables:

```
VITE_NEON_DATA_API_URL=https://ep-xxx.<region>.aws.neon.tech/neondb/rest/v1
VITE_NEON_AUTH_URL=https://ep-xxx.<region>.aws.neon.tech/neondb/auth
```

Both are **public endpoints** and are *meant* to ship in the JavaScript bundle,
where anyone can read them. That feels wrong until you see the security model:
these URLs only say "here is the door". What a visitor may actually *do* once they
reach it is decided entirely on the server by GRANTs and Row Level Security
(below). The URL gets you to the door; the server decides which rooms you enter.

There is exactly one thing that must **never** leave the server: your Neon
**connection string** (`DATABASE_URL`) — the one with the database password. It
connects with a powerful role and **bypasses Row Level Security completely**. Put
it in a `VITE_` variable and Vite bakes it into the public bundle, handing every
visitor the keys to the whole database. The rule is simple: the browser gets the
two public URLs and nothing else.

### The two failure channels: query error resolves, network error rejects

This is the single most important Neon habit, and the one AI code most often gets
wrong. A Neon Data API call can fail in **two different ways**, and they surface
through two different channels. You have to handle both.

**Channel 1 — the query error.** The request reached the server and the server
said no: a wrong column name, a missing GRANT, a row blocked by Row Level
Security. Here neon-js does *not* throw. The promise **resolves** to an object with
two fields:

```js
const { data, error } = await neon.from('courses').select('*')
if (error) {
  // handle it — data is null here
} else {
  // use data
}
```

A bare `try/catch` never fires for these, so **you** must write `if (error)` after
every call. Forget it and failures become invisible: the UI simply shows nothing,
with no clue why.

**Channel 2 — the network error.** The request never reached a server at all: a
typo in `VITE_NEON_DATA_API_URL`, DNS failure, an offline laptop, a CORS preflight
that Neon refused. There is no HTTP response to hang an `error` field on, so the
promise **rejects**, exactly as `fetch` does. Now the opposite bug bites. Your
`if (error)` line never runs, your `setLoading(false)` never runs, and the
component sits on its loading skeleton *forever*, showing nothing and reporting
nothing.

Handle both with one code path. Convert the query error into a thrown error so a
single `catch` sees everything, and stop the spinner in a `finally` so it stops no
matter which way the call died:

```js
try {
  const { data, error } = await neon.from('courses').select('*').order('id')
  if (error) throw new Error(error.message)   // channel 1 -> same place as...
  setCourses(data)
  setError(null)
} catch (err) {                                // ...channel 2 lands here
  setError(err.message)
} finally {
  setLoading(false)                            // always runs
}
```

Whenever you review AI-generated Neon code, check both: did it check `error`, and
is there a `catch` plus a `finally`? Agents reliably produce the first half and
omit the second. Channel 2 is the one a classmate hits by mistyping one character
in `.env.local` — and without the `finally`, the only symptom is a skeleton that
shimmers forever.

### GRANTs vs RLS — the two gates in front of every row

This concept has **no Supabase equivalent**, it is Neon's number-one gotcha, and
understanding it will save you an afternoon. When you enable the Data API, Neon
creates two Postgres roles:

- **`anonymous`** — every request that arrives **without** a login token;
- **`authenticated`** — every request that arrives **with** a valid Neon Auth
  token.

The crucial fact: **`anonymous` starts with no privileges at all.** There are two
independent gates in front of any row, and a request must pass *both*:

1. A **GRANT** answers *"may this role touch this table at all?"*
   ```sql
   grant select on public.courses to anonymous;
   ```
2. A **policy** (Row Level Security) answers *"which rows may it see?"*
   ```sql
   create policy "courses are readable by everyone"
     on public.courses for select to anonymous, authenticated using (true);
   ```

The relationship between them is the part people miss: **RLS can only ever
*narrow* what a GRANT allows — it can never widen it.** So the two failure modes
are distinct and diagnostic:

- A table with a *flawless* SELECT policy but no GRANT returns
  **`permission denied for table courses`**. The policy would have let you in;
  you never got past the privilege check.
- A table with a GRANT but RLS enabled and *no matching policy* returns an **empty
  result with no error** — deny by default, every row invisible.

You need both, and `neon/schema.sql` sets up both. This is *why* the signed-out
catalogue read works: `courses` has `GRANT SELECT ... TO anonymous` **and** a
policy of `using (true)`. And it is why the `enrollments` table — granted only to
`authenticated` — refuses an anonymous write. Think of the GRANT as "privileges:
may this role touch the table" and the policy as "which rows"; a correct table
answers yes to the first for the roles you intend, then constrains the second.

### CORS and allowed origins

**Neon Auth enforces CORS**, and this is a guaranteed classroom blocker if you do
not know about it. When your app calls the Auth URL (to resolve a session, sign
in, or sign up), the browser first sends a *preflight* request asking Neon "is
this origin allowed?". If your origin is not on Neon's allow-list, the preflight
fails with *"No 'Access-Control-Allow-Origin' header"* and the call never happens.

The tell is that this produces a **CORS error in the console, not a JavaScript
stack trace** — so it looks nothing like a bug in your React code, and no amount
of React debugging will fix it. The fix is always in the Neon Console: add your
origin to the allowed / trusted origins.

- In development, add `http://localhost:5173` (Vite's default dev origin).
- When you deploy in Topic 6, add your Vercel domain too.

Do this early — in Lab 5.2 — so it is already in place by the time the first auth
call fires in Lab 5.4.

### CRUD: four verbs, four methods

Almost everything an app does to data is Create, Read, Update or Delete, and
neon-js gives you exactly one method per verb:

```js
neon.from('enrollments').insert({ ... })                  // Create
neon.from('enrollments').select('*')                      // Read
neon.from('enrollments').update({ status }).eq('id', id)  // Update
neon.from('enrollments').delete().eq('id', id)            // Delete
```

Once you see that mapping, a data layer stops being intimidating — it is four small
functions, each one query.

### Filters, and the dangerous missing `.eq()`

PostgREST (the engine behind the Data API) applies your operation to **every row
the query matches**, not to "the row you had in mind". For a `select` with no
filter that just means "read everything", usually harmless. But an `update` or
`delete` with no filter *writes* to every matching row, and there is no undo:

```js
// ⛔ rewrites the status of EVERY row you're allowed to touch
await neon.from('enrollments').update({ status: 'cancelled' })

// ✅ one row
await neon.from('enrollments').update({ status: 'cancelled' }).eq('id', id)
```

`.eq('column', value)` narrows the match. There are siblings — `.neq`, `.gt`,
`.lt`, `.in`, `.like`, `.order`, `.limit` — but `.eq` on the primary key is the one
you'll reach for constantly. Treat an unfiltered `update` or `delete` as a bug,
every time. RLS caps the damage to rows you own, but you should never lean on it to
rescue you from a forgotten filter — that's the difference between a policy as a
backstop and a policy as an excuse.

### `.select()` after a write, and `.single()` vs `.maybeSingle()`

A bare `insert` or `update` returns no row, so your UI wouldn't know the new id or
the server-filled defaults (like `created_at`, or the `user_id` Postgres stamps
for you). Chain `.select()` to ask Postgres to hand the affected rows back:

```js
const { data, error } = await neon
  .from('enrollments')
  .insert({ course_id: courseId, status: 'active' })
  .select('*, courses(*)')   // return the row(s) I just wrote, joined to the course
  .single()                  // I expect exactly one — give me the object, not a 1-element array
```

`.single()` unwraps the array into a single object and **errors if the count is
not exactly one**. Use `.maybeSingle()` instead when "no row" is a legitimate,
non-error answer (for example, "does an enrolment already exist?" — maybe not).
The `courses(*)` inside the select is a PostgREST **embed**: because
`enrollments.course_id` has a foreign key to `courses.id`, the Data API can return
the joined course row in the same request.

### The `auth.user_id()` default: identity the browser can't choose

The `enrollments` table declares `user_id text not null default auth.user_id()`.
That default is doing quiet, load-bearing security work. **The browser never sends
a `user_id`** on insert:

```js
neon.from('enrollments').insert({ course_id, status: 'active', notes })
```

Postgres fills the column itself by reading `auth.user_id()` — the id out of the
verified login token — on the server. A client therefore cannot enroll on someone
else's behalf, because it never gets to choose whose row it is creating. The same
identity powers the read policy `auth.user_id() = user_id`, which strips every
foreign row *before* it is sent — which is why the enrollments `select` needs no
`.eq('user_id', …)` filter at all. (We deliberately do **not** foreign-key
`user_id` to `neon_auth.users_sync(id)`: Neon Auth syncs new users into that table
*asynchronously*, usually under a second, so a signup-then-immediately-enroll could
otherwise hit a foreign-key violation against a row that hasn't landed yet.)

### Handling `23505`: "already enrolled"

The `enrollments` table has `unique (user_id, course_id)` — you can't enrol in the
same course twice. If you try, Postgres returns error **code `23505`**
(`unique_violation`). Rather than throwing a scary raw message at the user, detect
the code and respond gracefully:

```js
if (error.code === '23505') {
  return { error: { message: 'You are already enrolled in this course.' } }
}
```

Reading `error.code` (not just `error.message`) lets you handle known situations
precisely.

### Optimistic UI vs refetch

When the user clicks "Mark complete", you have two honest choices. **Refetch**:
`await` the update, then re-read the list from the server. Always correct, always
in sync — but every action has a visible pause while the round trip happens.
**Optimistic UI**: change local state *immediately* so the click feels instant,
fire the update in the background, and roll back if the server rejects it:

```js
const previous = enrollments
setEnrollments(prev => prev.map(e => e.id === id ? { ...e, status } : e)) // optimistic
const { error } = await neon.from('enrollments').update({ status }).eq('id', id)
if (error) setEnrollments(previous) // the server said no — undo the guess
```

Optimistic UI is snappier but costs you correctness work: for a moment your UI is
*predicting* the outcome, so you must snapshot the previous state and restore it on
failure. Which one to use is a judgement call, not a default — snappy actions like
toggling a status suit optimism; irreversible or money-moving actions suit the
slower, safer refetch.

### Sessions, JWTs, and `auth.user_id()`

When a user signs in, Neon Auth verifies their credentials and returns a **JWT** —
a JSON Web Token: a small, cryptographically **signed** string that encodes "this
is user `abc-123`, valid until this time". neon-js stores it and attaches it to the
`Authorization` header of **every** Data API request automatically. You never pass
a user id by hand.

Your RLS policies call `auth.user_id()`, which Postgres computes by **reading the
token's `sub` claim** after verifying its signature. The signature uses a secret
only Neon's servers hold, so the browser cannot forge a token for another user or
edit the id inside one — any tampering breaks the signature and the request is
rejected. This is the real answer to "isn't shipping the Data API URL dangerous?":
the URL only lets you knock; the session token proves who you are; and the
*server*, keyed off that verified token, decides what your identity may do.

### `useSession()` and the initial-load flash

Authentication state is not known synchronously. On page load, neon-js must read
and validate the stored token before it can tell you whether there's a session.
Neon Auth exposes this through a **React hook**:

```js
const { data, isPending } = neon.auth.useSession()
// data is { user, session } | null; isPending is true until it resolves
```

If your UI treats "not resolved yet" as "logged out", every refresh flashes the
signed-out view at logged-in users, and protected content may render for a frame
before vanishing. The fix is to model a **third state** — "don't know yet"
(`isPending`) — and hold the UI until the session resolves. It is the three-states
lesson from Lab 5.1 applied to identity, and omitting it is the most common flaw
in AI-written auth code.

Two more things Neon Auth's hook gets you for free. First, because `useSession()`
is a hook, it **manages its own subscription** — it keeps the session live as the
user signs in and out and re-renders your component, with no `getSession()` promise
to resolve, no `onAuthStateChange` listener to wire up, and no cleanup to remember.
(If you have used Supabase, that is exactly the manual `useEffect` you no longer
write.) Second, sign-up runs on **Better Auth**, so `signUp.email` **requires a
display `name`** alongside email and password — and, like every Neon Auth call, it
*resolves* to `{ data, error }` rather than throwing, so you must read `error` or a
failed sign-up looks like a button that does nothing.

## The labs

### Lab 5.1 — Fetch From a Public REST API

**What you do.** You add an "Our instructors" band to the home page, fed by four
fake users from `https://jsonplaceholder.typicode.com/users?_limit=4` — a free,
no-key test API. You write a generic `useFetch(url)` hook that models the three
states and cancels stale requests, and an `Instructors` component that renders
skeletons while loading, an error message on failure, and cards on success.

**The vibe prompt** asks the agent for two files: the `useFetch` hook (with an
`AbortController`, a `res.ok` check, and an abort in the cleanup) and the
`Instructors` component (three render branches, existing CSS classes only). It is
specific about the failure modes precisely because those are what a lazy generation
skips.

**What to notice when you read the output.** Four things, in order of how often AI
gets them wrong: (1) Is there an `error` branch at all, or only loading + success?
(2) Does it check `res.ok`, or go straight to `res.json()` so a 404 sails through
as data? (3) Is the effect callback wrongly `async`? (4) Is there a cleanup that
aborts, and does it ignore `AbortError`? If any are missing, that's your
"Correct" step.

**The concept payoff.** By the end you can articulate why a network read is a tiny
state machine, why `fetch` doesn't throw on 404, why the effect callback can't be
`async`, and how `AbortController` kills the race condition that makes
type-as-you-search boxes show stale results. These ideas transfer directly to the
Neon reads in the next three labs.

### Lab 5.2 — Read Real Data From Neon

**What you do.** You create a free Neon project, enable **Neon Auth** and then the
**Data API**, add `http://localhost:5173` to the allowed origins, run
`neon/schema.sql` in the SQL Editor (which creates the tables, grants privileges,
turns on RLS, adds policies, and seeds the six courses), and copy your Data API URL
and Auth URL into `.env.local`. Then — the crucial habit — you **restart** the dev
server, because Vite reads env vars only at boot. Finally you write `src/lib/neon.js`
(the client) and `useCourses()`, which runs
`neon.from('courses').select('*').order('id')` and returns
`{ courses, loading, error }`, and point `App.jsx` at it instead of the local
array. The catalogue is now live: edit a title in the Neon Tables editor, reload,
and it changes with no code edit.

**The vibe prompt** is explicit that neon-js reports query errors through
`{ data, error }` while network errors reject, that the hook must therefore use
`try`/`catch`/`finally`, run once (empty deps), and start `loading` true — and that
the `DATABASE_URL` must never appear in client code. That specificity is deliberate
— it heads off the exact bugs the "Read" step then hunts for.

**What to notice.** Did the generated hook check `error`, or destructure only
`data`? Is there a `finally` that clears `loading`, or will a bad URL leave the
skeleton shimmering forever? Did it store `data` (the array) or accidentally the
whole response object? And keep one eye on security: nothing in client code should
ever mention the connection string or a non-`VITE_` secret.

**The concept payoff.** You now understand what Neon actually gives you (serverless
Postgres + a PostgREST Data API), the return-not-throw error convention that
governs every call for the rest of the course, the **GRANTs-vs-RLS** two-gate model
(and why the signed-out read works: a GRANT to `anonymous` plus a `using (true)`
policy), and *why* it's safe to ship the two URLs while the connection string must
never touch the browser. You also meet CORS and the operational reality that the
same two env vars must be set in Vercel, or the deployed site loads blank.

### Lab 5.3 — Full CRUD Against `enrollments`

**What you do.** You write `useEnrollments()`, exposing
`{ enrollments, loading, error, enroll, updateStatus, remove, reload }` — the four
verbs against the `enrollments` table. You build an `EnrollButton` (on every course
card) and an `EnrollmentList` (mark complete / remove). Along the way you meet
`.eq()` filters, `.select('*, courses(*)').single()` after a write, the `23505`
"already enrolled" case, optimistic updates with rollback, and the habit of
**never sending `user_id`** because the column defaults to `auth.user_id()` on the
server.

**The deliberate failure.** Because there is no login yet, no token is attached, so
`auth.user_id()` is `NULL`, the `authenticated` insert policy does not apply, and
every insert is **rejected**. You will click "Enroll" and see
`new row violates row-level security policy for table "enrollments"`. This is not a
bug in your code — it is the security model working, and it is the exact motivation
for Lab 5.4. Read the error, understand *why* it happens, and leave it failing.

**What to notice.** The highest-stakes review item in the topic: does every
`update` and `delete` carry an `.eq()` filter? An unfiltered write is a real,
expensive mistake. Then: does the insert avoid sending `user_id`; is `error`
checked everywhere (with a `finally` on the read); and is `23505` handled?

**The concept payoff.** You can now perform every basic data operation, you
understand why filters decide the blast radius of a write, why server-stamped
identity (not client-side filtering) keeps users apart, you can choose between
optimistic UI and refetch and explain the trade-off, and you've seen RLS refuse an
unauthenticated write — which makes the need for real auth concrete rather than
abstract.

### Lab 5.4 — Real Authentication With Neon Auth

**What you do.** You write `AuthContext.jsx` — a provider built around Neon Auth's
`neon.auth.useSession()` hook, which resolves the current session and keeps it live
with no manual subscription — and it exposes `signUp`, `signIn` and `signOut`. You
build `AuthForm.jsx` (name + email + password, sign-in/sign-up toggle) and add a
session-aware user menu to `Navbar.jsx`. You update `main.jsx` to wrap the app in
`<AuthProvider>` outside `<CartProvider>`. Then you sign up (with a name, which
Better Auth requires), and — the satisfying payoff — you go back and click the Lab
5.3 enroll button, which now **succeeds**, because neon-js is finally sending your
session token and `auth.user_id()` returns your real id.

**The vibe prompt** insists on the `useSession()` **hook** (not a hand-rolled
`getSession()` + `onAuthStateChange`), on passing `name` to `signUp.email`, on
gating the UI with `isPending` to prevent the initial-load flash, and on the CORS
allow-list. Each of those is a known AI failure mode.

**What to notice.** Is there a `loading` (`isPending`) state gating the UI, or does
the app flash "signed out" on every refresh? Did the AI invent a manual
`getSession`/`onAuthStateChange` effect it doesn't need? Does `signUp` pass `name`?
Is `error` read after every (never-throwing) auth call? Is the provider order right
(`AuthProvider` outside `CartProvider`, both inside `ThemeProvider`)?

**The concept payoff.** You can explain what a session/JWT is and how neon-js
attaches it to every request; why `auth.user_id()` (the token's `sub` claim) can be
trusted and cannot be forged from the browser; why **RLS and GRANTs, not
key-hiding, are the security boundary** (there is no secret in the bundle to hide);
why auth state needs a loading phase; and why the CORS allow-list matters.
Re-testing the enroll flow turns all of that from theory into something you watched
happen.

## Vibe-coding tips for this topic

- **Tell the agent the failure modes up front.** The prompts in this topic name
  the exact traps ("check `response.ok`", "query errors come back in
  `{ data, error }` but network errors reject — use try/catch/finally", "GRANT the
  role before you rely on the policy", "`signUp.email` needs `name`", "our origin
  must be allow-listed for CORS"). Naming the trap is the cheapest way to stop the
  agent falling into it — and it doubles as your review checklist.
- **Always ask for the error branch explicitly.** AI defaults to the happy path.
  If your prompt doesn't demand a loading state, an error state, and a `finally`,
  you will get code that assumes success and hangs or crashes on the first hiccup.
- **Audit every write for its filter.** Before you run any AI-written `update` or
  `delete`, find the `.eq()`. If it isn't there, the query hits every row you can
  touch. This is the one review step in the topic you never skip.
- **Never let a secret into client code.** If the agent ever suggests putting your
  Neon connection string / `DATABASE_URL`, a database password, or any non-`VITE_`
  secret in front-end files "to make it work", refuse. The correct fix for a
  permissions problem is a GRANT, an RLS policy, or a login — not a more powerful
  credential in the browser.
- **When a read fails with "permission denied", suspect the GRANT before the
  policy.** Neon's `anonymous` role has nothing by default. `permission denied for
  table …` means the privilege is missing; an *empty result with no error* means
  RLS is on with no matching policy. They are different fixes.
- **When it "doesn't work" at the network layer, suspect CORS and boot-time env.**
  A CORS message in the console is an allow-list problem in the Neon Console, not a
  React bug. And a broken Data API read is, nine times out of ten, a `.env.local`
  that's missing, mis-named, or was edited without restarting the dev server (the
  shared `neon.js` already throws a helpful message).
- **Reproduce the failure, then read the real error.** Lab 5.3's RLS rejection and
  Lab 5.2's permission errors are worth triggering on purpose. The precise wording
  of a real error teaches you more than any explanation, and it trains you to read
  what the agent's code will actually produce in the wild.

## Topic 5 recap

| Concept | You now can... |
|---|---|
| Three states of a read | Model every network read as loading → success / error, and render all three. |
| `fetch` + `async`/`await` | Make an HTTP request, `await` the response, and parse JSON. |
| `response.ok` | Explain why a 404 doesn't throw, and check `res.ok` before trusting the body. |
| Async effect pattern | Say why the `useEffect` callback can't be `async`, and use an inner function instead. |
| `AbortController` | Cancel a stale request in the effect cleanup and kill type-ahead race conditions. |
| `useFetch` custom hook | Extract loading/error/data machinery into one reusable hook. |
| Neon | Describe it as serverless Postgres + a PostgREST Data API + auth, with no server code. |
| `{ data, error }` (two channels) | Check the returned `error` on every call, and add a `finally` because a network error rejects. |
| Public URLs vs `DATABASE_URL` | Explain why the two Neon URLs are safe to ship and the connection string must not be. |
| GRANTs vs RLS | Distinguish "may this role touch the table" from "which rows", and know both are required. |
| CORS / allowed origins | Recognise a CORS preflight failure and fix it by allow-listing your origin in Neon. |
| CRUD verbs | Map insert / select / update / delete to their neon-js methods. |
| `.eq()` filters | Narrow a write to specific rows, and recognise an unfiltered write as a bug. |
| `.select()` / `.single()` | Return a written row (with an embed), and choose `single` vs `maybeSingle` correctly. |
| The `auth.user_id()` default | Explain why the browser never sends `user_id` and cannot forge whose row it writes. |
| Error code `23505` | Detect a unique-constraint violation and handle "already enrolled" gracefully. |
| Optimistic UI vs refetch | Update local state first with rollback, and weigh it against a simpler refetch. |
| Sessions / JWTs | Explain how a login token is attached to every request and read by `auth.user_id()`. |
| `useSession()` + `isPending` | Prevent the signed-in/signed-out flash, with a hook that manages its own subscription. |
| `signUp.email` needs `name` | Sign users up on Better Auth, reading `error` because the call never throws. |


---


# Topic 6 — React Router for Real App Navigation

## What this topic is about

Up to now SkillForge has been a single page. A tall one — a hero, a catalogue, a
cart, a sign-in form, a dashboard — but one page, at one URL. Everything scrolled
in the same document, and the browser's address bar never changed no matter what
you did.

Real applications don't work like that. They have places: a home page, a page per
course, a login screen, a private dashboard. Each place has its own URL you can
bookmark, share, and return to. The browser's Back button walks between them. Some
places are public and some require signing in. Getting from one to another feels
instant, because nothing reloads.

That is what routing gives you, and in a React app it is a library's job:
**React Router**. This topic turns SkillForge from one page into a proper
multi-page application without giving up the thing that makes a React app feel
fast — the fact that it never reloads. By the end you will understand what a
Single Page Application actually is, how the URL can change without the server
ever hearing about it, how to build pages that read their own address, how to
keep filter state in the URL so a view becomes shareable, and how to gate part of
the app behind a login — while understanding exactly why that gate is a
convenience and not a security wall.

This is the last topic, so it also ends in the capstone: assembling every piece
from all six topics into one deployable app (Lab 6.4) and grading your own work
against everything you learned — and then, in the final lab (6.5), taking that
full-stack app all the way to a public production deployment on Vercel backed by a
Neon database branch.

A note on the tools. `react-router-dom` version 7 is already installed. We use its
core pieces: `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `Outlet`,
`Navigate`, and the hooks `useParams`, `useNavigate`, `useLocation`,
`useSearchParams`. You do not need to memorise them; you need to understand what
each one is *for*, because that is what lets you read — and correct — the code an
AI writes with them.

## Key concepts

### What a Single Page Application is

A traditional website is many HTML files. Ask the server for `/about` and it sends
`about.html`; ask for `/contact` and it sends `contact.html`. Every navigation is
a fresh request and a fresh page load — the screen goes blank for a moment and
redraws.

A **Single Page Application** (SPA) ships exactly one HTML file. Open your
`index.html` and the whole body is essentially:

```html
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
```

That's it. There is no `about.html`. When the browser loads the site, it downloads
your JavaScript bundle, and React fills the empty `<div id="root">` with the
current view. From then on, when you "navigate", JavaScript swaps what's inside
that div and updates the address bar to match — but it never asks the server for a
new document. One page, redrawn by code. That is the trade React makes: a slightly
bigger initial download in exchange for instant, reload-free navigation and state
that survives as you move around.

### Client-side routing

If there's only one HTML file, what does a URL like `/courses/react-fundamentals`
even mean? On a traditional site it means "the file at that path". In an SPA it
means nothing to the server — it's a label the *client* interprets.

**Client-side routing** is the mechanism: a library (React Router) watches the
address bar, and whenever the URL changes, it looks up which component you said
should render for that URL and renders it. Changing the URL is done through the
browser's History API, which updates the address bar *without* triggering a
request. So the flow is: you click something → React Router changes the URL via
history → React Router re-renders the matching component. The server is never
involved. This is the opposite of the browser's default behaviour, where clicking
a link means "throw this page away and fetch a new one".

```jsx
// The map from URL to component lives entirely in your JavaScript:
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/courses" element={<CoursesPage />} />
</Routes>
```

### `<Link>` versus `<a>`, and why it matters so much

An ordinary `<a href="/courses">` does exactly what anchors have always done: it
tells the browser to abandon the current document and load a new one from the
server. In an SPA that is a disaster. Your entire React tree is destroyed and
rebuilt from scratch. Every piece of state — the courses you loaded, the search
you typed, the theme you toggled, your scroll position — is wiped, and the user
watches a white flash while the whole bundle reboots.

`<Link to="/courses">` renders an `<a>` under the hood (so it's still a real,
accessible link you can middle-click and see in the status bar) but it
**intercepts the click**, cancels the browser's default reload, and hands control
to React Router. Navigation becomes instant and your state survives.

```jsx
import { Link } from 'react-router-dom'

<Link to="/courses">Browse courses</Link>   // stays in the SPA
<a href="/courses">Browse courses</a>        // full reload, state lost — wrong
```

The rule is absolute: **inside a React app, internal navigation is always
`<Link>` (or `<NavLink>`), never `<a>`.** Use a plain `<a>` only for links that
leave your app entirely (an external site).

### `<NavLink>` and the `isActive` render-prop

`<NavLink>` is `<Link>` with one extra power: it knows whether its destination is
the page you're currently on. Instead of a plain `className` string, you give it a
function that receives `{ isActive }` and returns the styling:

```jsx
<NavLink
  to="/courses"
  className={({ isActive }) => (isActive ? 'active' : undefined)}
>
  Courses
</NavLink>
```

You can do the same with `style`:

```jsx
<NavLink to="/courses" style={({ isActive }) => ({ fontWeight: isActive ? 600 : 400 })}>
```

This is called a **render-prop**: you pass a function, and the component calls it
with information you couldn't have known when you wrote the JSX. The current tab
highlights itself, automatically, with no manual "which page am I on?" bookkeeping.

### Layout routes and `<Outlet/>`

Most pages share furniture — a navbar, a footer. You don't want to repeat them in
every page component. A **layout route** solves this: a route whose element is a
shell, with an `<Outlet/>` marking the hole where the child page should appear.

```jsx
function RootLayout() {
  return (
    <>
      <Navbar />
      <main><Outlet /></main>   {/* the matched child renders here */}
      <Footer />
    </>
  )
}

<Route path="/" element={<RootLayout />}>
  <Route index element={<HomePage />} />
  <Route path="courses" element={<CoursesPage />} />
</Route>
```

The Navbar and Footer render once and stay put; only the `<Outlet/>` contents
change as you navigate. A layout route can be **pathless** (no `path` at all) when
its only job is to wrap children — you'll use that trick for the auth guard.

### `index` routes

Inside a layout route, which child renders for the parent's *own* path? The one
marked `index`. `<Route index element={<HomePage/>} />` means "when the URL is
exactly `/`, show HomePage inside the layout". `index` is not a path; it's "the
default child". Writing `path="/"` on a child instead is a common mistake that
doesn't behave the same way.

### Dynamic segments and `useParams`

You don't write one route per course. You write one route with a *variable* part:

```jsx
<Route path="courses/:slug" element={<CourseDetailPage />} />
```

The `:slug` is a **dynamic segment** — it matches `react-fundamentals`,
`testing-react-apps`, anything after `/courses/`. Inside the page you read the
captured value with `useParams`:

```jsx
const { slug } = useParams()          // 'react-fundamentals'
```

One route definition, every course. The component reads the slug at runtime and
fetches the matching row.

### `useNavigate` — imperative navigation

`<Link>` covers navigation the user *initiates by clicking*. But sometimes your
*code* needs to navigate as a consequence of something: a form submitted, an
action finished, a guard failed, a Back button pressed. That's `useNavigate`:

```jsx
const navigate = useNavigate()

navigate('/login')                      // go to a path
navigate(-1)                            // go back one history entry
navigate('/dashboard', { replace: true })  // go, but replace the history entry
```

The distinction is worth internalising: **if it's a thing the user clicks, use
`<Link>`; if it happens as a result of something else, use `navigate()`.** A Back
button uses `navigate(-1)` because "back" is a behaviour, not a fixed destination.

### The catch-all route

```jsx
<Route path="*" element={<NotFoundPage />} />
```

`*` matches any URL that no other route caught. It's your 404 page. Put it last;
routes are tried in order and this one is the fallback.

### URL state with `useSearchParams`

The query string — the `?category=Frontend&q=hooks` part — is state too, and
`useSearchParams` lets you read and write it like `useState`:

```jsx
const [searchParams, setSearchParams] = useSearchParams()
const category = searchParams.get('category') ?? 'All'
setSearchParams({ category: 'Backend' })
```

Why bother, when `useState` is simpler? Because URL state is **shared** state. A
filter kept in `useState` lives only in memory: reload and it's gone, copy the
link and your friend sees the unfiltered page, hit Back and nothing happens. A
filter kept in the URL becomes a *place* — bookmarkable, shareable, and the Back
button steps through your filter changes for free. Component state is for things
nobody else needs (a dropdown open/closed). URL state is for anything worth
sharing or restoring.

### `.maybeSingle()` and real 404s

When you fetch one row that might not exist, how you ask matters. The Neon Data
API is PostgREST-compatible: `.select()` returns an array; `.single()` demands
exactly one row and **throws** if there are zero; `.maybeSingle()` returns the one
row **or `null`** and never errors on "no match".

```jsx
const { data } = await neon
  .from('courses').select('*').eq('slug', slug).maybeSingle()
// data is the course, or null if that slug doesn't exist
```

That `null` is what lets you render a genuine 404 for a mistyped slug instead of
crashing. Reaching for `.single()` here — which AI does constantly — turns a
missing course into a scary error.

One more Neon wrinkle worth internalising: a Data API call has **two** failure
modes, not one. A *query* error (a bad column, a permission problem) arrives on a
**resolved** promise as `{ data, error }`, so you check `error`. A *network* error
(offline, DNS, CORS) **rejects** the promise, so it lands in `catch`. Every hook
in this app therefore wraps the call in `try/catch` and clears `loading` in a
`finally`, so the UI never hangs on a spinner no matter which way the call fails.

### Protected routes and the redirect

A protected route is a component that decides between two renders: show the pages
(`<Outlet/>`) or redirect (`<Navigate/>`). `<Navigate>` is the declarative form of
`useNavigate` — *rendering* it performs the redirect.

```jsx
function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <p>Checking your session…</p>       // 1. wait
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />  // 2. gate
  return <Outlet />                                         // 3. allow
}
```

That `loading` value comes straight from Neon Auth. Your `AuthProvider` calls
`neon.auth.useSession()`, which returns `{ data, isPending }`; `loading` *is*
`isPending`, and `user` is `data?.user ?? null`. While `isPending` is true the
session hasn't resolved yet, so `user` reads `null` even for a signed-in person.
The order of those three lines is the whole lesson (next section).

### `replace` versus push, and capturing `from`

Normal navigation *pushes* a history entry, so Back returns to it. A redirect
should *replace* instead — you don't want the page you were bounced away from (or
the `/login` interstitial) sitting in history, because Back would just re-trigger
the redirect and trap the user. And by stashing the attempted location in
navigation `state` (`state={{ from: location }}`), the login page can read it and
send the user back exactly where they were headed after they sign in.

### The client guard is UX, not security

This is the most important sentence in the topic. A route guard runs in the
browser, and the browser belongs to the user — they can open dev tools and delete
your guard. It only controls what the UI *shows*. The actual security boundary is
the **Row Level Security** you wrote in Topic 5: Postgres policies that run on
Neon's server, check `auth.user_id()` from a signed JWT that can't be forged in
the browser, and refuse to return another user's rows no matter what the client
does. Remember too that RLS only ever *narrows* privileges — a table needs a
`GRANT` before any policy can let a role read it at all — so the guard, the grant,
and the policy are three separate things that must all line up. The guard makes
the app pleasant; RLS (plus the grants) makes it safe. You need both, and you must
never confuse the first for the second.

### Deploying a full-stack React app

Deploying a static page (Topic 2) meant "upload the files." Deploying *this* app —
one with a database and user accounts — means three separate contracts have to
agree, and each is a place a deployment silently breaks.

**Build-time environment variables.** Vite is a bundler, not a server. When
`npm run build` runs, every `import.meta.env.VITE_*` reference is replaced with its
*literal value* and inlined into the output JavaScript. There is no process reading
environment variables at request time — the front-end is plain static files. Two
consequences follow. First, the two Neon URLs (`VITE_NEON_DATA_API_URL`,
`VITE_NEON_AUTH_URL`) are safe to expose because they are public endpoints inlined
by design — while `DATABASE_URL`, the connection string with the password, must
*never* be a `VITE_` var, or it would be baked into that same public bundle and
bypass RLS. Second, changing a `VITE_` var in your host's dashboard does nothing
until you **redeploy**: the old value is frozen inside the last build. "I changed
the env var and nothing happened" is nearly always a missing redeploy.

**SPA rewrites.** A static host only has the files you uploaded — really just
`index.html`. React Router invents paths like `/courses/react-fundamentals` in the
browser, so once the app is loaded it renders them from memory. But the *first*
request for such a path (a refresh, a shared link, a bookmark) goes to the host,
which has no matching file and answers 404. A **rewrite** (`vercel.json`:
`"/(.*)"` → `/index.html`) tells the host to serve `index.html` for every path so
the SPA boots and the router takes over. Same lesson as the Lab 2.2/2.3 fallback,
now expressed as a Vercel rewrite.

**CORS allowed origins.** A browser refuses to let your page read a response from
another origin unless that origin says "you're allowed" via CORS headers. Neon
Auth implements this as an allow-list: it answers only origins you register.
`localhost:5173` works because you added it in development; your production and
preview domains are *different origins* and stay blocked until you add them too.
The failure is invisible locally, which is exactly why it strands people — the
deployed app looks permanently signed out while your machine works fine.

**Database branches for previews.** A Neon **branch** is a copy-on-write clone of
your database: instant, cheap, sharing the parent's data until you change
something. This makes "a database per environment" a dropdown rather than
infrastructure. Point production deployments at a production branch and preview
deployments (the throwaway URL a host builds per push/PR) at a dev branch, so a
test sign-up in a preview never touches real users' rows. One caveat: a branch
created *before* you ran a migration does not have it — you must run
`neon/schema.sql` (and its GRANTs and policies) against each branch you deploy to.

## The labs

### Lab 6.1 — Routes and Links

**What you do.** Turn the one-page app into three pages. You wrap the app in
`<BrowserRouter>` in `main.jsx` (outside the theme/auth/cart providers so
everything can route). You rewrite `App.jsx` from "render the page" to "declare a
route map". You create `RootLayout` (Navbar + `<Outlet/>` + Footer) and split the
old sections into `HomePage`, `CoursesPage` and `AboutPage`. You swap the Navbar's
`<a>` tags for `<Link>`/`<NavLink>`.

**The vibe prompt** asks the agent to do exactly that — wrap in BrowserRouter,
make the layout and pages, and declare the routes with an `index` route for home.

**What to notice.** After the change, click between tabs and watch the browser:
no white flash, no reload, and if you toggle the theme first it survives the
navigation. That survival is the proof that `<Link>` kept your React tree alive.
Temporarily change one `<NavLink>` to an `<a>` and the full reload comes back —
now you've *seen* the difference, not just read about it.

**The concept payoff.** You understand what an SPA is (one HTML file, redrawn by
JS), why internal links must be `<Link>` (an `<a>` destroys your app), and how a
layout route with `<Outlet/>` shares a shell across pages. You also connect back
to Topic 2: this is why you configured that `vercel.json` rewrite — without it,
refreshing a deep link 404s on a static host, because the only real file is
`index.html`.

### Lab 6.2 — Dynamic Routes

**What you do.** Add a course detail page at `/courses/:slug` and a 404 page at
`path="*"`. Make each `CourseCard` a `<Link>` into its detail page. Write
`useCourse(slug)`, which fetches one row with `.maybeSingle()`. The detail page
reads `useParams()`, renders loading / error / not-found / course, and has a Back
button using `navigate(-1)`. Finally, move the catalogue's filters into the URL
with `useSearchParams` so `/courses?category=Frontend&q=hooks` is shareable.

**The vibe prompt** spells out the hook, the four render states, the Back button,
the two new routes, the card-as-link, and the searchParams migration — specific
enough that the agent produces working code, specific enough that you can check it.

**What to notice.** Visit `/courses/does-not-exist`: you should get your friendly
404, not a crash — that's `.maybeSingle()` returning `null`. Navigate from one
course straight to another and confirm the data changes — that's the effect being
keyed on `[slug]`. Filter the catalogue, copy the URL into a new tab, and see the
same filtered view — that's URL state earning its keep.

**The concept payoff.** Dynamic segments (`:slug` + `useParams`) let one route
serve every record. You learn when to navigate imperatively (`useNavigate` for the
Back button and post-action redirects) versus declaratively (`<Link>` for clicks).
You learn that a real 404 has two sources — a slug with no row (`.maybeSingle()`
→ `null`) and a URL with no route (`path="*"`). And you learn why URL state beats
component state for anything worth sharing.

### Lab 6.3 — Protected Routes

**What you do.** Build an auth-gated dashboard. `ProtectedRoute` reads
`{ user, loading }` and renders a placeholder while loading, `<Navigate to="/login"
replace state={{ from }} />` if signed out, or `<Outlet/>` if signed in. In the
route map, a pathless `<Route element={<ProtectedRoute/>}>` wraps the dashboard,
which is itself a nested layout (`DashboardPage` with its own `<Outlet/>`) holding
child routes `my-courses` and `profile`. `LoginPage` wraps your `AuthForm` and, on
success, sends the user to the `from` they were trying to reach.

**The vibe prompt** is explicit that the `loading` check must come first, that the
redirect must be `replace`, that `from` must be captured and used, and that the
dashboard tabs must be relative links.

**What to notice — and the whole reason this lab exists.** Sign in, open
`/dashboard/my-courses`, and **refresh**. You should stay. Then, as the "Your turn"
task instructs, delete the `loading` check, refresh again, and watch yourself get
kicked to `/login`. This is the single most common bug in AI-generated auth
routing: on a refresh the session takes a tick to rehydrate, during which `user`
is `null`, and a guard that decides on `user` alone treats a logged-in user as
logged out. The fix is one line — check `loading` first — and now you'll recognise
the bug on sight forever.

**The concept payoff.** You can guard a whole subtree with one wrapper route,
redirect declaratively with `<Navigate>`, and handle the three-valued nature of
auth (loading / signed in / signed out) correctly. You understand `replace` versus
push, capturing and returning to `from`, and nesting with relative links. Most
importantly, you understand that none of this is security — RLS is — and you can
say exactly why.

### Lab 6.4 — Capstone: Assemble SkillForge

**What you do.** Assemble everything into one complete, self-contained app and get
it running correctly against your Neon project. Enable Neon Auth and the Data API,
run `neon/schema.sql`, allow-list `localhost:5173`, set the two `VITE_NEON_*` env
vars locally, `npm run build`, and run the full smoke test — sign up (with a
display name), enroll, refresh on `/dashboard/my-courses` and stay logged in, sign
out, and confirm a signed-out visitor still sees the catalogue but not
enrollments. (The public deployment is the *next* lab, 6.5.)

**What to notice.** The whole architecture fits on one screen in `main.jsx`:
`BrowserRouter` → three context providers → `<App/>` (a `Routes` map) → pages that
call a custom hook and render loading/error/empty/data → presentational components
→ the one `neon` client behind the hooks → RLS (and the GRANTs) behind Neon. Every
idea in the course is one of those layers.

**The concept payoff.** Two things. First, a **grade-your-own-app rubric** that
maps all 21 course concepts — components, props, children, lists+keys, conditional
rendering, events, controlled forms, useState, useEffect+cleanup, useRef,
useContext, useReducer, custom hooks, fetch states, Neon Data API CRUD, auth+RLS,
routing, dynamic params, URL state, protected routes, imperative navigation — to
the exact file where you can point at each one. Second, a **vibe-coding
retrospective**: how to prompt for a whole feature now that you can read the
output, and the bug checklist this course trained you to catch in AI-generated
React + Neon — including the ones specific to this stack: a missing `GRANT`, RLS
being deny-by-default, CORS origins, forgetting the promise can reject (so no
`finally`), omitting `name` on sign-up, and `DATABASE_URL` leaking into the
browser.

### Lab 6.5 — Deploy the Full-Stack App to Vercel + Neon

**What you do.** Take the assembled app public. This is a configuration lab: no new
React, just a `vercel.json` and a sequence of dashboard settings. You confirm a
**production Neon branch** and run `neon/schema.sql` against it (verifying the
GRANTs and policies landed on *that* branch). You import the repo into Vercel (root
`skillforge`, preset Vite, build `npm run build`, output `dist`), set
`VITE_NEON_DATA_API_URL` and `VITE_NEON_AUTH_URL` for **Production and Preview**,
add the SPA rewrite, and — the step everyone forgets — **allow-list the Vercel
production and preview domains in Neon Auth**. You finish with a production smoke
test and a security review.

**What to notice — the three ways a deploy silently breaks.** First, `VITE_` vars
are baked in at **build time**; change one and nothing happens until you
*redeploy*. Second, without the `vercel.json` rewrite, a deep link like
`/dashboard/my-courses` 404s on refresh even though in-app links work. Third, and
most costly: if the Vercel origin isn't in Neon's allowed origins, auth fails its
CORS preflight on `/auth/get-session`, DevTools shows *"No
'Access-Control-Allow-Origin' header"*, and the live app shows every visitor as
permanently signed out — while it all still works on your machine.

**The concept payoff.** You can deploy a full-stack SPA and reason about the three
contracts that must agree — the build-time env contract, the routing/rewrite
contract, and the CORS contract — plus use Neon branches to keep preview data off
production. The security review closes the loop from Lab 6.3: in DevTools you
confirm the JWT rides along on Data API calls, you prove `grep -r "postgresql://"
dist/` finds nothing (no `DATABASE_URL` in the bundle), and you restate that the
route guard is UX while RLS on Neon's server is the real boundary. Because
`@neondatabase/neon-js` is a beta package, the lab also has you pin its exact
version before class so a stray beta can't break the Vercel build.

## Vibe-coding tips for this topic

Routing is a place where AI agents are simultaneously very helpful and very
predictable in their mistakes. Lean on that predictability.

**Name the router pieces you want.** "Use `react-router-dom` v7" and list the
hooks (`useParams`, `useSearchParams`, `useNavigate`). Agents otherwise drift
between router versions and older APIs (`useHistory`, `Switch`) that don't exist
in v7.

**Always ask about `loading` in any auth-related prompt.** Write it into the
prompt: "the guard must check `loading` before `!user`." It's the one instruction
that prevents the topic's signature bug, and agents skip it because the happy path
hides it.

**Insist on `<Link>` and audit for stray `<a>`.** When you ask an agent to add a
navigation element, it will sometimes hand you an `<a href>`. Grep the diff for
`<a ` and confirm every internal one is a `<Link>`.

**Specify `.maybeSingle()` for "fetch one that might not exist".** Otherwise you'll
get `.single()` and a crash on the first mistyped URL.

**For deploy prompts, spell out the non-obvious Neon steps.** An agent will happily
write `vercel.json` and list the Vercel settings, but it routinely forgets the
parts that live outside Vercel: that `VITE_` vars are build-time and need a
redeploy, that `DATABASE_URL` must never be exposed, and above all that the Vercel
domains must be allow-listed in Neon Auth or the deploy "works" with auth dead.
Name those in the prompt and audit that they appear in the answer.

**Ask the agent to explain what it reused.** "Then explain which existing files you
reused and why." A feature that reinvents `CourseCard` instead of importing it, or
adds a new fetch instead of using `useCourses`, is a smell — and the explanation
surfaces it faster than reading every line.

**Prompt for whole features, but read the diff.** By the capstone you can hand the
agent a feature-sized task (a "recommended courses" strip, a sort control) if you
give it the reusable files, the data source, the states to handle, and the
constraints. The skill isn't avoiding the agent; it's reading what it returns
against the ten-bug checklist and correcting the two or three things it got wrong.

## Topic 6 recap

| Concept | You now can... |
|---|---|
| Single Page Application | Explain why there's one HTML file and the server never sees URL changes. |
| Client-side routing | Map URLs to components with `<Routes>`/`<Route>` and reason about how the URL changes without a request. |
| `<Link>` vs `<a>` | Use `<Link>`/`<NavLink>` for internal navigation and explain why `<a>` destroys React state. |
| `<NavLink>` active state | Style the current tab with the `{ isActive }` render-prop. |
| Layout routes + `<Outlet/>` | Share a Navbar/Footer shell across pages and place child pages with `<Outlet/>`. |
| `index` routes | Render the right default child for a parent path. |
| Dynamic segments + `useParams` | Serve every record from one `:slug` route and read the param. |
| `useNavigate` | Navigate imperatively after actions and go Back with `navigate(-1)`. |
| Catch-all `*` | Render a real 404 for unmatched URLs. |
| `useSearchParams` | Keep filters in the URL so a view is shareable, bookmarkable and refresh-proof. |
| `.maybeSingle()` | Fetch one row that may not exist and render a genuine 404 for `null`. |
| Protected routes | Guard a subtree with a wrapper route — and wait for `loading` before redirecting. |
| `replace` + `from` | Avoid history loops and return the user to the page they were trying to reach. |
| Guard vs RLS | State clearly that the client guard is UX and RLS (plus the GRANTs) is the real security boundary. |
| Assemble it | Enable Neon Auth + Data API, run `neon/schema.sql`, wire the two `VITE_NEON_*` vars, and grade your own app against every concept. |
| Deploy it | Ship to Vercel + a Neon branch: SPA rewrite for deep links, `VITE_` vars set for prod & preview, and the Vercel origins allow-listed in Neon. |
| Build-time env vars | Explain why `VITE_*` values are baked in at build and a change needs a redeploy, not a restart. |
| CORS origins | Diagnose "permanently signed out in production" as a missing allowed origin in Neon Auth. |
| DB branches | Use a Neon branch to keep preview deployments off production data. |


---
---

# Appendix A — The AI React Bug Checklist

This is the course in one page. Every item is a mistake AI coding agents reliably
make, and every one of them appears in a lab. Run this list against generated code
before you run the app.

### Rendering
- [ ] **`key={index}` on a list.** Breaks on reorder, insert and delete — React
      reuses the wrong DOM node and state sticks to the wrong row. Use a stable id.
      *(Lab 3.3)*
- [ ] **`{count && <Badge/>}` renders a literal `0`.** `0` is falsy but it is not
      `false`, so React renders it. Use `count > 0 && …`. *(Lab 3.3)*
- [ ] **Mutating props or state.** `cart.push(x)` does not re-render. Build a new
      array: `[...cart, x]`. *(Labs 3.2, 4.1)*
- [ ] **`dangerouslySetInnerHTML`** offered casually. JSX escapes values for you;
      this switch turns the escaping off and invites XSS. *(Lab 3.1)*

### State and effects
- [ ] **Derived state stored in `useState` + `useEffect`.** If a value can be
      computed from existing state during render, compute it during render. This is
      the most common AI React mistake there is. *(Labs 3.4, 4.2)*
- [ ] **`setCount(count + 1)` called twice** in one handler only increments once.
      State is a snapshot. Use the updater form `setCount(c => c + 1)`. *(Lab 4.1)*
- [ ] **`useEffect` with no cleanup.** Timers, subscriptions and listeners must be
      torn down in the returned function, or they leak and double up. StrictMode's
      double-invoke in development exists to expose exactly this. *(Lab 4.2)*
- [ ] **Missing or wrong dependency array.** `useEffect(fn)` with no array runs
      after *every* render — and if it fetches, it hammers your API. *(Lab 4.2)*
- [ ] **`forwardRef` in React 19.** No longer needed; `ref` is an ordinary prop on
      function components. Most training data predates this. *(Lab 4.3)*
- [ ] **Reading or writing `ref.current` during render.** Refs are for effects and
      handlers, not render. *(Lab 4.3)*
- [ ] **A custom hook assumed to share state.** Two components calling
      `useDebounce` get two independent states. Hooks share *logic*, not *state*.
      *(Lab 4.5)*
- [ ] **Calling a data hook in two components.** `useEnrollments()` in both `App`
      and a child gives you two divergent copies of the list. Call it once, pass the
      pieces down. *(Lab 5.3)*

### Data and the backend
- [ ] **No error state.** Every remote read has three states — loading, error,
      success. Agents write two. *(Lab 5.1)*
- [ ] **`response.ok` unchecked.** `fetch` does not reject on a 404 or a 500. Only
      a network failure rejects. *(Lab 5.1)*
- [ ] **An `async` `useEffect` callback.** It returns a Promise where React expects
      a cleanup function. Declare an inner `async` function and call it. *(Lab 5.1)*
- [ ] **No `AbortController`.** Type fast enough and a stale response overwrites a
      fresh one. Cancel in the cleanup. *(Lab 5.1)*
- [ ] **Only handling one of Neon's two failure channels.** A *query* error resolves
      into `{ data, error }`; a *network* error **rejects**. Handle both, and clear
      `loading` in a `finally` — otherwise one typo in `.env.local` leaves the UI
      shimmering forever with no message. *(Lab 5.2)*
- [ ] **Forgetting the `GRANT`s.** Neon's `anonymous` role has **no privileges by
      default**. RLS can only ever *narrow* what a role may do, never widen it, so a
      table with a perfect SELECT policy still fails with `permission denied for
      table` until you `GRANT SELECT`. Supabase-trained code never does this.
      *(Lab 5.2)*
- [ ] **RLS enabled with no matching policy.** The default is deny. You get an empty
      list and no error at all — the most confusing failure in the course. *(Lab 5.2)*
- [ ] **The origin not allow-listed.** Neon Auth enforces CORS. If
      `http://localhost:5173` (and later your Vercel domain) is not in Neon's allowed
      origins, `/auth/get-session` fails preflight and the user appears permanently
      signed out. *(Labs 5.4, 6.5)*
- [ ] **`update()` or `delete()` with no `.eq()` filter.** Rewrites or destroys
      every row RLS lets you touch. Expensive. *(Lab 5.3)*
- [ ] **Sending `user_id` from the client.** Don't. The column defaults to
      `auth.user_id()`, so Postgres stamps it from the verified JWT and nobody can
      enroll on someone else's behalf. *(Lab 5.3)*
- [ ] **`DATABASE_URL` in client code**, or any secret in a `VITE_` variable.
      Everything prefixed `VITE_` is compiled into the bundle the browser downloads.
      The connection string carries the DB password and bypasses RLS. *(Labs 2.2, 5.2)*
- [ ] **No `loading` gate on the session.** The session resolves asynchronously
      (`isPending`), so the first paint shows "signed out" to a signed-in user — and
      a route guard bounces them to `/login` on every refresh. *(Labs 5.4, 6.3)*
- [ ] **Inventing a Supabase API.** Agents trained on Supabase will write
      `getSession()` + `onAuthStateChange()` + `unsubscribe()`, or `signInWithPassword`.
      Neon Auth is Better Auth: `useSession()`, `signIn.email()`, `signUp.email()`
      — and `signUp` requires a `name`. *(Lab 5.4)*

### Routing
- [ ] **`<a href>` instead of `<Link>`.** A full page reload throws away all your
      React state and refetches the whole bundle. *(Lab 6.1)*
- [ ] **A client-side guard mistaken for security.** Anyone can edit the JavaScript.
      Row Level Security on the server is the actual boundary; the guard is only
      UX. *(Lab 6.3)*
- [ ] **Redirecting before auth resolves.** See the `loading` gate above — this is
      where it bites hardest. *(Lab 6.3)*
- [ ] **Deep links 404 on the host.** A static host looks for `/courses/react` on
      disk and finds nothing. You need an SPA rewrite (`vercel.json`) or a
      `404.html` fallback. *(Labs 2.2, 2.3, 6.1, 6.5)*
- [ ] **Changing a `VITE_` env var and expecting a live change.** They are baked in
      at **build** time. Locally, restart the dev server; on Vercel, redeploy.
      *(Labs 2.2, 6.5)*

---

# Appendix B — Glossary

**`anonymous` / `authenticated`** — the two Postgres roles Neon's Data API uses for
requests without and with a valid JWT. `anonymous` starts with no privileges at all.

**`auth.user_id()`** — a Postgres function that returns the signed-in user's id (the
JWT's `sub` claim) as **text**, or NULL when signed out. The heart of every RLS policy.

**Cleanup function** — the function returned from `useEffect`. React runs it before
the next effect and on unmount. Where you clear timers and cancel requests.

**Component** — a JavaScript function that returns JSX. The unit of reuse in React.

**Controlled input** — an `<input>` whose `value` comes from state and whose
`onChange` updates that state. React is the single source of truth.

**CORS** — the browser rule that a page may only call an origin that has explicitly
allowed it. Neon Auth enforces it; you must allow-list your dev and production URLs.

**CRUD** — Create, Read, Update, Delete. The four things you do to rows in a table.

**Custom hook** — a function whose name begins with `use` and which calls other
hooks. Shares logic between components; each caller gets its own independent state.

**Data API (Neon)** — a PostgREST-compatible REST layer auto-generated in front of
your Postgres tables, callable straight from the browser. `neon.from('t').select()`.

**Declarative** — describing *what* the UI should look like for the current state,
and letting React work out *how* to change the DOM. The opposite of imperative
`document.getElementById(...).textContent = ...`.

**Dependency array** — the second argument to `useEffect`. Omit it and the effect
runs after every render; `[]` runs it once; `[a, b]` re-runs when `a` or `b` change.

**Derived state** — a value computable from existing state. Compute it during
render. Do not store it in `useState`.

**GRANT** — the SQL that says whether a role may touch a table *at all*. Distinct
from RLS, which decides *which rows*. You need both; RLS never widens a GRANT.

**JSX** — the HTML-like syntax in `.jsx` files. It is not HTML and it is not a
string; it compiles to function calls returning plain JavaScript objects.

**JWT** — the signed token proving who a user is. neon-js attaches it to every Data
API request; Postgres reads `auth.user_id()` out of it. It cannot be forged.

**Key** — the `key` prop on a list item. Gives React a stable *identity* for a row
across renders so it can match old elements to new ones. Not "an id React needs".

**Lifting state up** — moving state to the closest common ancestor of the components
that need it, then passing it down as props.

**Neon branch** — a copy-on-write copy of your database. Point preview deployments
at a branch so they never write to production data.

**One-way data flow** — data moves parent → child through props. A child never
writes to a prop; it calls a callback the parent passed down.

**Props** — the arguments to a component. Read-only.

**Reconciliation** — React comparing the new Virtual DOM tree with the previous one
and applying the minimum set of real-DOM changes.

**Ref** — a mutable `{ current }` box that survives re-renders and does *not* cause
one when changed. Used to reach the real DOM (focus, scroll, measure) and to hold
values like timer ids.

**RLS (Row Level Security)** — Postgres policies deciding, per row, who may select,
insert, update or delete. The real security boundary of a Neon app.

**SPA (Single Page Application)** — one HTML document; JavaScript swaps the view and
rewrites the URL without a server round-trip.

**State** — data a component remembers between renders, and which triggers a
re-render when it changes.

**StrictMode** — a development-only wrapper that deliberately double-invokes
components and effects to surface missing cleanup and impure render logic. It does
not run in production.

**Updater form** — `setCount(c => c + 1)`. Reads the latest value rather than the one
captured in the current render's snapshot. Use it whenever the next state depends on
the previous.

**Virtual DOM** — React's in-memory JavaScript object tree describing the UI. Cheap
to build and diff; the real DOM is what's expensive.

---

# Appendix C — Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Blank white page, console says "Missing Neon env vars" | No `.env.local` | `cp .env.example .env.local`, fill it in, **restart `npm run dev`** |
| Env var changes have no effect | Vite bakes `VITE_` vars in at build time | Restart the dev server locally; **redeploy** on Vercel |
| Loading skeleton never stops | A rejected Data API promise with no `catch`/`finally` | See Lab 5.2 — handle both failure channels |
| `permission denied for table courses` | The role has no `GRANT` | Run the `GRANT` statements in `neon/schema.sql` |
| Query returns `[]` with **no error** | RLS is on and no policy matches | Add the policy; RLS denies by default (Lab 5.2) |
| CORS preflight error on `/auth/get-session`; user always signed out | Origin not allow-listed in Neon | Add `http://localhost:5173` / your Vercel domain to Neon's allowed origins |
| "Objects are not valid as a React child" | Rendering `{error}` where `error` is an object | Render `error.message`, or store the string |
| Insert fails with `new row violates row-level security policy` | Signed out, so `auth.user_id()` is NULL | Sign in — this is RLS doing its job (Lab 5.4) |
| Insert fails with code `23505` | The `unique (user_id, course_id)` constraint | Already enrolled — handle it gracefully (Lab 5.3) |
| Sign-up fails with a validation error | Neon Auth requires `name` on `signUp.email` | Pass `{ email, password, name }` (Lab 5.4) |
| Signed-in user bounced to `/login` on refresh | Guard redirects before `useAuth().loading` is false | Wait for `loading` (Lab 6.3) |
| Deep link works locally, 404s in production | Static host has no SPA fallback | `vercel.json` rewrite (Labs 2.2, 6.5) |
| Blank page on GitHub Pages, assets 404 | Wrong `base` in `vite.config.js` | Set `base: '/<repo-name>/'` (Lab 2.3) |
| Live site blank, works locally | Env vars not set on the host | Add them in the Vercel dashboard, redeploy (Labs 2.2, 6.5) |
| Effect runs twice in development | StrictMode, on purpose | Add the missing cleanup; it will not double-run in production |

---

# Appendix D — Where to go next

- **Data fetching at scale** — TanStack Query handles caching, refetching and
  deduplication so you stop hand-rolling `loading` / `error` in every hook.
- **Forms** — React Hook Form + Zod, once your forms outgrow `useState` per field.
- **Types** — TypeScript, and generating types from your Neon schema so a renamed
  column becomes a compile error instead of a blank page.
- **Testing** — Vitest and React Testing Library. `Testing React Apps` in the
  catalogue you just built is not a joke; test the app you shipped.
- **Framework** — Next.js or React Router's framework mode, when you want server
  rendering and server-side data loading. That is also when a real server tier
  (querying Neon with `@neondatabase/serverless`) starts to earn its keep.
- **The React docs** — <https://react.dev>. The "Learn" section is genuinely
  excellent, and its "You Might Not Need an Effect" page is required reading.
- **The Neon docs** — <https://neon.com/docs>, especially the Data API, Neon Auth
  and RLS guides.

### Reference repositories

- <https://github.com/Asabeneh/30-Days-Of-React>
- <https://github.com/tertiarycourses/WSQ-React>
- <https://github.com/tertiarycourses/AdvancedReactTraining>

---

*© Tertiary Infotech Academy Pte Ltd. Course code TGS-2020505042.*
