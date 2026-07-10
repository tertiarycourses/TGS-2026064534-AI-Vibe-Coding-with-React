# Build Full Stack React Web App with Vibe Coding — Learner Guide

**WSQ Course Code:** TGS-2020505042  |  **Conducted by:** Tertiary Infotech Academy Pte Ltd (UEN 201200696W)  |  **Version v1.0 · 10 July 2026**

## Contents

- [Introduction](#introduction)
- [The Vibe Coding Loop](#the-vibe-coding-loop)
- [Course Learning Outcomes](#course-learning-outcomes)
- [Before You Start — Environment Setup](#before-you-start--environment-setup)
- [Topic 01 — Build a React Web App Using Vibe Coding](#topic-01--build-a-react-web-app-using-vibe-coding)
  - [Key Concepts — Topic 01](#key-concepts--topic-01)
  - [Lab 1.1 — Set Up Your Vibe Coding Workspace](#lab-11--set-up-your-vibe-coding-workspace)
  - [Lab 1.2 — Your First Vibe-Coded Component](#lab-12--your-first-vibe-coded-component)
  - [Lab 1.3 — Vibe-Code the SkillForge Landing Page](#lab-13--vibe-code-the-skillforge-landing-page)
- [Topic 02 — Deploy Your React Web App to the Cloud](#topic-02--deploy-your-react-web-app-to-the-cloud)
  - [Key Concepts — Topic 02](#key-concepts--topic-02)
  - [Lab 2.1 — Version Control with Git and GitHub](#lab-21--version-control-with-git-and-github)
  - [Lab 2.2 — Deploy Your App to Vercel](#lab-22--deploy-your-app-to-vercel)
  - [Lab 2.3 — Deploy to GitHub Pages with GitHub Actions](#lab-23--deploy-to-github-pages-with-github-actions)
- [Topic 03 — Improving Your App by Learning Core React Concepts](#topic-03--improving-your-app-by-learning-core-react-concepts)
  - [Key Concepts — Topic 03](#key-concepts--topic-03)
  - [Lab 3.1 — JSX and the Virtual DOM](#lab-31--jsx-and-the-virtual-dom)
  - [Lab 3.2 — Components and Props](#lab-32--components-and-props)
  - [Lab 3.3 — Lists, Keys and Conditional Rendering](#lab-33--lists-keys-and-conditional-rendering)
  - [Lab 3.4 — Handling Events and Controlled Forms](#lab-34--handling-events-and-controlled-forms)
- [Topic 04 — React Hooks (The Vibe Way)](#topic-04--react-hooks-the-vibe-way)
  - [Key Concepts — Topic 04](#key-concepts--topic-04)
  - [Lab 4.1 — useState — State, Snapshots and Immutability](#lab-41--usestate--state-snapshots-and-immutability)
  - [Lab 4.2 — useEffect — Side Effects and Cleanup](#lab-42--useeffect--side-effects-and-cleanup)
  - [Lab 4.3 — useRef — DOM Access and Values That Don't Re-render](#lab-43--useref--dom-access-and-values-that-dont-re-render)
  - [Lab 4.4 — useContext and useReducer — State Without Prop Drilling](#lab-44--usecontext-and-usereducer--state-without-prop-drilling)
  - [Lab 4.5 — Custom Hooks — Sharing Logic, Not State](#lab-45--custom-hooks--sharing-logic-not-state)
- [Topic 05 — Integrating APIs and Data into Your React App](#topic-05--integrating-apis-and-data-into-your-react-app)
  - [Key Concepts — Topic 05](#key-concepts--topic-05)
  - [Lab 5.1 — Fetching Data from a Public REST API](#lab-51--fetching-data-from-a-public-rest-api)
  - [Lab 5.2 — Reading from a Neon Postgres Database](#lab-52--reading-from-a-neon-postgres-database)
  - [Lab 5.3 — Full CRUD Against Neon](#lab-53--full-crud-against-neon)
  - [Lab 5.4 — Authentication and Row Level Security with Neon Auth](#lab-54--authentication-and-row-level-security-with-neon-auth)
- [Topic 06 — React Router for Real App Navigation](#topic-06--react-router-for-real-app-navigation)
  - [Key Concepts — Topic 06](#key-concepts--topic-06)
  - [Lab 6.1 — Routes, Links and Layout Routes](#lab-61--routes-links-and-layout-routes)
  - [Lab 6.2 — Dynamic Routes, URL State and 404s](#lab-62--dynamic-routes-url-state-and-404s)
  - [Lab 6.3 — Protected Routes and Nested Dashboards](#lab-63--protected-routes-and-nested-dashboards)
  - [Lab 6.4 — Capstone — Assemble the Full-Stack App](#lab-64--capstone--assemble-the-full-stack-app)
  - [Lab 6.5 — Deploy the Full-Stack App to Vercel and Neon](#lab-65--deploy-the-full-stack-app-to-vercel-and-neon)
- [Appendix A — The AI React Bug Checklist](#appendix-a--the-ai-react-bug-checklist)
- [Appendix B — Troubleshooting](#appendix-b--troubleshooting)
- [Appendix C — Glossary](#appendix-c--glossary)


## Introduction

This Learner Guide accompanies the WSQ course Build Full Stack React Web App with Vibe Coding (TGS-2020505042), conducted by Tertiary Infotech Academy Pte Ltd. It provides step-by-step instructions for all 24 hands-on labs, organised by the six course topics, together with an explanation of the key concept behind every lab.

Across the course you build one application: SkillForge Academy, a full-stack React course catalogue with a Neon Postgres database, user accounts, a private dashboard and a live public URL. Each topic adds a layer to the same app, so nothing you build is thrown away.

You will build it the way software is increasingly built: by prompting an AI coding agent, then reading, understanding and correcting what it produces. That second half is the whole point. An agent will hand you working React in seconds. It will also hand you a key={index} that corrupts your list on delete, an effect that leaks a timer, and a database call that leaves the UI spinning forever on a typo. If you cannot read the code, you cannot ship it.

> **Note:** Use this guide alongside the course slides and the lab folders in labs/ of the course repository. Every lab folder is a checkpoint containing a README and a drop-in src/ snapshot: if an AI edit breaks your app beyond repair, copy that lab's src/ over your own and carry on.


## The Vibe Coding Loop

Every lab in this course follows the same five steps. Learn the loop, not just the syntax.

- **Prompt** — Name the file, the exports, the props and the traps you already know about. A prompt that says 'handle the error branch and clear loading in a finally' gets you code that does.
- **Generate** — Let the agent write it. Speed is the point — this step should be seconds, not minutes.
- **Read** — Audit the output against a checklist before you run it. Working is not the same as correct.
- **Understand** — Learn the React concept underneath. This is the part that transfers to the next project.
- **Correct** — Fix what the agent got wrong. Commit first, so git diff shows you exactly what changed.

The agent is a very fast junior developer with an excellent memory and no judgement. You supply the judgement.


## Course Learning Outcomes

- LO1: Build a React web app using vibe coding — scaffold a Vite + React project, prompt an AI coding agent, and read, understand and correct the code it generates.
- LO2: Deploy a React web app to the cloud — version the project with Git and GitHub, produce a production build, and publish it to Vercel or GitHub Pages.
- LO3: Apply core React concepts — JSX and the Virtual DOM, components, props, composition, lists and keys, conditional rendering, events and controlled forms.
- LO4: Apply React Hooks — useState, useEffect with cleanup, useRef, useContext, useReducer, and custom hooks that share logic.
- LO5: Integrate APIs and a backend database — fetch remote data with loading and error states, and perform CRUD and authentication against Neon Postgres with Row Level Security.
- LO6: Implement real application navigation with React Router — routes, nested layouts, dynamic parameters, URL state and protected routes — and deploy the full-stack app.


## Before You Start — Environment Setup

**What you need**

- Node.js 20 or newer (22 recommended) — check with `node --version`.
- A code editor; VS Code is recommended.
- Git, and a GitHub account.
- An AI coding agent: Claude Code, Cursor or GitHub Copilot.
- A free Neon account (the Postgres database and authentication, from Topic 5).
- A free Vercel account (deployment, from Topic 2).

**Scaffold the project**

```bash
npm create vite@latest skillforge -- --template react
cd skillforge
npm install
npm install react-router-dom @neondatabase/neon-js
npm run dev
```

**Set up Neon (needed from Lab 5.2 onward)**

- Create a free Neon project, then enable Neon Auth and the Data API in the Neon Console.
- Add http://localhost:5173 to Neon's allowed origins — Neon Auth enforces CORS, and a missing origin makes the app look permanently signed out.
- Open the SQL Editor and run neon/schema.sql once. It creates the tables, the GRANTs, the Row Level Security policies and the seed data.
- Copy .env.example to .env.local and paste in your Data API URL and Auth URL.
- Restart the dev server — Vite reads .env files only at boot.

**The one security rule**

The two VITE_NEON_* URLs are public endpoints and are safe to ship inside the browser bundle. Your Neon connection string (DATABASE_URL) is not: it carries the database password and bypasses Row Level Security entirely. It must never appear in client code, and never in a VITE_-prefixed variable, because everything prefixed VITE_ is compiled into the JavaScript that anyone can download and read.

**Conventions used in every lab**

- Three files are shared by all labs and live only in the app: src/index.css (design tokens), src/data/courses.js (seed data for Topics 1-4) and src/lib/neon.js (the database client, created in Lab 5.2).
- Each lab folder holds a README.md and, where code changes, a drop-in src/ snapshot.
- Restore a checkpoint with: cp -R labs/<topic>/<lab>/src/. skillforge/src/
- Commit before you prompt. Inspect with `git diff`. Undo with `git restore .`


## Topic 01 — Build a React Web App Using Vibe Coding

Vite · JSX · Components · Props · The Prompt → Read → Correct loop

Vibe coding means building software by prompting an AI agent — but the skill this course teaches is not prompting. It is reading. An agent will hand you working React in seconds, and it will just as cheerfully hand you code that is subtly, expensively wrong. Every lab in this course therefore runs the same five-step loop: Prompt, Generate, Read, Understand, Correct.

In this topic you scaffold the project, generate your first component, and vibe-code a whole landing page. Then you stop and audit what the agent produced. It works — and it contains two deliberate design flaws that Topic 3 will teach you to repair. Recognising them is the point.


### Key Concepts — Topic 01

- **Vibe coding is a loop, not a shortcut** — Prompt → Generate → Read → Understand → Correct. The agent writes; you supply the judgement.
- **A component is just a function** — It takes props (its arguments) and returns JSX describing what the UI should look like.
- **JSX is not HTML** — It compiles to function calls returning plain JavaScript objects. Hence className, camelCase, one root element, and {} for expressions.
- **Props flow one way** — Parent to child, and they are read-only. A child never writes to a prop.
- **The entry point** — index.html holds <div id="root">; main.jsx calls createRoot(...).render(<App/>) to mount React into it.
- **Never ship code you cannot read** — AI output that works is not the same as AI output that is correct. Audit it before you run it.


### Lab 1.1 — Set Up Your Vibe Coding Workspace

Objective: scaffold a Vite + React project and run the vibe-coding loop.

Goal: The learner installs Node, VS Code and an AI coding agent, scaffolds a Vite + React app, and learns how index.html, main.jsx and App.jsx connect to put React on the page.

**What you'll build**

A running Vite + React development server serving your own SkillForge Academy app   (Tech & files: Node 22, Vite, React 19, VS Code, Claude Code / Cursor / Copilot.)

**Step-by-step**

1. Confirm Node.js 20 or newer is installed

   ```bash
   node --version && npm --version
   ```

2. Scaffold a new Vite + React project called skillforge

   ```bash
   npm create vite@latest skillforge -- --template react
   ```

3. Install the dependencies and start the dev server

   ```bash
   cd skillforge && npm install && npm run dev
   ```

4. Open the app at http://localhost:5173 and edit App.jsx — watch it hot-reload
5. Trace the entry point: index.html has <div id="root">, main.jsx mounts <App/> into it

   ```bash
   createRoot(document.getElementById('root')).render(<App />)
   ```

6. Install and launch your AI coding agent, then ask it to explain a file it did not write
7. Practise the loop once: Prompt → Generate → Read → Understand → Correct

**Test it**

The dev server runs at http://localhost:5173, editing App.jsx updates the browser instantly, and you can explain out loud what each of index.html, main.jsx and App.jsx does.

**Watch out for**

If `npm create vite` fails, check `node --version` is 20 or newer. Vite will not run on Node 18.

---


### Lab 1.2 — Your First Vibe-Coded Component

Objective: write a React component that receives data through props.

Goal: The learner prompts an AI agent to generate a CourseCard component, then reads the result line by line to understand components, JSX rules and props destructuring.

**What you'll build**

A reusable <CourseCard /> component showing one course's emoji, title, level, price and rating   (Tech & files: React function components, JSX, props, destructuring, src/components/CourseCard.jsx.)

**Step-by-step**

1. Create the components folder that will hold every component you write

   ```bash
   mkdir -p src/components
   ```

2. Prompt the agent for a CourseCard component taking flat props and using the existing CSS classes
3. Read the output: is it a function that returns JSX? Does it destructure its props?

   ```bash
   export default function CourseCard({ emoji, title, level, price }) { ... }
   ```

4. Check the JSX rules — className not class, one root element, {} around expressions
5. Render <CourseCard /> from App.jsx and pass literal props

   ```bash
   <CourseCard emoji="⚛️" title="React Fundamentals" level="Beginner" price={480} />
   ```

6. Change a prop value and confirm only that card's output changes — props are the component's arguments
7. Try to reassign a prop inside the component and observe why props are read-only

**Test it**

One course card renders with the correct emoji, title, level, price and rating, and changing a prop in App.jsx changes what the card shows.

**Watch out for**

JSX is not HTML: it is `className`, not `class`, and a component must return a single root element (use a `<>…</>` Fragment if you need two).

---


### Lab 1.3 — Vibe-Code the SkillForge Landing Page

Objective: compose a page from components and audit AI-generated code.

Goal: The learner vibe-codes a complete landing page — navbar, hero, course grid and footer — then deliberately identifies the two smells the AI left behind: one giant file, and six copy-pasted cards.

**What you'll build**

A full SkillForge Academy landing page assembled from Navbar, Hero, CourseGrid and Footer   (Tech & files: JSX composition, props, src/App.jsx, src/components/CourseCard.jsx.)

**Step-by-step**

1. Prompt the agent for a landing page with a navbar, hero, six-course grid and footer
2. Run the app. It works — now stop and read it before you accept it

   ```bash
   npm run dev
   ```

3. Smell 1: Navbar, Hero, CourseGrid and Footer are all defined inside App.jsx
4. Smell 2: the grid hardcodes six <CourseCard> elements with copy-pasted props
5. Note both smells. Topic 3 fixes the first with real component files, the second with .map()
6. Confirm the page still uses only the shared classes from index.css
7. Commit nothing yet — Lab 2.1 sets up Git first, and that is the point

**Test it**

The landing page renders a navbar, a hero, six course cards and a footer, and you can name the two design flaws the AI left in the code and say which later lab repairs each one.

**Watch out for**

The AI's code works, but it is one giant file with six copy-pasted cards. Do not 'fix' it yet — Labs 3.2 and 3.3 exist precisely to repair those two smells.

---


## Topic 02 — Deploy Your React Web App to the Cloud

Git & GitHub · Production builds · Vercel · GitHub Actions · Env vars

Code that only runs on your laptop is not software yet. This topic puts your app on the internet, and it introduces the habit that makes fast AI editing safe: commit before you prompt. Git is what lets you read exactly what the agent changed (git diff) and throw it away when it is wrong (git restore).

You will also meet the security rule that governs the rest of the course. Vite compiles every VITE_-prefixed environment variable straight into the JavaScript bundle the browser downloads. A VITE_ variable is therefore public by definition, and can never hold a secret.


### Key Concepts — Topic 02

- **Git is the vibe coder's safety net** — Commit before you prompt. git diff shows what the agent changed; git restore undoes it.
- **React compiles to static files** — npm run build produces dist/ — plain HTML, CSS and JS that any static host can serve.
- **Never commit secrets** — node_modules, dist and .env.local stay out of Git. A leaked credential in history is permanent.
- **VITE_ variables are public** — Anything prefixed VITE_ is baked into the browser bundle at build time. Change one and you must rebuild.
- **Deploy on every push** — Vercel rebuilds from GitHub automatically and gives every branch its own preview URL.
- **SPA deep links need a rewrite** — A static host looks for /courses on disk. Rewrite every path to /index.html or refreshing a route 404s.


### Lab 2.1 — Version Control with Git and GitHub

Objective: version a React project and use Git as a safety net for AI edits.

Goal: The learner initialises a repository, writes a .gitignore that keeps dependencies and secrets out of history, pushes to GitHub, and learns to commit before prompting an AI agent.

**What you'll build**

A GitHub repository holding your SkillForge app, with node_modules, dist and .env.local excluded   (Tech & files: git, GitHub, gh CLI, .gitignore.)

**Step-by-step**

1. Initialise the repository inside your app folder

   ```bash
   git init && git branch -M main
   ```

2. Write .gitignore — node_modules (reinstallable), dist (rebuildable), .env.local (secret)

   ```bash
   printf 'node_modules\ndist\n.env.local\n' > .gitignore
   ```

3. Stage and make the first commit

   ```bash
   git add -A && git commit -m 'Initial SkillForge landing page'
   ```

4. Create the GitHub repository and push

   ```bash
   gh repo create skillforge --public --source=. --push
   ```

5. Now the safety net: commit BEFORE you let an agent refactor anything

   ```bash
   git commit -am 'checkpoint before AI refactor'
   ```

6. Let the agent edit, then inspect exactly what it changed

   ```bash
   git diff
   ```

7. If the agent broke it, throw the change away without losing your work

   ```bash
   git restore .
   ```


**Test it**

The repository exists on GitHub, `git status` is clean, node_modules and .env.local are untracked, and you can demonstrate reverting an AI edit with git restore.

**Watch out for**

Never commit `.env.local`. A secret pushed to GitHub stays in the history forever — rotating the credential is the only real fix.

---


### Lab 2.2 — Deploy Your App to Vercel

Objective: produce a production build and publish it to the cloud.

Goal: The learner inspects what npm run build actually produces, deploys the repository to Vercel, and learns the VITE_ environment-variable rule and the SPA rewrite that React Router will need.

**What you'll build**

A live public URL serving your SkillForge app, redeployed automatically on every git push   (Tech & files: Vite production build, Vercel, vercel.json, environment variables.)

**Step-by-step**

1. Build the app and look at what came out — plain static HTML, CSS and JS

   ```bash
   npm run build && ls dist
   ```

2. Preview the production build locally before you ship it

   ```bash
   npm run preview
   ```

3. Import the GitHub repo in Vercel; the Vite preset sets build=npm run build, output=dist
4. Push a commit and watch Vercel redeploy automatically; open the preview URL for the branch

   ```bash
   git push
   ```

5. Add a vercel.json SPA rewrite so deep links do not 404 once Topic 6 adds routing

   ```bash
   { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
   ```

6. Learn the rule: only VITE_-prefixed vars reach the browser — and they are PUBLIC
7. Learn the corollary: DATABASE_URL must never be a VITE_ var. It bypasses database security

**Test it**

Your app is live on a public Vercel URL, a new git push triggers an automatic redeploy, and you can explain why a VITE_ variable can never hold a secret.

**Watch out for**

A `VITE_`-prefixed variable is compiled into the browser bundle. It is public. Your Neon `DATABASE_URL` must never be one.

---


### Lab 2.3 — Deploy to GitHub Pages with GitHub Actions

Objective: build a CI/CD pipeline and handle static-host routing gotchas.

Goal: The learner writes a GitHub Actions workflow that builds and publishes the app on every push, and solves the two classic static-host problems: the base path and the deep-link 404.

**What you'll build**

A GitHub Actions workflow deploying the app to GitHub Pages on every push to main   (Tech & files: GitHub Actions, actions/deploy-pages, vite.config.js base path.)

**Step-by-step**

1. Create the workflow file that CI will run

   ```bash
   mkdir -p .github/workflows && touch .github/workflows/deploy.yml
   ```

2. Define the build job: checkout, setup-node 22 with npm cache, npm ci, npm run build

   ```bash
   npm ci && npm run build
   ```

3. Grant the workflow the permissions Pages needs

   ```bash
   permissions: { contents: read, pages: write, id-token: write }
   ```

4. Upload dist as the Pages artifact and deploy it

   ```bash
   actions/upload-pages-artifact@v3  # path: dist
   ```

5. Gotcha 1 — Pages serves at /<repo>/, so set the Vite base path

   ```bash
   export default defineConfig({ base: process.env.VITE_BASE || '/' })
   ```

6. Gotcha 2 — deep links 404 on a static host; copy index.html to 404.html as a fallback

   ```bash
   cp dist/index.html dist/404.html
   ```

7. Push and watch the Actions tab build and publish the site

   ```bash
   git push
   ```


**Test it**

The Actions workflow completes green, the site loads at https://<user>.github.io/<repo>/ with its CSS and JS, and refreshing a sub-path does not 404.

**Watch out for**

GitHub Pages serves from `/<repo>/`, so a default `base` of `/` gives a blank page with 404s on every asset.

---


## Topic 03 — Improving Your App by Learning Core React Concepts

Virtual DOM · Components & props · Lists and keys · Events & forms

Topic 1 left you with a page that works and code that does not scale: every component crammed into one file, and six copy-pasted course cards. This topic repairs both, and in doing so teaches the ideas the whole library rests on.

The central insight is that React is declarative. You never tell the browser how to change the page. You describe what the page should look like for the current state, and React compares that description against the previous one and applies the smallest possible set of real DOM edits. Everything else — JSX, props, keys, controlled inputs — follows from that one idea.


### Key Concepts — Topic 03

- **The Virtual DOM** — React builds a JS object tree, diffs it against the previous one, and patches only what changed.
- **Declarative beats imperative** — You describe what the UI should be for the current state; React works out how to get there.
- **Composition over configuration** — The children prop lets a component wrap arbitrary content instead of growing endless options.
- **key is identity, not decoration** — It tells React which row is which across renders. key={index} corrupts state on reorder or delete.
- **The 0 && footgun** — 0 is falsy but not false, so {seats && <Badge/>} renders a literal 0. Write seats > 0 && ...
- **Derived state must not be stored** — If a value can be computed from existing state during render, compute it. Do not mirror it into useState.


### Lab 3.1 — JSX and the Virtual DOM

Objective: explain how JSX and the Virtual DOM turn state into DOM updates.

Goal: The learner builds a side-by-side demo updating a counter imperatively with the real DOM and declaratively with React state, then reads what JSX actually compiles to.

**What you'll build**

A <DomVsReact /> component contrasting document.getElementById mutation with React state   (Tech & files: JSX, Virtual DOM, reconciliation, src/components/DomVsReact.jsx.)

**Step-by-step**

1. Create the demo component

   ```bash
   touch src/components/DomVsReact.jsx
   ```

2. Panel A: update a counter the vanilla way, by reaching into the DOM and mutating it

   ```bash
   document.getElementById('count').textContent = n
   ```

3. Panel B: update the same counter by setting React state and describing the result

   ```bash
   const [n, setN] = useState(0)   // React patches the DOM for you
   ```

4. See what JSX compiles to — a function call that returns a plain object, not HTML

   ```bash
   jsx('h1', { className: 'title', children: 'Hi' })
   ```

5. Learn the JSX rules that follow from that: className, camelCase, one root, {} for expressions

   ```bash
   <>...</>   // a Fragment gives you one root without a wrapper div
   ```

6. Understand reconciliation: React diffs the new object tree against the old and patches the difference
7. See how JSX escapes values to prevent XSS — and what dangerouslySetInnerHTML gives away

**Test it**

Both panels increment identically, you can state why the React version never touches document.getElementById, and you can explain what the Virtual DOM diff actually compares.

**Watch out for**

`dangerouslySetInnerHTML` turns off the escaping that protects you from XSS. JSX escapes values for you — let it.

---


### Lab 3.2 — Components and Props

Objective: refactor a monolith into composable components with one-way data flow.

Goal: The learner breaks the Topic 1 monolith into real component files, introduces a layout component that uses the children prop, and refactors CourseCard to take one course object instead of nine loose props.

**What you'll build**

Navbar, Hero, Footer, Section and CourseGrid as separate components composed by App.jsx   (Tech & files: Components, props, children, composition, src/components/*.jsx.)

**Step-by-step**

1. Extract Navbar, Hero and Footer out of App.jsx into their own files

   ```bash
   src/components/{Navbar,Hero,Footer}.jsx
   ```

2. Build a Section layout component that wraps arbitrary content with the children prop

   ```bash
   export default function Section({ title, children }) { return <section>{children}</section> }
   ```

3. Rewrite App.jsx to compose the components rather than define them

   ```bash
   <Navbar /> <Hero /> <Section>...</Section> <Footer />
   ```

4. Refactor CourseCard to take a single course object — the same shape the database will return

   ```bash
   export default function CourseCard({ course }) { ... }
   ```

5. Confirm data flows one way: parent passes props down; the child never writes to them
6. Give a prop a default value with a default parameter

   ```bash
   function Section({ title = 'Untitled', children }) { ... }
   ```

7. Compare props and state: props come from the parent, state is owned by the component

**Test it**

App.jsx contains no component definitions other than App, the page renders exactly as before, and CourseCard now takes one `course` prop.

**Watch out for**

Props are read-only. If a child needs to change something, the parent passes a callback down; the child never writes to a prop.

---


### Lab 3.3 — Lists, Keys and Conditional Rendering

Objective: render arrays with stable keys and render UI conditionally without bugs.

Goal: The learner replaces six copy-pasted cards with a .map() over the course array, learns why key is an identity rather than decoration, and meets the 0 && rendering footgun.

**What you'll build**

A course grid rendered from data, with an 'Almost full' badge and a proper empty state   (Tech & files: Array.map, the key prop, reconciliation, conditional rendering.)

**Step-by-step**

1. Import the seed data and replace the six hardcoded cards with one .map()

   ```bash
   {courses.map((course) => <CourseCard key={course.id} course={course} />)}
   ```

2. Understand key: it gives React a stable identity for each row across renders
3. Reproduce the bug — switch to key={index}, delete the first row, and watch state stick to the wrong card

   ```bash
   key={index}   // ⛔ breaks on reorder, insert and delete
   ```

4. Add a conditional badge with && for courses that are almost full

   ```bash
   {course.seats < 10 && <span className="badge">Almost full</span>}
   ```

5. Meet the footgun: 0 is falsy but not false, so React renders a literal 0

   ```bash
   {course.seats && ...}   // ⛔ renders 0   →   {course.seats > 0 && ...}
   ```

6. Use a ternary to choose between two outputs, and an early return for an empty list

   ```bash
   if (!courses.length) return <p>No courses match your search.</p>
   ```

7. Confirm the grid still looks identical — but is now driven entirely by data

**Test it**

Six cards render from the array with key={course.id}, courses with fewer than 10 seats show the badge, an empty array shows the empty state, and no literal 0 appears anywhere.

**Watch out for**

`key={index}` looks fine until you delete or reorder a row, at which point React reuses the wrong DOM node and state sticks to the wrong card. And `{seats && …}` renders a literal 0, because 0 is falsy but is not `false`.

---


### Lab 3.4 — Handling Events and Controlled Forms

Objective: handle React events and build controlled inputs without storing derived state.

Goal: The learner adds a search box and a category filter, meets React's synthetic event system and controlled inputs, and learns the single most common AI mistake: mirroring derived state into useState.

**What you'll build**

A working search box and category filter over the course catalogue   (Tech & files: Synthetic events, onChange, onSubmit, controlled inputs, useState (preview).)

**Step-by-step**

1. Add a click handler and see the synthetic event React hands you

   ```bash
   <button onClick={(e) => console.log(e.target)}>
   ```

2. Pass an argument to a handler by wrapping it in an arrow function

   ```bash
   onClick={() => setCategory(cat)}
   ```

3. Stop a form submit from reloading the page

   ```bash
   const onSubmit = (e) => { e.preventDefault(); ... }
   ```

4. Make the search input controlled: value comes from state, onChange writes it back

   ```bash
   <input value={query} onChange={(e) => setQuery(e.target.value)} />
   ```

5. Introduce useState — the minimum you need now; Topic 4 goes deep

   ```bash
   const [query, setQuery] = useState('')
   ```

6. Compute the filtered list DURING RENDER — do not store it in state

   ```bash
   const visible = courses.filter((c) => c.title.includes(query))
   ```

7. Understand the anti-pattern: useState + useEffect to mirror a value you can just compute

**Test it**

Typing in the search box filters the grid live, clicking a category narrows it further, and the filtered array exists only as a local variable — never in useState.

**Watch out for**

Never mirror derived state into `useState` + `useEffect`. If the filtered list can be computed from `courses` and `query` during render, compute it during render.

---


## Topic 04 — React Hooks (The Vibe Way)

useState · useEffect · useRef · useContext · useReducer · Custom hooks

A component that cannot remember anything can only ever render. Hooks give components memory (useState), a way to reach the outside world (useEffect), an escape hatch to the real DOM (useRef), and a way to share both state (useContext) and logic (custom hooks).

Two ideas cause almost every hook bug. First, state is a snapshot: within one render, `count` never changes, which is why setCount(count + 1) twice only adds one. Second, an effect that starts something must be able to stop it: the function you return from useEffect is the cleanup, and React's StrictMode deliberately runs your effects twice in development to expose the ones that forgot it.


### Key Concepts — Topic 04

- **The Rules of Hooks** — Call them at the top level of a component or another hook. React tracks hooks by call order.
- **State is a snapshot** — count does not change mid-render. Use the updater form setCount(c => c + 1) when the next state depends on the previous.
- **Immutable updates** — cart.push(x) does not re-render. Build a new array: [...cart, x].
- **Every effect cleans up after itself** — Timers, subscriptions and listeners are torn down in the function useEffect returns. StrictMode double-invokes effects to expose the ones that don't.
- **useRef is a box that survives renders** — Changing .current does not re-render. Use it for DOM access, focus, scroll and timer ids.
- **Context is dependency injection** — It removes prop drilling. useReducer names the actions that change state. Custom hooks share logic, never state.


### Lab 4.1 — useState — State, Snapshots and Immutability

Objective: manage component state correctly with useState.

Goal: The learner builds an enrollment cart, meets the Rules of Hooks, and learns why state is a snapshot, why the updater form exists, and why mutating an array never re-renders.

**What you'll build**

An enrollment cart owned by App, with Enroll / Remove buttons on every course card   (Tech & files: useState, the Rules of Hooks, immutable updates, lifting state up.)

**Step-by-step**

1. Add cart state to App — it lives in the closest common ancestor of everything that needs it

   ```bash
   const [cart, setCart] = useState([])
   ```

2. Learn the Rules of Hooks: top level only, and only inside components or other hooks
3. Add a course immutably — build a new array, never push into the old one

   ```bash
   setCart((prev) => [...prev, course.id])   // ⛔ cart.push(id) does not re-render
   ```

4. Remove a course with filter

   ```bash
   setCart((prev) => prev.filter((id) => id !== course.id))
   ```

5. See the snapshot: calling setCount(count + 1) twice only increments once

   ```bash
   setCount(count + 1); setCount(count + 1)   // ⛔ +1, not +2
   ```

6. Fix it with the updater form, which always reads the latest value

   ```bash
   setCount((c) => c + 1); setCount((c) => c + 1)   // ✅ +2
   ```

7. Pass cart and its handlers down as props — this is 'lifting state up'

**Test it**

Clicking Enroll adds the course to the cart summary and the button flips to Remove; clicking twice quickly with the updater form increments correctly.

**Watch out for**

`cart.push(id)` mutates the array and does not re-render. Build a new one: `[...cart, id]`. And when the next state depends on the previous, use the updater form `setCart(prev => …)`.

---


### Lab 4.2 — useEffect — Side Effects and Cleanup

Objective: synchronise a component with the outside world and clean up after it.

Goal: The learner writes three effects — a document title, a localStorage save, and an interval countdown — and learns the dependency array, the cleanup function, and why StrictMode runs effects twice.

**What you'll build**

A live document title, a cart persisted to localStorage, and an enrollment countdown timer   (Tech & files: useEffect, dependency arrays, cleanup functions, StrictMode, localStorage.)

**Step-by-step**

1. Sync the browser tab title with the cart count

   ```bash
   useEffect(() => { document.title = `Cart (${cart.length})` }, [cart])
   ```

2. Learn the three dependency-array forms: none (every render), [] (once), [deps] (on change)
3. Persist the cart on every change, and restore it with lazy initial state

   ```bash
   useState(() => JSON.parse(localStorage.getItem('cart')) ?? [])
   ```

4. Start an interval — and return a cleanup function that clears it

   ```bash
   useEffect(() => { const id = setInterval(tick, 1000); return () => clearInterval(id) }, [])
   ```

5. Delete the cleanup and watch the countdown speed up: StrictMode ran the effect twice
6. Understand why that double-invoke is a feature — it exposes effects that never clean up
7. Meet the anti-pattern: never use useEffect to compute state you could derive during render

**Test it**

The tab title tracks the cart, the cart survives a page refresh, the countdown ticks once per second, and removing the clearInterval visibly breaks it.

**Watch out for**

An effect that starts a timer, a subscription or a listener must return a cleanup function that stops it. StrictMode runs effects twice in development on purpose, to make the missing cleanup obvious.

---


### Lab 4.3 — useRef — DOM Access and Values That Don't Re-render

Objective: use refs for imperative DOM work and for values that must not trigger a render.

Goal: The learner focuses the search box on mount and with a keyboard shortcut, scrolls the grid into view, and counts renders with a ref — proving that changing .current never re-renders.

**What you'll build**

A focus-on-mount search box, a 'press / to search' shortcut, and a render counter   (Tech & files: useRef, DOM refs, ref as a prop in React 19, scrollIntoView.)

**Step-by-step**

1. Attach a ref to the search input and focus it when the component mounts

   ```bash
   const inputRef = useRef(null); useEffect(() => inputRef.current.focus(), [])
   ```

2. In React 19, ref is an ordinary prop on a function component — forwardRef is no longer needed

   ```bash
   function SearchBar({ ref }) { return <input ref={ref} /> }
   ```

3. Add a keyboard shortcut that focuses the box when the user presses /
4. Scroll the course grid into view from a hero button

   ```bash
   gridRef.current.scrollIntoView({ behavior: 'smooth' })
   ```

5. Now the second job: hold a value across renders WITHOUT causing one

   ```bash
   const renders = useRef(0); renders.current++
   ```

6. Compare with useState: changing state re-renders; changing .current does not
7. Never read or write a ref during render — refs belong in effects and event handlers

**Test it**

The search box is focused on load and when you press /, the Browse button scrolls the grid into view, and the render counter increases without causing an extra render.

**Watch out for**

Changing `ref.current` does not re-render, and you must never read or write a ref during render. In React 19, `ref` is an ordinary prop — `forwardRef` is no longer needed, though most AI-generated code still uses it.

---


### Lab 4.4 — useContext and useReducer — State Without Prop Drilling

Objective: share state across a tree with Context and manage it with a reducer.

Goal: The learner moves the theme and the cart into React Context, converts the cart to a useReducer store with named actions, and guards each context with a custom hook.

**What you'll build**

A ThemeProvider that toggles dark mode and a CartProvider driven by a reducer   (Tech & files: createContext, useContext, useReducer, provider composition, useMemo.)

**Step-by-step**

1. Feel the problem first: pass `theme` down three levels as a prop. That is prop drilling
2. Create the theme context and provider

   ```bash
   const ThemeContext = createContext(null)
   ```

3. Toggle the theme by setting a data attribute the CSS already reacts to

   ```bash
   document.documentElement.dataset.theme = next
   ```

4. Guard the consumer so a missing provider fails loudly instead of returning undefined

   ```bash
   if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
   ```

5. Convert the cart to a reducer with named actions ADD, REMOVE and CLEAR

   ```bash
   const [cart, dispatch] = useReducer(cartReducer, [])
   ```

6. Keep the reducer pure — same input, same output, no side effects

   ```bash
   case 'ADD': return [...state, action.id]
   ```

7. Wrap <App/> in both providers, and memoise the provider value to avoid needless re-renders

   ```bash
   <ThemeProvider><CartProvider><App /></CartProvider></ThemeProvider>
   ```


**Test it**

The navbar toggle switches the whole app between light and dark, the cart still works through dispatch, and using useCart outside its provider throws a clear error.

**Watch out for**

Context is dependency injection, not a state manager. Guard the consumer hook so using it outside its provider throws a clear error rather than silently returning `undefined`.

---


### Lab 4.5 — Custom Hooks — Sharing Logic, Not State

Objective: extract reusable stateful logic into custom hooks.

Goal: The learner writes useLocalStorage and useDebounce, wires the debounce into the search box, and learns the near-universal misconception that a custom hook shares state between components.

**What you'll build**

src/hooks/useLocalStorage.js and src/hooks/useDebounce.js, with search debounced to 300 ms   (Tech & files: Custom hooks, hook naming rules, useEffect cleanup, localStorage.)

**Step-by-step**

1. Spot the extractable logic: the same useState + useEffect pair appears in two components
2. Write useLocalStorage — read once lazily, write on every change

   ```bash
   export function useLocalStorage(key, initial) { ... }
   ```

3. Write useDebounce using useState, useEffect and a cleanup that cancels the pending timer

   ```bash
   useEffect(() => { const id = setTimeout(() => setDebounced(value), delay); return () => clearTimeout(id) }, [value, delay])
   ```

4. A custom hook is just a function starting with 'use' that calls other hooks — nothing more
5. Wire the debounce into the search box so filtering waits 300 ms after typing stops

   ```bash
   const search = useDebounce(query, 300)
   ```

6. Understand the misconception: two components calling useDebounce get two INDEPENDENT states
7. Hooks share logic. Context (Lab 4.4) shares state. They are not the same tool

**Test it**

Typing in the search box no longer filters on every keystroke but 300 ms after you stop, the cart still persists across a refresh, and both hooks live in src/hooks/.

**Watch out for**

A custom hook shares logic, never state. Two components calling `useDebounce` each get their own independent state — this is the single most common misconception about hooks.

---


## Topic 05 — Integrating APIs and Data into Your React App

fetch · Loading & error states · Neon Postgres · Data API · Auth · RLS

Until now SkillForge has been a pretend app: the catalogue lived in a JavaScript array and an enrolment vanished when you closed the tab. This topic connects it to the real world — first to a public REST API, then to your own Postgres database on Neon.

The network is not your computer. It is slow, it fails, and it answers out of order. Every remote read therefore has three states — loading, error and success — and AI-generated code reliably writes only two of them. Neon adds a second trap: a query error resolves into { data, error }, while a network error rejects the promise. Handle only one and a single typo in .env.local leaves your UI shimmering on a loading skeleton forever.

Finally, you will learn where security actually lives. It is not in hiding the Data API URL — that URL is public. It is in Row Level Security: Postgres policies that read the signed-in user's id straight out of the JWT with auth.user_id() and decide, row by row, what that user may see and change. A client-side check is a convenience. RLS is the boundary.


### Key Concepts — Topic 05

- **Every remote read has three states** — Loading, error, success. AI-generated code writes two of them and forgets the error branch.
- **fetch does not reject on 404** — Only a network failure rejects. Check response.ok, or you will parse an error page and render nonsense.
- **Two failure channels** — A query error resolves into { data, error }; a network error rejects. Handle both, and clear loading in a finally.
- **GRANTs and RLS are different things** — A GRANT says whether a role may touch a table at all; a policy says which rows. RLS only ever narrows a GRANT — it never widens it.
- **The JWT is the security boundary** — Neon Auth signs it, the client attaches it, and Postgres reads auth.user_id() out of it. It cannot be forged from the browser.
- **Public URLs, private connection string** — The VITE_NEON_* URLs are safe to ship. DATABASE_URL carries the password and bypasses RLS — it must never reach the browser.


### Lab 5.1 — Fetching Data from a Public REST API

Objective: read remote data with correct loading, error and cancellation handling.

Goal: The learner fetches an instructor list from a public API, renders all three states of a remote read, and cancels stale requests with an AbortController before extracting a useFetch hook.

**What you'll build**

An 'Our Instructors' section fed by a public REST API, with skeletons and an error branch   (Tech & files: fetch, async/await, response.ok, AbortController, src/hooks/useFetch.js.)

**Step-by-step**

1. Fetch the instructor list inside an effect

   ```bash
   const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=4')
   ```

2. Check response.ok — fetch does NOT reject on a 404 or a 500

   ```bash
   if (!res.ok) throw new Error(`Request failed: ${res.status}`)
   ```

3. Never make the useEffect callback itself async — it would return a Promise, not a cleanup function

   ```bash
   useEffect(() => { async function load() { ... } load() }, [])
   ```

4. Render all three states: loading skeletons, an error message, and the data

   ```bash
   if (loading) return <Skeletons />; if (error) return <p className="error">{error}</p>
   ```

5. Cancel a stale request in the effect cleanup so a slow response cannot overwrite a fresh one

   ```bash
   const c = new AbortController(); ... ; return () => c.abort()
   ```

6. Ignore the AbortError — it means 'replaced', not 'failed'
7. Extract the whole pattern into a reusable useFetch hook (the Lab 4.5 technique)

   ```bash
   const { data, loading, error } = useFetch(url)
   ```


**Test it**

Four instructor cards appear after a brief skeleton, throttling the network shows the skeletons, and pointing the URL at a bad path renders the error message instead of a blank space.

**Watch out for**

`fetch` does not reject on a 404 or a 500; only a network failure rejects. Check `response.ok`. And never make the `useEffect` callback itself `async` — it would return a Promise where React expects a cleanup function.

---


### Lab 5.2 — Reading from a Neon Postgres Database

Objective: stand up a Neon database and read it from React through the Data API.

Goal: The learner creates a Neon project, enables Neon Auth and the Data API, runs the schema with its GRANTs and RLS policies, and replaces the hardcoded course array with a live database read.

**What you'll build**

src/lib/neon.js and a useCourses() hook reading the live courses table   (Tech & files: Neon, Data API (PostgREST), @neondatabase/neon-js, GRANT, Row Level Security.)

**Step-by-step**

1. Create a free Neon project, then enable Neon Auth and the Data API in the console
2. Add http://localhost:5173 to Neon's allowed origins — Neon Auth enforces CORS
3. Run neon/schema.sql in the SQL Editor: tables, GRANTs, RLS policies and seed data

   ```bash
   grant select on public.courses to anonymous;
   ```

4. Install the client and create .env.local from the example, then RESTART the dev server

   ```bash
   npm install @neondatabase/neon-js && cp .env.example .env.local
   ```

5. Create the client — both VITE_NEON_* URLs are public and safe in the bundle

   ```bash
   export const neon = createClient({ auth: { url, adapter: BetterAuthReactAdapter() }, dataApi: { url } })
   ```

6. Write useCourses() and handle BOTH failure channels, clearing loading in a finally

   ```bash
   if (error) throw new Error(error.message)   // then catch network rejections too
   ```

7. Understand GRANT vs RLS: a GRANT says whether a role may touch the table; a policy says which rows

**Test it**

The catalogue renders from Postgres, editing a course title in the Neon table editor changes the page after a refresh, and a deliberately wrong Data API URL shows an error instead of an endless skeleton.

**Watch out for**

Neon's `anonymous` role has no privileges by default. Row Level Security can only ever narrow what a role may do, never widen it — so a table with a perfect SELECT policy still fails with `permission denied for table` until you `GRANT SELECT`. Remember also that Vite reads `.env.local` only at boot: restart the dev server.

---


### Lab 5.3 — Full CRUD Against Neon

Objective: create, read, update and delete rows safely from a React app.

Goal: The learner builds a useEnrollments hook covering all four verbs, handles the unique-violation error, implements optimistic UI with rollback, and hits a deliberate row-level-security refusal.

**What you'll build**

A useEnrollments() hook with enroll, updateStatus and remove, plus an enrollment list   (Tech & files: insert / select / update / delete, .eq() filters, error code 23505, optimistic UI.)

**Step-by-step**

1. Insert a row — and never send user_id; the column defaults to auth.user_id()

   ```bash
   await neon.from('enrollments').insert({ course_id, status: 'active' }).select().single()
   ```

2. Handle 23505, the unique_violation from unique(user_id, course_id) — 'already enrolled'

   ```bash
   if (error.code === '23505') return { error: { message: 'Already enrolled.' } }
   ```

3. Update a row — the .eq() filter is NOT optional

   ```bash
   await neon.from('enrollments').update({ status }).eq('id', id)
   ```

4. Understand the hazard: an update or delete with no filter rewrites every row RLS lets you touch
5. Delete a row, and apply optimistic UI: change local state first, roll back if the server refuses

   ```bash
   setEnrollments(previous)   // rollback
   ```

6. Call the hook ONCE in App and pass the pieces down — two calls give two divergent copies
7. Now click Enroll while signed out and read the error. RLS refuses you. This is the point

   ```bash
   new row violates row-level security policy
   ```


**Test it**

Signed out, the enroll attempt is refused by row-level security with a clear message, and you can explain exactly why — auth.user_id() is NULL and no policy admits the anonymous role.

**Watch out for**

An `update()` or `delete()` without an `.eq()` filter rewrites or destroys every row RLS lets you touch. Never send `user_id` from the client — the column defaults to `auth.user_id()`, so Postgres stamps it from the verified token.

---


### Lab 5.4 — Authentication and Row Level Security with Neon Auth

Objective: authenticate users and let the database enforce who may see which rows.

Goal: The learner adds sign-up and sign-in with Neon Auth, gates the UI on the session-loading flag, and watches the previously-refused enrollment succeed once a JWT carries a real user id.

**What you'll build**

An AuthProvider, a sign-in / sign-up form, and a session-aware navbar   (Tech & files: Neon Auth, JWT, useSession, auth.user_id(), RLS policies.)

**Step-by-step**

1. Create AuthContext on top of Neon Auth's session hook

   ```bash
   const { data, isPending } = neon.auth.useSession()
   ```

2. Expose signUp, signIn and signOut — note that Neon Auth requires a name on sign-up

   ```bash
   neon.auth.signUp.email({ email, password, name })
   ```

3. Every auth call resolves to { data, error } and never throws — check error or nothing happens
4. Gate the UI on loading, or the page flashes 'signed out' at a signed-in user

   ```bash
   if (authLoading) return <p>Checking your session…</p>
   ```

5. Wrap the app: ThemeProvider → AuthProvider → CartProvider
6. Sign up, then retry the Lab 5.3 enrollment. It now succeeds
7. Understand why: the JWT carries your user id, Postgres reads it with auth.user_id(), and the policy matches

   ```bash
   using ((select auth.user_id()) = user_id)
   ```


**Test it**

You can sign up, sign in and sign out; enrolling now writes a row; a second browser profile signed in as a different user cannot see your enrollments.

**Watch out for**

The session resolves asynchronously. Gate the UI on the loading flag, or the page flashes 'signed out' at a signed-in user. Neon Auth also enforces CORS: add `http://localhost:5173` to the allowed origins or every auth request fails preflight.

---


## Topic 06 — React Router for Real App Navigation

Routes · Layouts · Dynamic params · Protected routes · Deploy full stack

A real application has more than one page. React Router turns your single HTML document into a multi-page experience: the URL changes, the view swaps, and the server is never asked for a new document.

Two lessons matter most here. Put filter state in the URL, not in a component, so a filtered view is shareable, bookmarkable and survives the back button. And when you guard a route behind authentication, wait for the session to finish loading before you redirect — otherwise a signed-in user is bounced to /login on every single refresh. That guard is user experience, not security; the database policies you wrote in Topic 5 are what actually protect the data.


### Key Concepts — Topic 06

- **A Single Page Application** — One HTML document. JavaScript swaps the view and rewrites the URL with no server round-trip.
- **<Link> not <a>** — A plain anchor reloads the page and throws away every piece of React state you were holding.
- **Layout routes and <Outlet/>** — A pathless parent route renders the shared chrome; <Outlet/> is where the matched child appears.
- **URL state beats component state** — Filters in ?category=Frontend are shareable, bookmarkable, and survive the back button and a refresh.
- **Wait for auth before you redirect** — The session resolves asynchronously. Guard on loading first, or a signed-in user is bounced to /login on every refresh.
- **A client guard is UX, not security** — Anyone can edit the JavaScript. Row Level Security on the server is what actually protects the data.


### Lab 6.1 — Routes, Links and Layout Routes

Objective: turn a single page into a multi-page single-page application.

Goal: The learner installs React Router, declares routes for home, courses and about, and builds a layout route whose Outlet renders the matched child inside shared navbar and footer chrome.

**What you'll build**

A RootLayout with <Outlet/>, plus HomePage, CoursesPage and AboutPage   (Tech & files: react-router-dom, BrowserRouter, Routes, Route, Link, NavLink, Outlet.)

**Step-by-step**

1. Install the router and wrap the app in BrowserRouter

   ```bash
   npm install react-router-dom
   ```

2. Declare the routes inside a pathless layout route

   ```bash
   <Route element={<RootLayout />}><Route index element={<HomePage />} /></Route>
   ```

3. Build RootLayout: Navbar, an <Outlet/> for the matched page, and Footer

   ```bash
   <Navbar /><main><Outlet /></main><Footer />
   ```

4. Navigate with <Link>, never a plain <a> — an anchor reloads and destroys your React state

   ```bash
   <Link to="/courses">Courses</Link>
   ```

5. Style the active tab with NavLink's isActive render prop

   ```bash
   <NavLink to="/courses" style={({ isActive }) => ...} />
   ```

6. Understand the SPA: the URL changes, but the server is never asked for a new document
7. Remember Lab 2.2 — this is exactly why a static host needs the SPA rewrite

**Test it**

Clicking Courses and About swaps the page without a full reload, the navbar and footer never re-mount, and the active tab is highlighted.

**Watch out for**

Use `<Link>`, never a plain `<a>`. An anchor triggers a full page reload, which throws away all your React state and refetches the whole bundle.

---


### Lab 6.2 — Dynamic Routes, URL State and 404s

Objective: read route parameters, navigate imperatively, and keep filter state in the URL.

Goal: The learner adds a course detail page at /courses/:slug, fetches a single row with maybeSingle, moves the search and category filters into the query string, and adds a real catch-all 404 route.

**What you'll build**

A CourseDetailPage at /courses/:slug, a NotFoundPage, and shareable filter URLs   (Tech & files: useParams, useNavigate, useSearchParams, maybeSingle(), catch-all routes.)

**Step-by-step**

1. Add a dynamic segment and read it with useParams

   ```bash
   <Route path="courses/:slug" element={<CourseDetailPage />} />
   ```

2. Fetch exactly one row — maybeSingle() returns null instead of erroring when nothing matches

   ```bash
   await neon.from('courses').select('*').eq('slug', slug).maybeSingle()
   ```

3. Render a real 404 when the course is null, and a catch-all route for unknown paths

   ```bash
   <Route path="*" element={<NotFoundPage />} />
   ```

4. Navigate imperatively after an action with useNavigate

   ```bash
   const navigate = useNavigate(); navigate(-1)   // back
   ```

5. Move the filters into the URL so they are shareable and survive a refresh

   ```bash
   const [searchParams, setSearchParams] = useSearchParams()
   ```

6. Confirm /courses?category=Frontend&q=hooks restores the exact filtered view
7. Understand the rule: <Link> for user-initiated navigation, useNavigate after an action

**Test it**

Clicking a course card opens its detail page, /courses/does-not-exist renders the 404, and pasting /courses?category=Frontend&q=hooks into a fresh tab restores the filtered grid.

**Watch out for**

`.maybeSingle()` returns `null` rather than erroring when nothing matches — that is exactly what you want to render a real 404 page.

---


### Lab 6.3 — Protected Routes and Nested Dashboards

Objective: guard routes behind authentication and nest a dashboard layout.

Goal: The learner builds a ProtectedRoute wrapper, nests My Courses and Profile inside a dashboard layout, returns the user to the page they wanted after login, and learns why a client guard is not security.

**What you'll build**

A ProtectedRoute component and a nested /dashboard area with two child routes   (Tech & files: Navigate, useLocation, nested routes, Outlet, redirect after login.)

**Step-by-step**

1. Write the guard: redirect to /login when there is no user

   ```bash
   if (!user) return <Navigate to="/login" replace />
   ```

2. CRITICAL — wait for the session to resolve before you redirect

   ```bash
   if (loading) return <p>Checking your session…</p>
   ```

3. Without that gate a signed-in user is bounced to /login on every single refresh
4. Use replace so the back button does not trap the user in a redirect loop
5. Capture the attempted URL and send the user back there after they sign in

   ```bash
   navigate(location.state?.from ?? '/dashboard', { replace: true })
   ```

6. Nest the dashboard: a layout route with an <Outlet/> and two child routes

   ```bash
   <Route path="dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>}>
   ```

7. Understand the boundary: this guard is UX. Anyone can edit the JS. RLS is the real security

**Test it**

Visiting /dashboard/my-courses signed out redirects to /login; after signing in you land back on /dashboard/my-courses; refreshing while signed in keeps you there.

**Watch out for**

Wait for `useAuth().loading` to become false before redirecting, or a signed-in user is bounced to `/login` on every refresh. And remember: anyone can edit your JavaScript, so this guard is UX. RLS is the security boundary.

---


### Lab 6.4 — Capstone — Assemble the Full-Stack App

Objective: assemble every concept in the course into one working application.

Goal: The learner brings the whole app together — components, hooks, context, a Neon backend, authentication and routing — and grades it against a rubric that maps each concept to the file that proves it.

**What you'll build**

The complete SkillForge Academy app: catalogue, search, cart, auth, dashboard and routing   (Tech & files: The whole stack — React 19, React Router 7, Neon Data API, Neon Auth, RLS.)

**Step-by-step**

1. Confirm the provider order in main.jsx

   ```bash
   <BrowserRouter><ThemeProvider><AuthProvider><CartProvider><App /></...>
   ```

2. Walk the rubric: point at the file proving each concept — props, keys, effects, refs, context
3. Point at the custom hooks: useCourses, useCourse, useEnrollments, useDebounce, useLocalStorage
4. Point at the three states in every data hook — loading, error, success — and the finally
5. Point at the security boundary: neon/schema.sql, not any line of JavaScript
6. Run the AI React Bug Checklist over your own code and fix what it catches
7. Build it clean before you ship

   ```bash
   npm run build
   ```


**Test it**

The app builds with no errors, every rubric row maps to a real file in your project, and you can defend each architectural choice out loud.

**Watch out for**

Run the AI React Bug Checklist over your own code before you call the capstone done.

---


### Lab 6.5 — Deploy the Full-Stack App to Vercel and Neon

Objective: deploy a React app with a live database and authentication to production.

Goal: The learner promotes the schema to a Neon production branch, sets build-time environment variables in Vercel, allow-lists the production origin for Neon Auth, and runs a production smoke test and security review.

**What you'll build**

A live, public, full-stack SkillForge Academy — real database, real accounts, real RLS   (Tech & files: Vercel, Neon branches, environment variables, CORS origins, vercel.json.)

**Step-by-step**

1. Run neon/schema.sql against the Neon production branch — GRANTs and policies must exist there too
2. Import the repo in Vercel: framework Vite, build npm run build, output dist
3. Set VITE_NEON_DATA_API_URL and VITE_NEON_AUTH_URL for Production AND Preview
4. Remember: VITE_ vars are baked in at BUILD time — changing one needs a redeploy, not a restart
5. Add the Vercel production and preview domains to Neon's allowed origins, or auth silently fails
6. Ship the SPA rewrite so /courses/react-fundamentals does not 404 on refresh

   ```bash
   { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
   ```

7. Security review — prove the connection string never reached the browser

   ```bash
   grep -r "postgresql://" dist/   # must return nothing
   ```


**Test it**

The live URL loads the catalogue signed out, a deep link works after a refresh, you can sign up and enroll in production, and grepping the built bundle for a connection string returns nothing.

**Watch out for**

`VITE_` variables are baked in at build time. Changing one in the Vercel dashboard does nothing until you redeploy. And add your production domain to Neon's allowed origins, or auth works locally and fails in production.

---


## Appendix A — The AI React Bug Checklist

This is the course in one page. Every item is a mistake AI coding agents reliably make, and every one of them appears in a lab. Run this list against generated code before you run the app.

**Rendering**

- key={index} on a list — breaks on reorder, insert and delete. Use a stable id. (Lab 3.3)
- {count && <Badge/>} renders a literal 0, because 0 is falsy but not false. Use count > 0 && … (Lab 3.3)
- Mutating props or state — cart.push(x) does not re-render. Build a new array. (Labs 3.2, 4.1)
- dangerouslySetInnerHTML offered casually — it turns off the escaping that prevents XSS. (Lab 3.1)

**State and effects**

- Derived state stored in useState + useEffect — compute it during render instead. The most common AI React mistake. (Labs 3.4, 4.2)
- setCount(count + 1) called twice only increments once. State is a snapshot; use setCount(c => c + 1). (Lab 4.1)
- useEffect with no cleanup — timers, subscriptions and listeners leak. StrictMode double-invokes effects to expose this. (Lab 4.2)
- Missing or wrong dependency array — useEffect(fn) with no array runs after every render. (Lab 4.2)
- forwardRef in React 19 — no longer needed; ref is an ordinary prop. (Lab 4.3)
- Reading or writing ref.current during render. (Lab 4.3)
- Assuming a custom hook shares state between components. It shares logic only. (Lab 4.5)
- Calling a data hook in two components — you get two divergent copies. Call it once, pass the pieces down. (Lab 5.3)

**Data and the backend**

- No error state — every remote read has three states; agents write two. (Lab 5.1)
- response.ok unchecked — fetch does not reject on a 404 or a 500. (Lab 5.1)
- An async useEffect callback — it returns a Promise where React expects a cleanup function. (Lab 5.1)
- No AbortController — a stale response overwrites a fresh one. (Lab 5.1)
- Handling only one of Neon's two failure channels — a query error resolves into { data, error }, a network error rejects. Handle both, and clear loading in a finally. (Lab 5.2)
- Forgetting the GRANTs — Neon's anonymous role has no privileges by default, and RLS never widens a GRANT. (Lab 5.2)
- RLS enabled with no matching policy — the default is deny, so you get an empty list and no error at all. (Lab 5.2)
- The origin not allow-listed — Neon Auth enforces CORS, and the user appears permanently signed out. (Labs 5.4, 6.5)
- update() or delete() with no .eq() filter — rewrites or destroys every row RLS lets you touch. (Lab 5.3)
- Sending user_id from the client — the column defaults to auth.user_id(). (Lab 5.3)
- DATABASE_URL in client code, or any secret in a VITE_ variable. (Labs 2.2, 5.2)
- No loading gate on the session — the first paint shows 'signed out' to a signed-in user. (Labs 5.4, 6.3)
- Inventing a Supabase API — Neon Auth is Better Auth: useSession(), signIn.email(), signUp.email() (which requires a name). (Lab 5.4)

**Routing**

- <a href> instead of <Link> — a full page reload throws away all your React state. (Lab 6.1)
- A client-side guard mistaken for security — RLS on the server is the real boundary. (Lab 6.3)
- Redirecting before auth resolves. (Lab 6.3)
- Deep links 404 on a static host — you need an SPA rewrite or a 404.html fallback. (Labs 2.2, 2.3, 6.5)
- Changing a VITE_ env var and expecting a live change — they are baked in at build time. (Labs 2.2, 6.5)


## Appendix B — Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Blank page, console says 'Missing Neon env vars' | No .env.local | Copy .env.example to .env.local, fill it in, restart the dev server |
| Env var changes have no effect | VITE_ vars are baked in at build time | Restart the dev server locally; redeploy on Vercel |
| Loading skeleton never stops | A rejected Data API promise with no catch/finally | Handle both failure channels (Lab 5.2) |
| permission denied for table courses | The role has no GRANT | Run the GRANT statements in neon/schema.sql |
| Query returns [] with no error | RLS is on and no policy matches | Add the policy; RLS denies by default |
| CORS error on /auth/get-session | Origin not allow-listed in Neon | Add your dev and production URLs to Neon's allowed origins |
| 'Objects are not valid as a React child' | Rendering an error object | Render error.message |
| new row violates row-level security policy | Signed out, so auth.user_id() is NULL | Sign in — this is RLS doing its job (Lab 5.4) |
| Insert fails with code 23505 | The unique (user_id, course_id) constraint | Already enrolled — handle it gracefully (Lab 5.3) |
| Sign-up fails validation | Neon Auth requires a name | Pass { email, password, name } (Lab 5.4) |
| Signed-in user bounced to /login on refresh | Guard redirects before loading is false | Wait for loading (Lab 6.3) |
| Deep link 404s in production | No SPA fallback on the static host | Add the vercel.json rewrite (Labs 2.2, 6.5) |
| Effect runs twice in development | StrictMode, on purpose | Add the missing cleanup |


## Appendix C — Glossary

- **anonymous / authenticated** — The two Postgres roles Neon's Data API uses for requests without and with a valid JWT. anonymous starts with no privileges at all.
- **auth.user_id()** — A Postgres function returning the signed-in user's id (the JWT 'sub' claim) as text, or NULL when signed out. The heart of every RLS policy.
- **Cleanup function** — The function returned from useEffect. React runs it before the next effect and on unmount.
- **Component** — A JavaScript function that returns JSX. The unit of reuse in React.
- **Controlled input** — An input whose value comes from state and whose onChange updates that state.
- **CORS** — The browser rule that a page may only call an origin that has explicitly allowed it. Neon Auth enforces it.
- **Custom hook** — A function whose name begins with 'use' and which calls other hooks. Shares logic; each caller gets its own state.
- **Data API (Neon)** — A PostgREST-compatible REST layer auto-generated in front of your Postgres tables, callable from the browser.
- **Declarative** — Describing what the UI should be for the current state, and letting React work out how to change the DOM.
- **Dependency array** — The second argument to useEffect. None = every render; [] = once; [deps] = when deps change.
- **Derived state** — A value computable from existing state. Compute it during render; do not store it.
- **GRANT** — SQL that decides whether a role may touch a table at all. RLS then decides which rows. RLS never widens a GRANT.
- **JSX** — The HTML-like syntax in .jsx files. It compiles to function calls returning plain JavaScript objects.
- **JWT** — The signed token proving who a user is. neon-js attaches it to every Data API request; Postgres reads it with auth.user_id().
- **key** — The prop that gives React a stable identity for a list row across renders. Not merely 'an id React needs'.
- **Lifting state up** — Moving state to the closest common ancestor of the components that need it.
- **Neon branch** — A copy-on-write copy of your database. Point preview deployments at a branch so they never touch production data.
- **Props** — The arguments to a component. Read-only, and they flow one way: parent to child.
- **Reconciliation** — React diffing the new Virtual DOM tree against the previous one and patching only the difference.
- **Ref** — A mutable { current } box that survives re-renders and does not cause one when changed.
- **RLS (Row Level Security)** — Postgres policies deciding, per row, who may select, insert, update or delete. The real security boundary.
- **SPA** — Single Page Application — one HTML document; JavaScript swaps the view and rewrites the URL.
- **State** — Data a component remembers between renders, and which triggers a re-render when it changes.
- **StrictMode** — A development-only wrapper that double-invokes components and effects to surface missing cleanup.
- **Updater form** — setCount(c => c + 1). Reads the latest value rather than the render's snapshot.
- **Virtual DOM** — React's in-memory object tree describing the UI. Cheap to build and diff; the real DOM is what is expensive.
