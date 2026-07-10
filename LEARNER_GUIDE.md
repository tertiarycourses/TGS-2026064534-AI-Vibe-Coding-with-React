# Build Full Stack React Web App with Vibe Coding — Learner Guide

**WSQ Course Code:** TGS-2020505042  |  **Conducted by:** Tertiary Infotech Academy Pte Ltd (UEN 201200696W)  |  **Version v3.0 · 11 July 2026**

## Contents

- [Introduction](#introduction)
- [The Vibe Coding Loop](#the-vibe-coding-loop)
- [Course Learning Outcomes](#course-learning-outcomes)
- [Before You Start — Environment Setup](#before-you-start--environment-setup)
- [The JavaScript You Need for React](#the-javascript-you-need-for-react)
  - [Arrow functions](#arrow-functions)
  - [Template literals, ?. and ??](#template-literals--and-)
  - [Destructuring, rest and spread](#destructuring-rest-and-spread)
  - [Array methods: map and filter](#array-methods-map-and-filter)
  - [Ternary and && rendering](#ternary-and--rendering)
  - [Promises and async / await](#promises-and-async--await)
- [Topic 01 — Build a React Web App Using Vibe Coding](#topic-01--build-a-react-web-app-using-vibe-coding)
  - [Key Concepts — Topic 01](#key-concepts--topic-01)
  - [Concepts Explained — Topic 01](#concepts-explained--topic-01)
  - [Deep Dive — What vibe coding actually is](#deep-dive--what-vibe-coding-actually-is)
  - [Deep Dive — Why JSX is not HTML](#deep-dive--why-jsx-is-not-html)
  - [Deep Dive — Components and props: functions and their arguments](#deep-dive--components-and-props-functions-and-their-arguments)
  - [Deep Dive — A component is a pure function](#deep-dive--a-component-is-a-pure-function)
  - [Lab 1.1 — Set Up Your Vibe Coding Workspace](#lab-11--set-up-your-vibe-coding-workspace)
  - [Lab 1.2 — Your First Vibe-Coded Component](#lab-12--your-first-vibe-coded-component)
  - [Lab 1.3 — Vibe-Code the SkillForge Landing Page](#lab-13--vibe-code-the-skillforge-landing-page)
- [Topic 02 — Deploy Your React Web App to the Cloud](#topic-02--deploy-your-react-web-app-to-the-cloud)
  - [Key Concepts — Topic 02](#key-concepts--topic-02)
  - [Concepts Explained — Topic 02](#concepts-explained--topic-02)
  - [Deep Dive — Git is the vibe coder's safety net](#deep-dive--git-is-the-vibe-coders-safety-net)
  - [Deep Dive — From build to deployment, and the secrets rule](#deep-dive--from-build-to-deployment-and-the-secrets-rule)
  - [Deep Dive — Why refreshing a route can 404](#deep-dive--why-refreshing-a-route-can-404)
  - [Lab 2.1 — Version Control with Git and GitHub](#lab-21--version-control-with-git-and-github)
  - [Lab 2.2 — Deploy Your App to Vercel](#lab-22--deploy-your-app-to-vercel)
  - [Lab 2.3 — Deploy to GitHub Pages with GitHub Actions](#lab-23--deploy-to-github-pages-with-github-actions)
- [Topic 03 — Improving Your App by Learning Core React Concepts](#topic-03--improving-your-app-by-learning-core-react-concepts)
  - [Key Concepts — Topic 03](#key-concepts--topic-03)
  - [Concepts Explained — Topic 03](#concepts-explained--topic-03)
  - [Deep Dive — The Virtual DOM and declarative UI](#deep-dive--the-virtual-dom-and-declarative-ui)
  - [Deep Dive — Keys are identity, and why key={index} bites](#deep-dive--keys-are-identity-and-why-keyindex-bites)
  - [Deep Dive — Composition, events and controlled inputs](#deep-dive--composition-events-and-controlled-inputs)
  - [Deep Dive — State: a component's memory](#deep-dive--state-a-components-memory)
  - [Lab 3.1 — JSX and the Virtual DOM](#lab-31--jsx-and-the-virtual-dom)
  - [Lab 3.2 — Components and Props](#lab-32--components-and-props)
  - [Lab 3.3 — Lists, Keys and Conditional Rendering](#lab-33--lists-keys-and-conditional-rendering)
  - [Lab 3.4 — Handling Events and Controlled Forms](#lab-34--handling-events-and-controlled-forms)
- [Topic 04 — React Hooks (The Vibe Way)](#topic-04--react-hooks-the-vibe-way)
  - [Key Concepts — Topic 04](#key-concepts--topic-04)
  - [Concepts Explained — Topic 04](#concepts-explained--topic-04)
  - [Deep Dive — State is a snapshot, and updates are immutable](#deep-dive--state-is-a-snapshot-and-updates-are-immutable)
  - [Deep Dive — useEffect: dependencies, cleanup and StrictMode](#deep-dive--useeffect-dependencies-cleanup-and-strictmode)
  - [Deep Dive — useRef, Context and the shape of shared logic](#deep-dive--useref-context-and-the-shape-of-shared-logic)
  - [Deep Dive — What a hook is, and why the rules exist](#deep-dive--what-a-hook-is-and-why-the-rules-exist)
  - [Deep Dive — useRef: two jobs and the escape hatch to the DOM](#deep-dive--useref-two-jobs-and-the-escape-hatch-to-the-dom)
  - [Lab 4.1 — useState — State, Snapshots and Immutability](#lab-41--usestate--state-snapshots-and-immutability)
  - [Lab 4.2 — useEffect — Side Effects and Cleanup](#lab-42--useeffect--side-effects-and-cleanup)
  - [Lab 4.3 — useRef — DOM Access and Values That Don't Re-render](#lab-43--useref--dom-access-and-values-that-dont-re-render)
  - [Lab 4.4 — useContext and useReducer — State Without Prop Drilling](#lab-44--usecontext-and-usereducer--state-without-prop-drilling)
  - [Lab 4.5 — Custom Hooks — Sharing Logic, Not State](#lab-45--custom-hooks--sharing-logic-not-state)
- [Topic 05 — Integrating APIs and Data into Your React App](#topic-05--integrating-apis-and-data-into-your-react-app)
  - [Key Concepts — Topic 05](#key-concepts--topic-05)
  - [Concepts Explained — Topic 05](#concepts-explained--topic-05)
  - [Deep Dive — The three states of a fetch, and response.ok](#deep-dive--the-three-states-of-a-fetch-and-responseok)
  - [Deep Dive — Fetching inside effects without leaks](#deep-dive--fetching-inside-effects-without-leaks)
  - [Deep Dive — Neon: the Data API, GRANTs, RLS and the JWT](#deep-dive--neon-the-data-api-grants-rls-and-the-jwt)
  - [Lab 5.1 — Fetching Data from a Public REST API](#lab-51--fetching-data-from-a-public-rest-api)
  - [Lab 5.2 — Reading from a Neon Postgres Database](#lab-52--reading-from-a-neon-postgres-database)
  - [Lab 5.3 — Full CRUD Against Neon](#lab-53--full-crud-against-neon)
  - [Lab 5.4 — Authentication and Row Level Security with Neon Auth](#lab-54--authentication-and-row-level-security-with-neon-auth)
- [Topic 06 — React Router for Real App Navigation](#topic-06--react-router-for-real-app-navigation)
  - [Key Concepts — Topic 06](#key-concepts--topic-06)
  - [Concepts Explained — Topic 06](#concepts-explained--topic-06)
  - [Deep Dive — Single-page apps and client-side routing](#deep-dive--single-page-apps-and-client-side-routing)
  - [Deep Dive — Layouts, dynamic params and URL state](#deep-dive--layouts-dynamic-params-and-url-state)
  - [Deep Dive — Protected routes, and why a client guard is not security](#deep-dive--protected-routes-and-why-a-client-guard-is-not-security)
  - [Lab 6.1 — Routes, Links and Layout Routes](#lab-61--routes-links-and-layout-routes)
  - [Lab 6.2 — Dynamic Routes, URL State and 404s](#lab-62--dynamic-routes-url-state-and-404s)
  - [Lab 6.3 — Protected Routes and Nested Dashboards](#lab-63--protected-routes-and-nested-dashboards)
  - [Lab 6.4 — Capstone — Assemble the Full-Stack App](#lab-64--capstone--assemble-the-full-stack-app)
  - [Lab 6.5 — Deploy the Full-Stack App to Vercel and Neon](#lab-65--deploy-the-full-stack-app-to-vercel-and-neon)
  - [Lab 6.6 — Mini-Capstone — Add Course Reviews, On Your Own](#lab-66--mini-capstone--add-course-reviews-on-your-own)
- [Appendix A — The AI React Bug Checklist](#appendix-a--the-ai-react-bug-checklist)
- [Appendix B — Troubleshooting](#appendix-b--troubleshooting)
- [Appendix C — Glossary](#appendix-c--glossary)


## Introduction

This Learner Guide accompanies the WSQ course Build Full Stack React Web App with Vibe Coding (TGS-2020505042), conducted by Tertiary Infotech Academy Pte Ltd. It provides step-by-step instructions for all 25 hands-on labs, organised by the six course topics, together with an explanation of the key concept behind every lab.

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


## The JavaScript You Need for React

Most of what feels confusing about React on day one is not React at all — it is modern JavaScript. Six pieces of the language account for almost every line of React you will read this week. Learn them once and React stops looking like magic.


### Arrow functions

Think of it like… An arrow function is the same recipe written in shorthand — fewer words, the identical dish.

- An arrow function is a shorter way to write a function, and it is the form React code uses everywhere.
- With one expression and no braces, the value is returned automatically — no return keyword needed.
- Every component you write in this course is an arrow (or plain) function that returns JSX.
- You will pass tiny arrows as event handlers and to map(), so read them fluently before Topic 3.
- Wrap the body in braces when you need more than one line, and then you must write return yourself.

```bash

const add = (a, b) => a + b

const double = (n) => n * 2
const nums = [1, 2, 3].map(double)

const CourseCard = ({ title }) => <h3>{title}</h3>

```

> **Note:** Arrow functions are React's default shape: (args) => result.


### Template literals, ?. and ??

Think of it like… A template literal is a fill-in-the-blanks form: fixed text printed once, values dropped into the gaps.

- A template literal uses backticks and ${} to build a string from text plus live values.
- Optional chaining (?.) returns undefined instead of crashing when a property in the chain is missing.
- Nullish coalescing (??) supplies a fallback only for null or undefined, not for 0 or an empty string.
- Prefer ?? over || for defaults, because || also replaces a valid 0 or empty string you meant to keep.
- Together these three let you format and read API data safely, even when a field is absent.

```bash

const name = 'React'
const label = `Course: ${name} ($${480})`

const city = user?.address?.city ?? 'Unknown'
const seats = course?.seats ?? 0

```

> **Note:** ?. avoids crashes on missing data; ?? fills only null/undefined.


### Destructuring, rest and spread

Think of it like… Destructuring is unpacking a grocery bag onto the counter, naming each item as it comes out.

- Destructuring pulls named values straight out of an object or array into their own variables.
- This is exactly how a component reads its props: function Card({ title, price }).
- The rest operator (...rest) gathers the leftover items into a single new array or object.
- The spread operator (...) copies an array or object into a new one — the basis of immutable updates.
- You will see { ...course, price: 520 } constantly: 'a fresh copy of course, but with a new price'.

```bash

const { title, price } = course
const [first, ...rest] = [1, 2, 3, 4]

const updated = { ...course, price: 520 }
const merged = [...cartA, ...cartB]

```

> **Note:** { } and [ ] unpack values; ... copies them into something new.


### Array methods: map and filter

Think of it like… map and filter are an assembly line: the original parts roll past untouched while a brand-new set comes off the end.

- map() transforms every item in an array and returns a new array of the same length.
- React renders lists by calling map() to turn data into an array of JSX elements.
- filter() returns a new array containing only the items that pass a test — perfect for search boxes.
- Both leave the original array untouched, which is exactly the immutability React depends on.
- Chain them: filter first to narrow the list, then map to render what remains.

```bash

const titles = courses.map((c) => c.title)

const cheap = courses
  .filter((c) => c.price < 500)
  .map((c) => c.title)

```

> **Note:** map to transform, filter to select — both return a fresh array.


### Ternary and && rendering

Think of it like… Short-circuit rendering is a bouncer: && only lets the element through once the condition at the door checks out.

- A ternary (cond ? a : b) is an expression, so it can sit inside JSX where an if statement cannot.
- Use a ternary to choose between two things to render: {isFull ? <Full/> : <Open/>}.
- Use && to render something or nothing: {isMember && <Welcome/>} shows the element only when true.
- Beware the 0 && trap: 0 is falsy but still rendered, so {seats && ...} prints a literal 0.
- Guard with a real boolean instead — {seats > 0 && ...} — so a zero never leaks onto the screen.

```bash

const badge = seats > 0 ? 'Open' : 'Full'

{isMember && <span>Welcome back</span>}
{seats > 0 && <Badge count={seats} />}

```

> **Note:** ternary picks one of two; && shows one or nothing — gate on > 0.


### Promises and async / await

Think of it like… await is a waiter taking your order and returning later — your table (the rest of the app) is not frozen while the kitchen cooks.

- A Promise represents a value that is not ready yet, such as a response from a server.
- await pauses inside an async function until the Promise settles, then hands you the result.
- This makes asynchronous code read top-to-bottom like ordinary steps instead of nested callbacks.
- fetch returns a Promise, and reading its body with .json() returns another — so you await twice.
- Wrap awaits in try/catch to handle failure, and you will structure every data fetch this way in Topic 5.

```bash

async function loadCourses() {
  const res = await fetch('/api/courses')
  const data = await res.json()
  return data
}

```

> **Note:** await unwraps a Promise so async data reads like normal steps.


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


### Concepts Explained — Topic 01

**Vibe coding is a loop, not magic**

Think of it like… Vibe coding is flying with autopilot on — you still watch the instruments and take the controls the moment something drifts.

- The loop is Prompt, Generate, Read, Understand, Correct — the agent writes, you supply the judgement.
- An AI agent produces working React in seconds, but 'working' and 'correct' are not the same thing.
- The value you add is reading the output against a checklist and knowing the concept underneath it.
- Every lab in this course repeats the same five steps so the habit becomes automatic.
- By the end you should build fast and be able to say exactly why every line is there.

```bash

// The five-step loop, every lab:
//   1 Prompt   2 Generate   3 Read
//   4 Understand            5 Correct
//
// The agent writes. You supply the judgement.

```

> **Note:** Speed comes from the agent; correctness comes from you reading it.

**A component is just a function**

Think of it like… A component is a cookie cutter: define the shape once, stamp out as many identical cookies as you like.

- A React component is a JavaScript function that returns JSX describing a piece of the UI.
- Its name must start with a capital letter, or React treats it as a plain HTML tag.
- You use a component by writing it like a tag: <CourseCard /> calls the function and renders its output.
- Because it is a function, you reuse it by calling it many times, each with different props.
- This course uses function components and hooks only — never class components.

```bash

function CourseCard() {
  return <h3>React Fundamentals</h3>
}

<CourseCard />

```

> **Note:** Capitalised function in, JSX out — that is the whole idea.

**What a component really is**

Think of it like… A component is a vending machine: press the same buttons (props) and the same snack (UI) always drops out.

- A component is a plain function: it takes props in and returns one JSX tree describing the UI.
- Its name must be capitalised, or React reads <thing/> as a literal HTML tag, not your function.
- It must return a single root — one tree — because a JavaScript function returns exactly one value.
- A component should be pure: given the same props, it must always return the same output.
- Purity means no surprises in render — no fetching, timers or mutation; those belong in effects.

```bash

function CourseCard({ title }) {
  return <h3>{title}</h3>   // one tree, no side effects
}

// same title in -> same markup out, every time

```

> **Note:** Same props in, same tree out — a capitalised, pure function.

**JSX is a blueprint, not HTML**

Think of it like… JSX is a blueprint, not the building — React reads it and constructs the real DOM from the instructions.

- JSX looks like HTML but is not — a build tool compiles it to jsx() function calls that return objects.
- Those objects describe what the UI should look like; React turns them into real DOM nodes for you.
- Because it is really JavaScript, HTML's class becomes className and attributes become camelCase.
- Understanding that JSX is code, not markup, explains every rule that follows in this topic.
- You never call jsx() by hand — Vite compiles it — but knowing it is there demystifies the syntax.

```bash

const el = <h1 className='title'>Hi</h1>

// compiles to roughly:
jsx('h1', { className: 'title', children: 'Hi' })

```

> **Note:** JSX compiles to jsx() calls returning plain JS objects, not HTML.

**One root element and Fragments**

Think of it like… One root is a single moving box React hands back — not an armful of loose items; a Fragment is a box with no cardboard.

- A component must return a single root element, because a function returns exactly one value.
- Wrapping siblings in an extra <div> works but litters the page with meaningless containers.
- A Fragment (<>...</>) groups siblings under one root while adding no node to the real DOM.
- Reach for a Fragment whenever a wrapper div would only exist to satisfy this one-root rule.
- Returning two adjacent tags with no wrapper is a syntax error the agent will sometimes produce.

```bash

return (
  <>
    <Header />
    <Catalog />
  </>
)   // one root; <> adds no extra div

```

> **Note:** Return one root; use a Fragment to group without an extra div.

**Curly braces embed expressions**

Think of it like… Curly braces are a window cut into your markup — JavaScript shows through, but only values, never statements.

- Inside JSX, {} drops the result of a JavaScript expression into the output.
- An expression produces a value: a variable, a call, a ternary, a template literal all qualify.
- A statement such as if, for or a variable declaration does not — it produces no value and errors.
- This is why you use a ternary or && inside JSX rather than an if statement.
- The braces run the code every render, so what you see always reflects the current data.

```bash

const name = 'SkillForge'

<h1>Welcome to {name}</h1>      // expression: ok
<h1>{price > 0 ? 'Paid' : 'Free'}</h1>   // ok
<h1>{if (x) {}}</h1>            // statement: error

```

> **Note:** {} takes expressions (values), never statements like if or for.

**Props are a component's arguments**

Think of it like… Props are a recipe card handed to a component: it reads the ingredients and cooks, but never edits the card.

- A prop is a value passed into a component, exactly as you pass an argument to a function.
- You read props by destructuring them in the parameter list: function Card({ title, price }).
- Give a default with = so a missing prop has a sensible value: ({ price = 0 }).
- Props flow one way, parent to child, and they are read-only — a child must never reassign a prop.
- String props use quotes; any other type uses braces: title='React' price={480}.

```bash

function CourseCard({ title, price = 0 }) {
  return <h3>{title} — ${price}</h3>
}

<CourseCard title='React' price={480} />

```

> **Note:** Props are read-only arguments that flow down from parent to child.

**Destructuring and default props**

Think of it like… Destructuring props is unpacking a labelled parcel at the door — you name each item as you lift it out.

- Destructure props in the parameter list so each value has a clear name: function Card({ title, price }).
- Set a default with = so a missing prop falls back instead of rendering undefined: ({ count = 0 }).
- A default applies only when the prop is undefined — passing 0 or an empty string keeps your value.
- Destructuring documents a component's inputs at a glance: its parameter list is its whole contract.
- Collect leftover props with ...rest, then spread them onward: <button {...rest} /> forwards them.

```bash

function CourseCard({ title, price = 0, ...rest }) {
  return <article {...rest}>{title} — ${price}</article>
}

<CourseCard title='React' price={480} id='c1' />

```

> **Note:** Destructure props for names; = gives defaults; ...rest forwards the rest.

**The entry point: #root and main**

Think of it like… index.html is an empty stage with one marked spot; main.jsx is the stagehand who mounts the whole React play onto it.

- index.html is almost empty — its job is to provide one <div id='root'></div>.
- main.jsx is the entry file: it imports App and mounts it into that root div.
- createRoot(...).render(<App />) is the single call that hands the whole app over to React.
- From there React owns everything inside #root and updates it as your state changes.
- Knowing this chain explains where the app 'starts' when you read AI-scaffolded code.

```bash

// index.html
<div id='root'></div>

// main.jsx
createRoot(document.getElementById('root'))
  .render(<App />)

```

> **Note:** main.jsx mounts <App/> into the single #root div in index.html.

**Never ship code you cannot read**

Think of it like… AI code that runs is a contract you have not read — it may work today and cost you everything on the clause you skipped.

- Code that compiles and renders can still hide bugs the agent has no way to notice.
- Run every generated file past a short checklist before you trust it in your project.
- Common landmines: key={index}, a useEffect with no cleanup, a fetch with no error branch.
- Also check that no secret has been placed in a VITE_ variable, where it becomes public.
- If you cannot explain why a line is there, you are not ready to ship it — that is the whole skill.

```bash

// Audit checklist before you run AI code:
//   - key={index} on a list?
//   - useEffect missing a cleanup return?
//   - fetch with no error state?
//   - a secret sitting in a VITE_ variable?

```

> **Note:** Audit generated code against a checklist before you trust it.


### Deep Dive — What vibe coding actually is

Vibe coding is a way of building software where you describe what you want in plain language and an AI coding agent writes the code. It is genuinely fast, and it is genuinely the direction the industry is moving. But the word 'vibe' hides a trap: it makes the process sound like you can switch your brain off and let the machine drive. You cannot. The right mental model is an aircraft on autopilot. The autopilot flies the plane and does the tedious work, but the pilot never stops watching the instruments, and the instant the aircraft drifts, the pilot takes the controls. In vibe coding you are the pilot, and the code is the aircraft.

That is why this course frames every task as a five-step loop: Prompt, Generate, Read, Understand, Correct. You write a clear prompt. The agent generates code. Then comes the half the course actually teaches: you read the output line by line, you understand the React concept underneath each line, and you correct whatever is wrong before it ever runs in your project. The agent supplies speed; you supply judgement. Remove your judgement from the loop and you are not a fast developer, you are a fast producer of bugs you cannot explain.

This matters because an AI agent will hand you code that runs but is subtly wrong far more often than code that obviously breaks. It will give you a list keyed by array index that corrupts on delete, an effect with no cleanup that leaks a timer, a fetch with no error branch that spins forever on a typo. None of these throw an error at you. Every one of them is a bug you can only catch by reading. The goal of Topic 1 is to make you someone who can build a React app in minutes and say exactly why every single line of it is there.

- Prompt: describe the outcome you want, with enough context to be unambiguous.
- Generate: let the agent produce the code.
- Read: go through it line by line, not just glance at the result in the browser.
- Understand: name the React concept behind each part.
- Correct: fix the subtle bugs before the code enters your project.


### Deep Dive — Why JSX is not HTML

The single most useful thing you can internalise in Topic 1 is that JSX is not HTML — it is JavaScript wearing an HTML-shaped costume. When you write <h1 className='title'>Hi</h1>, a build tool (Vite, using Babel under the hood) compiles that into a plain JavaScript function call, roughly jsx('h1', { className: 'title', children: 'Hi' }). That call returns an ordinary JavaScript object describing what you want on screen. React reads a tree of those objects and builds the real DOM from it. You are not writing markup that the browser parses; you are writing a blueprint that React reads and constructs the building from.

Once you see JSX as code, every rule that trips people up stops being arbitrary. You write className instead of class because class is a reserved word in JavaScript. Attributes are camelCase (onClick, htmlFor) because they are really object keys. You wrap expressions in curly braces because {} is the window through which live JavaScript values flow into the output — and only expressions, things that produce a value, fit through that window; an if statement or a for loop produces no value and so is a syntax error inside JSX. And a component must return a single root element because a function returns exactly one thing; when you do not want an extra wrapper div, a Fragment (<>...</>) groups the siblings under one root while adding nothing to the real DOM.

This is also why component names must be capitalised. When React sees <courseCard /> it assumes a built-in HTML tag called courseCard; when it sees <CourseCard /> it knows to call your function. The capital letter is how the compiler tells your components apart from the browser's own elements. None of this is memorisation for its own sake — every rule falls straight out of the fact that JSX compiles to jsx() calls.

- class becomes className because class is a reserved word in JavaScript.
- {} embeds expressions (values) only — never statements like if or for.
- One root element per return, because a function returns one value; use a Fragment to avoid an extra div.
- Capitalised names distinguish your components from built-in HTML tags.

```bash
const el = <h1 className='title'>Hi</h1>

// compiles to roughly:
jsx('h1', { className: 'title', children: 'Hi' })
```


### Deep Dive — Components and props: functions and their arguments

A React component is nothing more exotic than a JavaScript function that returns JSX. That is the entire definition. If you can write a function, you can write a component. The power comes from the fact that, like any function, a component can take inputs — and in React those inputs are called props. Think of a component as a cookie cutter: you define the shape once, then stamp out as many cookies as you like, and props are what let each cookie come out different. One <CourseCard /> definition renders a hundred different course cards, each fed different props.

Props are best understood as a recipe card handed to a chef. The chef reads the card, cooks exactly what it says, and hands back the dish — but the chef never scribbles on the card. That is the one rule that matters most: props flow one way, from parent down to child, and they are read-only. A child component must never reassign a prop it was given. Data flows down. If a child needs to change something, the parent passes down a function for the child to call, but the value itself stays owned by whoever passed it. This one-way flow is what makes a React app predictable: you can always trace where a value came from by walking up the tree.

In practice you read props by destructuring them straight out of the parameter list — function CourseCard({ title, price }) — which is exactly the array-and-object destructuring from the JavaScript refresher, now doing real work. You give a prop a default with an equals sign, ({ price = 0 }), so a missing prop degrades gracefully instead of rendering undefined. And you pass props at the call site like attributes: strings in quotes, everything else in braces, so title='React' price={480}. When you read AI-generated components, the first thing to check is that the props flowing in match the props being read out.

- A component is a capitalised function that returns JSX.
- Props are its arguments, read by destructuring: function Card({ title }).
- Props are read-only and flow one way, parent to child.
- Give defaults with =, and pass non-string props in braces: price={480}.

```bash
function CourseCard({ title, price = 0 }) {
  return <h3>{title} — ${price}</h3>
}

<CourseCard title='React' price={480} />
```


### Deep Dive — A component is a pure function

You already know a component is a JavaScript function that returns JSX, but there is a deeper property that makes React work at all, and it is worth stating plainly: a component should be a pure function of its props. Purity has a precise meaning here. Given the same props, a component must always return the same tree, and while it renders it must not change anything outside itself — no writing to variables declared elsewhere, no fetching, no timers, no direct DOM edits. It simply takes props in and returns a description of UI out, like a vending machine that drops the same snack every time the same button is pressed. The name is capitalised so React can tell your component apart from a built-in HTML tag, and it returns a single root element because a function returns exactly one value.

Why does React demand this? Because purity is what lets React call your component whenever it likes, as often as it likes, and trust the result. React may render a component to build the Virtual DOM and then throw that render away; it may re-render it many times as state changes; in development StrictMode deliberately renders it twice to flush out impurity. If rendering had side effects — incrementing a counter, firing off a request — those would happen unpredictably and multiply. So React draws a hard line: rendering is for computing UI, and everything else, the side effects, happens elsewhere. Work triggered by the user goes in event handlers; work that must synchronise with an external system goes in useEffect (Topic 4). Keep render pure and your component becomes something React — and you — can reason about; break purity and you get the class of bugs that appear only sometimes, which are the hardest of all to find.

Purity is also what makes composition safe. React builds complex interfaces by nesting small, pure components, and the mechanism that keeps this flexible is the children prop: whatever JSX you place between a component's opening and closing tags arrives inside it as props.children. A Card, a Modal or a Layout can then act as a picture frame that wraps any content without knowing what that content is. The design rule that follows is to favour composition over configuration — rather than piling boolean props onto one component to cover every possible variation, let it accept children and stay generic. A handful of small pure components you can slot together will take you much further than one enormous component with thirty configuration props.

- A component should be pure: same props in, same tree out, with no side effects during render.
- Purity lets React render freely — repeatedly, speculatively, twice in StrictMode — and trust the output.
- Side effects belong in event handlers and useEffect, never in the body of a render.
- Compose small pure components; the children prop lets a wrapper hold any content.

```bash
function Card({ title, children }) {
  return (
    <section className='card'>
      <h3>{title}</h3>
      {children}
    </section>
  )
}

<Card title='React'><p>$480</p></Card>
```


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


### Concepts Explained — Topic 02

**Git is the vibe coder's safety net**

Think of it like… Git is a video-game save point: commit before you prompt, and any bad edit is one 'load' away from undone.

- Commit before you ask the agent to change anything, so you always have a clean point to return to.
- git diff shows exactly which lines the agent touched, line by line, before you accept them.
- git restore . throws away the working changes and puts you back at your last commit.
- Small, frequent commits make it obvious which prompt introduced which change.
- Without this habit, one confident-but-wrong AI edit can quietly break code you cannot recover.

```bash

git add -A && git commit -m 'before AI edit'

# prompt the agent, then review:
git diff              # what did it change?
git restore .         # undo if it went wrong

```

> **Note:** Commit before you prompt; diff to review; restore to undo.

**React compiles to static files**

Think of it like… npm run build is packing for a trip — your sprawling workshop becomes one sealed suitcase of plain files any host can carry.

- npm run build bundles your source into a dist/ folder of plain HTML, CSS and JavaScript.
- Those files are static: no Node server runs them, so any file host on earth can serve them.
- The browser downloads that bundle once, then React runs entirely on the user's machine.
- npm run preview serves the built dist/ locally so you can test the real production output.
- This is why deploying a React app is just uploading a folder of files, not running a backend.

```bash

npm run build     # -> dist/ (html, css, js)
npm run preview   # serve dist/ locally to test

```

> **Note:** A React build is a folder of static files any host can serve.

**Never commit secrets**

Think of it like… A secret in Git history is a postcard, not a letter — once written on the back, everyone down the line can read it forever.

- A .gitignore lists paths Git must never track, keeping junk and secrets out of your history.
- Always ignore node_modules (huge, reinstallable), dist (rebuildable), and .env.local (secret).
- A credential committed even once lives in the history forever, even after you delete the line.
- If a secret is ever pushed, treat it as leaked: rotate it immediately, do not just remove it.
- The agent will sometimes hard-code a key into a file — catch it in git diff before you commit.

```bash

# .gitignore
node_modules
dist
.env.local

```

> **Note:** node_modules, dist and .env.local never belong in Git history.

**VITE_ variables are public**

Think of it like… A VITE_ variable is printed on the flyer, not whispered — baked into the bundle for anyone to read.

- Vite exposes only variables prefixed VITE_ to your browser code, via import.meta.env.
- That value is baked into the bundle at build time, so it is fully visible to anyone who looks.
- Therefore a VITE_ variable may hold a public URL or key, but never a password or secret.
- Change a VITE_ value and you must rebuild and redeploy — the old value is frozen in the last bundle.
- Variables without the prefix stay server-side and are never shipped to the browser.

```bash

# .env.local
VITE_API_URL=https://api.example.com

// in code:
const url = import.meta.env.VITE_API_URL

```

> **Note:** VITE_ vars are public and baked in at build time — no secrets.

**Deploy on every push**

Think of it like… Connecting Vercel to GitHub is a standing order to a baker — every push, a fresh loaf is baked and set out, no phone call needed.

- Connect your GitHub repo to Vercel once, and every push to main triggers a fresh build and deploy.
- This is continuous deployment: your live site always reflects the latest committed code.
- Every branch and pull request gets its own preview URL, so you can test before merging.
- You set VITE_ variables in the Vercel dashboard, not in the committed .env.local.
- GitHub Pages via a GitHub Actions workflow is the free alternative shown as a backup.

```bash

git push origin main
# Vercel rebuilds automatically and deploys.
# Every branch gets its own preview URL.

```

> **Note:** Push to GitHub and Vercel rebuilds and deploys automatically.

**SPA deep links need a rewrite**

Think of it like… A static host is a receptionist with a filing cabinet — ask for /courses, find no such file, and you must be told to always hand back index.html.

- A single-page app has only one real file, index.html; the router fakes the other paths in the browser.
- Type /courses directly or refresh, and the static host looks for that file on disk and 404s.
- The fix is a rewrite rule: send every path to /index.html and let React Router match it.
- On Vercel this is a vercel.json rewrite; other hosts have an equivalent single-line setting.
- Forget this and the app works when clicking links but breaks the instant a user refreshes a route.

```bash

// vercel.json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}

```

> **Note:** Rewrite every path to /index.html or refreshing a route 404s.


### Deep Dive — Git is the vibe coder's safety net

Version control matters for every developer, but for a vibe coder it is not optional — it is the safety net without which the whole approach is reckless. When you let an AI agent edit your code, you are handing the keys to something confident, fast, and occasionally very wrong. Git is the save point that lets you undo any move it makes. The discipline is simple: commit your working code before you prompt the agent to change anything. That commit is a clean state you can always return to, no matter how tangled the next few minutes get.

After the agent has worked, git diff is your review tool. It shows you, line by line, exactly what changed — which is precisely the 'Read' step of the loop made concrete. You are not trusting the agent's summary of what it did; you are looking at the actual edits. If you like them, you commit. If the agent has gone off the rails, git restore . throws the changes away and drops you back at your last commit as if the detour never happened. Small, frequent commits make this even more powerful, because each one isolates the effect of a single prompt, so when something breaks you know exactly which instruction caused it.

- Commit before every prompt so you always have a clean point to return to.
- git diff is the 'Read' step made concrete — the actual line-by-line changes.
- git restore . discards the working changes and returns you to the last commit.
- Small, frequent commits isolate which prompt caused which change.

```bash
git add -A && git commit -m 'before AI edit'

# prompt the agent, then review:
git diff              # what changed?
git restore .         # undo if wrong
```


### Deep Dive — From build to deployment, and the secrets rule

A React app in development runs through Vite's dev server, but that is not what you ship. When you run npm run build, Vite bundles and minifies everything into a dist/ folder containing nothing but plain HTML, CSS and JavaScript. Those files are static — no Node process runs them — which is why deploying a React app is really just uploading a folder of files that any host on earth can serve. The browser downloads that bundle once and then React runs entirely on the user's machine. Connect your GitHub repository to Vercel and this becomes automatic: every push to your main branch triggers a fresh build and deploy, and every branch gets its own preview URL so you can test a change before it goes live. This is continuous deployment, and it means your live site always reflects your latest committed code.

Two rules keep this safe, and both are about secrets. First, some things must never enter Git at all: node_modules (enormous and reinstallable), dist (rebuildable), and above all .env.local (your secrets). A .gitignore file lists these so Git never tracks them. A credential committed even once lives in the history permanently, so a leak means rotating the key, not just deleting the line. Second, understand what 'public' means for environment variables. Vite only exposes variables prefixed VITE_ to your browser code, and it bakes their values straight into the bundle at build time. That means a VITE_ variable is completely visible to anyone who opens dev tools — it is printed on the flyer, not whispered. So a VITE_ variable may hold a public URL, but never a password. Change one and you must rebuild, because the old value is frozen in the last bundle. This exact distinction returns with force in Topic 5, where the Neon Data API URLs are safe to ship but DATABASE_URL must never be.

- npm run build produces a static dist/ folder any host can serve.
- Vercel rebuilds and redeploys on every push; each branch gets a preview URL.
- Never commit node_modules, dist or .env.local — a leaked secret is permanent.
- VITE_ variables are baked into the browser bundle, so they must never hold secrets.

```bash
# .gitignore
node_modules
dist
.env.local

# .env.local
VITE_API_URL=https://api.example.com   # public
```


### Deep Dive — Why refreshing a route can 404

This is the single most common deployment surprise, and it catches almost everyone once. Your single-page app has exactly one real HTML file: index.html. When a user clicks a <Link> to /courses, no new file is fetched — React Router simply swaps the view in the browser and rewrites the URL. It all works beautifully. Then the user bookmarks /courses, or just presses refresh, and the app 404s. Why? Because a refresh asks the server directly for /courses, and a static host is a receptionist with a filing cabinet: it looks for a file literally named courses, finds nothing, and returns 'not found'.

The fix is a rewrite rule that tells the host to hand back /index.html for every path it does not recognise as a real file. Once index.html loads, React Router reads the URL and renders the right component, exactly as if you had navigated there in-app. On Vercel this is a couple of lines in vercel.json; other static hosts have an equivalent single setting. The tell-tale symptom is an app that works perfectly while you click around but breaks the instant anyone refreshes on a route other than the home page — so test a refresh on a deep link before you call a deployment done.

- An SPA has one real file; the router fakes the other paths in the browser.
- A refresh asks the server for the real path, which does not exist on disk.
- Rewrite every unmatched path to /index.html so React Router can take over.
- Always test a refresh on a deep link before declaring a deploy finished.

```bash
// vercel.json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```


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


### Concepts Explained — Topic 03

**The Virtual DOM and reconciliation**

Think of it like… The Virtual DOM is an architect's blueprint — React compares the new drawing to the old before knocking down a single real wall.

- The real DOM is slow to change, so React keeps a lightweight JavaScript copy called the Virtual DOM.
- On each render React builds a new virtual tree describing what the UI should be for the current state.
- Reconciliation is the diff: React compares the new tree to the previous one to find what changed.
- It then patches only those differences into the real DOM, leaving everything else untouched.
- You never touch the DOM by hand — you change state, and React works out the minimal update.

```bash

// You describe the UI for this state:
<p>Cart: {items.length} items</p>

// React diffs new tree vs old and patches
// only the number that actually changed.

```

> **Note:** React diffs a virtual tree and patches only what changed.

**Declarative beats imperative**

Think of it like… Declarative code is ordering a dish, not reciting the recipe — you state the result you want and let React cook.

- Imperative code lists the steps: find the element, set its text, toggle a class, and so on.
- Declarative code describes the end result for the current state and lets React reach it.
- In React you never write 'update this node' — you write what the UI is, as a function of state.
- This means the UI can never drift out of sync with your data the way manual DOM edits do.
- Change the state, and the correct UI follows automatically; that is React's core promise.

```bash

// Imperative (vanilla): you do each step
el.textContent = count

// Declarative (React): you state the result
<span>{count}</span>

```

> **Note:** Describe the UI for the current state; React figures out the how.

**State vs props**

Think of it like… Props are the mail a component receives; state is the note it keeps on its own desk — one comes from outside, one it writes itself.

- Props are passed in from the parent and are read-only — the component cannot change them.
- State is owned by the component itself and can change over time in response to events.
- Changing state triggers a re-render; receiving new props from a parent also triggers a re-render.
- Ask 'does this component own this value, or is it given?' to decide between state and props.
- A common pattern: a parent holds state and passes it down to children as props.

```bash

function Badge({ label }) {        // label: a prop
  const [hover, setHover] = useState(false) // state
  return <span>{label}</span>
}

```

> **Note:** Props come from outside and are read-only; state is owned and mutable.

**State: a component's memory**

Think of it like… State is a component's memory — a notepad it keeps between renders, not scratch paper binned each time.

- State is data a component owns and remembers across renders, unlike a local variable reset every render.
- A plain let is recomputed and lost each render, so changing it can never update what is on screen.
- useState gives a remembered value plus a setter: const [count, setCount] = useState(0).
- Calling the setter does two things: it stores the new value and schedules a re-render to show it.
- That re-render is the point — the UI redraws from the new state, so screen and data stay in step.

```bash

let n = 0        // reset every render — useless
n = n + 1        // nothing on screen changes

const [n, setN] = useState(0)
setN(n + 1)      // stored, and schedules a re-render

```

> **Note:** State is remembered data; its setter stores the value and re-renders.

**Composition and the children prop**

Think of it like… The children prop is a picture frame — it does not care what photo you slide in, it just wraps whatever you hand it.

- Composition means building complex UI by nesting simple components inside one another.
- The special children prop holds whatever JSX you place between a component's opening and closing tags.
- This lets a Card, Modal or Layout wrap arbitrary content without knowing what it is.
- Favour composition over piling endless configuration props onto one component.
- It keeps components generic and reusable — the wrapper handles chrome, the content stays flexible.

```bash

function Card({ children }) {
  return <div className='card'>{children}</div>
}

<Card><h3>React</h3><p>$480</p></Card>

```

> **Note:** children lets a component wrap any content instead of endless props.

**Rendering lists with map()**

Think of it like… map is a name-tag printer: feed it a list of students and it hands back one printed tag per person, in order.

- You render a list by calling map() to turn an array of data into an array of JSX elements.
- React accepts an array of elements directly inside JSX and renders them in order.
- Keep the mapping function small — usually one component per item, fed by props.
- Because map() returns a new array, your source data is never mutated in the process.
- Every element in the returned list needs a key, which the next slide explains.

```bash

{courses.map((c) => (
  <CourseCard
    key={c.id}
    title={c.title}
    price={c.price}
  />
))}

```

> **Note:** map() turns a data array into an array of elements React renders.

**key is identity, not decoration**

Think of it like… A key is a student's name tag, not their seat number — reshuffle the room and React still knows exactly who is who.

- A key is a stable id React uses to track which item is which across renders.
- It lets React move, keep or remove the right rows instead of rebuilding the whole list.
- Use a stable id from your data (c.id), never the array index, as the key.
- key={index} looks fine until you reorder, insert or delete — then state attaches to the wrong row.
- This is one of the single most common bugs in AI-generated list code, so always check it.

```bash

{items.map((it) => (
  <li key={it.id}>{it.name}</li>   // stable id
))}

// key={index} corrupts state on reorder/delete

```

> **Note:** Key each row by a stable id; key={index} corrupts state on change.

**Conditional rendering and 0 &&**

Think of it like… 0 && is a trapdoor — zero is falsy but not nothing, so React renders a bare 0 unless you gate on seats > 0.

- Use a ternary in JSX to choose between two elements based on a condition.
- Use && to render an element only when a condition is true, and nothing otherwise.
- The footgun: {seats && <Badge/>} renders a literal 0 on screen when seats is 0, because 0 is falsy.
- Fix it by making the left side a real boolean: {seats > 0 && <Badge/>}.
- This is subtle and the agent produces it often, so scan every && for a number on its left.

```bash

{seats === 0
  ? <Badge>Full</Badge>
  : <Badge>Open</Badge>}

{seats > 0 && <span>{seats} left</span>}
// {seats && ...} prints a literal 0 when 0

```

> **Note:** Gate && on a real boolean (seats > 0), never a bare number.

**Synthetic events**

Think of it like… A synthetic event is a universal remote — React wraps every browser's quirks in one consistent set of buttons.

- You attach handlers with camelCase props like onClick and onChange, passing a function.
- Pass the function, do not call it: onClick={handleClick}, not onClick={handleClick()}.
- React hands your handler a synthetic event, a cross-browser wrapper over the native event.
- Read the input's current value from e.target.value inside the handler.
- Call e.preventDefault() to stop a form's default full-page reload on submit.

```bash

function Search() {
  const onChange = (e) =>
    console.log(e.target.value)

  return <input onChange={onChange} />
}

```

> **Note:** Pass a function to onClick/onChange; read e.target.value inside it.

**Controlled inputs**

Think of it like… A controlled input is a puppet on React's strings — state moves the field, and every keystroke reports back to pull the string.

- In a controlled input, React state is the single source of truth for the field's value.
- You bind value={state} and update it in onChange, so state and the input never disagree.
- This unlocks live validation, formatting and disabling a submit button as the user types.
- A value with no onChange makes the field read-only — React warns you in the console.
- For many fields, hold one state object and update it by key rather than one state per input.

```bash

const [title, setTitle] = useState('')

<input
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>

```

> **Note:** Bind value to state and update it in onChange — React owns the field.


### Deep Dive — The Virtual DOM and declarative UI

Changing the real browser DOM is comparatively slow, and doing it by hand — find this node, set its text, toggle that class — is exactly where traditional web code becomes a tangle of bugs, because the DOM and your data drift out of sync. React's answer is the Virtual DOM: a lightweight JavaScript copy of the UI tree. Every time your state changes, React builds a brand new virtual tree describing what the UI should be right now. Then it does something clever called reconciliation: it compares that new tree against the previous one, works out the minimal set of differences, and patches only those into the real DOM. Think of an architect comparing a new blueprint against the old one before knocking down a single real wall — nothing physical changes until the cheap paper comparison has found exactly what needs to move.

This is what makes React declarative, and the distinction is the heart of the whole library. Imperative code is a list of steps to mutate the page. Declarative code describes the end result for the current state and lets React figure out how to get there. You never write 'update this text node'; you write 'the UI is this, given this state', and when the state changes the correct UI simply follows. It is the difference between reciting a recipe and ordering the finished dish. Because the UI is always computed fresh from state, it can never silently fall out of step with your data the way hand-written DOM manipulation does. Your whole job becomes: keep the state correct, and describe the UI as a function of it.

- The Virtual DOM is a fast JavaScript copy React diffs before touching the real DOM.
- Reconciliation finds the minimal changes and patches only those.
- Declarative means you describe the UI for the current state, not the steps to mutate it.
- Keep state correct and the correct UI follows automatically.

```bash
// Imperative (vanilla): you do each step
el.textContent = count

// Declarative (React): you state the result
<span>{count}</span>
```


### Deep Dive — Keys are identity, and why key={index} bites

When you render a list, you map an array of data into an array of JSX elements, and React asks you to give each element a key. It is tempting to treat the key as a formality and reach for the array index, and the agent will often do exactly that. This works right up until the list changes order, and then it produces one of the most confusing bugs in React. The reason is what a key actually means. A key is not a position — it is an identity. It is the name tag a student wears, not the seat they happen to be sitting in. Across renders, React uses keys to answer the question 'is this the same item as before, or a different one?' so it can move, keep, or remove the right rows rather than rebuilding the whole list.

Now picture a list of three items keyed by index 0, 1, 2, where each row holds some internal state — a checkbox, or the text in an input. Delete the first item. The item that was at index 1 shifts up to index 0, so React sees 'key 0 still exists' and keeps the state that belonged to the deleted row, attaching it to the wrong item. The visible symptom is checkboxes and inputs that jump to the wrong rows on delete or reorder. The fix is to key by something stable and unique from your data — a database id — so the name tag travels with the item no matter where it moves. Whenever you review AI-generated list code, checking the key is one of the highest-value things you can do, because this bug renders perfectly and only surfaces on interaction.

- A key is a stable identity, not a position — a name tag, not a seat number.
- React uses keys to move, keep or remove the right rows across renders.
- key={index} attaches state to the wrong item when the list reorders or shrinks.
- Key by a stable id from your data; auditing keys is high-value on AI code.

```bash
{courses.map((c) => (
  <CourseCard key={c.id} title={c.title} />
))}

// key={index} corrupts state on reorder/delete
```


### Deep Dive — Composition, events and controlled inputs

React builds complex interfaces by composing simple components, and the mechanism that makes this elegant is the children prop. Whatever JSX you place between a component's opening and closing tags arrives inside that component as props.children. This lets a Card, a Modal or a Layout act as a picture frame that does not care what photo you slide into it — it just wraps whatever content it is given. The lesson is to favour composition over configuration: rather than growing a component endless boolean props to cover every case, let it wrap arbitrary children and stay generic. A Card that renders {children} inside a styled div is reusable everywhere; a Card with twenty props for every possible layout is reusable nowhere.

Interactivity comes from events. You attach handlers with camelCase props like onClick and onChange, and the critical detail is that you pass the function rather than call it: onClick={handleClick}, never onClick={handleClick()}, because the second runs it immediately during render. React hands your handler a synthetic event, a cross-browser wrapper that smooths over the differences between browsers — a universal remote over everyone's slightly different hardware. From it you read e.target.value to see what the user typed, and you call e.preventDefault() to stop a form doing its default full-page reload.

Those two ideas combine in the controlled input, the standard way React handles forms. In a controlled input, React state is the single source of truth for the field: you bind value={state} and update that state in onChange. The input becomes a puppet on React's strings — state moves the field, and every keystroke reports back through onChange to pull the string. This is more setup than an uncontrolled field, but it is what unlocks live validation, input formatting, and disabling the submit button until the form is valid. If you set value without an onChange, React warns you that you have made a read-only field, because you have given it a source of truth but no way to update it.

- children lets a component wrap arbitrary content — favour composition over configuration.
- Pass a function to onClick/onChange; calling it (handler()) runs it during render.
- Synthetic events give one consistent, cross-browser event object.
- A controlled input binds value to state and updates it in onChange.

```bash
const [title, setTitle] = useState('')

<input
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>
```


### Deep Dive — State: a component's memory

Topic 3 introduces the single idea that turns a static page into an application: state. State is a component's memory — the data it owns and remembers from one render to the next. The reason a component needs a special mechanism for this, rather than an ordinary variable, is that a component function runs again from scratch on every render. Any plain variable you declare inside it is created fresh and thrown away each time, so incrementing it does nothing lasting and, crucially, cannot change what is on screen. Write let count = 0 and then count = count + 1 inside a component and the screen never moves, because the next render simply starts over at zero. State is the notepad React keeps for the component between renders; a local variable is scratch paper torn off and binned each time.

You create state with useState, which hands back the current value and a setter: const [count, setCount] = useState(0). The setter is the important half, because calling it does two things at once. It stores the new value so the component will remember it on the next render, and it schedules a re-render so the screen catches up. That second step is precisely what a plain variable can never do. This is the loop at the heart of React: an event calls the setter, the setter records the new state and asks React to re-render, the component runs again, and it returns fresh JSX computed from the new state. You never touch the DOM yourself — you change state, and the declarative render you met earlier redraws the UI to match. State and screen stay in step by construction.

Deciding whether a value should be state or a prop comes down to one question: does this component own the value, or was it given the value? Props come from the parent and are read-only; state is owned locally and can change over time. When several components need the same changing value, the answer is not to copy state into each of them — it is to lift the state up to their nearest common parent and pass it back down as props, so there is a single source of truth. Two rules from Topic 4 then govern how you change state safely, and they are worth previewing: within a render the state value is a fixed snapshot, and you replace it with a brand new value rather than mutating it in place. But the foundational idea comes first and is simpler — state is the memory that lets a component change, and the setter is what makes the screen follow.

- State is data a component owns and remembers across renders; a local variable resets every render.
- A plain variable cannot update the screen — only a setter both stores a value and re-renders.
- The loop: event → setter → re-render → UI recomputed from the new state.
- Ask 'owned or given?' — owned is state, given is a prop; lift shared state to a common parent.

```bash
let count = 0        // reset every render — useless
count = count + 1    // the screen never moves

const [count, setCount] = useState(0)
setCount(count + 1)  // stored, and re-renders the UI
```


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


### Concepts Explained — Topic 04

**The Rules of Hooks**

Think of it like… Hooks are called in roll-call order — React counts 'hook one, hook two' every render, so you must never skip or reorder a name.

- Call hooks only at the top level of a component or hook — never in a loop, condition or nested function.
- React identifies each hook purely by its call order, which must be identical on every render.
- A hook inside an if runs some renders and not others, and the whole list of hooks shifts and breaks.
- Only call hooks from React function components or from your own custom hooks.
- The lint rules for hooks catch most violations — do not disable them to silence a warning.

```bash

function Card({ open }) {
  const [n, setN] = useState(0)   // ok: top level
  if (open) {
    const [x] = useState(1)       // never: in an if
  }
}

```

> **Note:** Call hooks at the top level, in the same order, every render.

**What a hook actually is**

Think of it like… A hook is a power outlet on the render: plug in with use…() and your function taps React's memory and lifecycle.

- A hook is a function whose name starts with 'use' that lets a function component use React features.
- Hooks let a stateless function remember values (useState) and sync with the outside (useEffect).
- React identifies each hook by the order it is called, so calls must run in the same order every render.
- That is why hooks live at the top level — never inside an if, a loop, or a nested function.
- Only components and other hooks may call hooks; a plain helper function cannot.

```bash

function Timer() {
  const [n, setN] = useState(0)   // use… taps state
  useEffect(() => { /* sync */ }, [])
  return <p>{n}</p>
}

```

> **Note:** A hook is a use…() function; React tracks it by call order.

**State is a snapshot**

Think of it like… State is a photograph, not a live feed — count is frozen at the value it had when this render's photo was taken.

- useState returns the current value and a setter: const [count, setCount] = useState(0).
- Within one render the state value never changes — it is a snapshot captured at render time.
- Calling setCount(count + 1) twice in a row adds only one, because both read the same stale count.
- When the next value depends on the previous, use the updater form: setCount(c => c + 1).
- Setting state schedules a re-render; it does not change the current variable mid-function.

```bash

setCount(count + 1)     // stale: +1 total
setCount(count + 1)

setCount((c) => c + 1)  // updater: +1
setCount((c) => c + 1)  // updater: +2

```

> **Note:** State is fixed per render; use setX(prev => ...) for dependent updates.

**useState in depth**

Think of it like… useState hands you a labelled box and its only key — read the box freely, but change it only with the key.

- useState returns a pair: a current value and a setter — const [value, setValue] = useState(init).
- Read value like any variable; change it only through the setter, never by assigning to value.
- The value is a snapshot: it stays fixed for the whole render, even after you call the setter.
- When the next value depends on the current one, pass a function: setValue(v => v + 1), the updater.
- For a costly initial value, pass a function to useState so it runs once, not every render (lazy init).

```bash

const [count, setCount] = useState(0)
const [rows] = useState(() => buildRows())  // lazy init

setCount(count + 1)       // uses this render's snapshot
setCount((c) => c + 1)    // updater: builds on latest

```

> **Note:** A [value, setter] pair: read value, set with the setter, updater for dependent.

**Immutable updates**

Think of it like… Mutating state is editing the original photo — React only re-renders when you hand it a brand-new print.

- React decides to re-render by checking whether the state value is a new reference.
- cart.push(item) mutates the same array, so the reference is unchanged and nothing re-renders.
- Build a new value with spread instead: setCart([...cart, item]) creates a fresh array.
- Update an object the same way: setCourse({ ...course, price: 520 }).
- This is why the array and spread skills from the refresher matter on every state update.

```bash

cart.push(item)              // no re-render

setCart([...cart, item])     // new array: renders
setCourse({ ...course, price: 520 })

```

> **Note:** Never mutate state — build a new array or object with spread.

**useEffect and the dependency array**

Think of it like… The dependency array is a guest list — the effect only re-runs when a name on the list actually changes.

- useEffect runs code after render for side effects: fetching, subscriptions, timers, the DOM.
- Its second argument, the dependency array, decides when it re-runs.
- An empty array [] runs the effect once after the first render, and never again.
- Listing [id] re-runs the effect whenever id changes — for example, to refetch a new course.
- Omit the array entirely and it runs after every render, which is almost never what you want.

```bash

useEffect(() => {
  document.title = `Course ${id}`
}, [id])   // re-runs only when id changes

```

> **Note:** [] runs once; [dep] re-runs when dep changes; no array runs always.

**Effect cleanup and StrictMode**

Think of it like… useEffect cleanup is turning the tap off as you leave the room — StrictMode runs in and out twice to catch a tap left running.

- An effect that starts something ongoing must stop it, or you leak timers, listeners and subscriptions.
- Return a cleanup function from the effect; React runs it before the next effect and on unmount.
- clearInterval, removeEventListener and unsubscribe belong in that returned function.
- In development, StrictMode mounts, unmounts and remounts once to expose effects with no cleanup.
- So a double log in dev is not a bug — it is React helping you find a missing cleanup.

```bash

useEffect(() => {
  const t = setInterval(tick, 1000)
  return () => clearInterval(t)   // cleanup
}, [])

```

> **Note:** Return a cleanup for anything ongoing; StrictMode double-runs to test it.

**The derived-state anti-pattern**

Think of it like… Storing derived state is photocopying a number already on the page — keep it, and the copy soon disagrees with the original.

- If a value can be computed from existing state or props, compute it during render — do not store it.
- Mirroring it into its own useState creates two sources of truth that drift apart.
- A cart total, a filtered list, a full name from first and last are all derived, not stored.
- Computing on render is cheap and always correct; a stored copy needs manual syncing you will forget.
- The agent loves to add a useState for totals — delete it and compute the value inline instead.

```bash

// Anti-pattern:
const [total, setTotal] = useState(0)

// Do this — compute during render:
const total = cart.reduce((s, i) => s + i.price, 0)

```

> **Note:** Compute derived values on render; never mirror them into useState.

**useRef: a box that survives renders**

Think of it like… A ref is a sticky note the renderer never reads — write to .current all you like and React will not repaint the screen.

- useRef returns a mutable object, { current }, whose value persists across renders like state does.
- But unlike state, writing to .current never triggers a re-render — that is its defining difference.
- Job one: hold a value that must survive renders yet not drive the UI, like a timer or interval id.
- Job two: get a handle to a real DOM node for focus, scroll or measurement, via the ref prop.
- Reach for a ref, not state, when a change must be remembered but must NOT repaint the screen.
- In React 19 ref is a normal prop, so you pass it straight to your own components — no forwardRef.

```bash

const inputRef = useRef(null)   // job two: a DOM handle
const timer = useRef(null)      // job one: a mutable box

useEffect(() => inputRef.current.focus(), [])

<input ref={inputRef} />   // React 19: ref is a prop

```

> **Note:** Two jobs — a DOM handle and a mutable box; neither triggers a re-render.

**useContext ends prop drilling**

Think of it like… Context is a building's PA system — announce once and any floor hears it, instead of passing a note desk to desk down every level.

- Prop drilling is threading a value through components that do not use it, just to reach a deep child.
- Context lets you provide a value once high in the tree and read it anywhere below, skipping the middle.
- Create a context, wrap a subtree in its Provider with a value, and read it with useContext.
- It is dependency injection for React: shared state and functions without manual prop passing.
- Do not use context for fast-changing values like keystrokes — every consumer re-renders on change.

```bash

const CartContext = createContext(null)

<CartContext.Provider value={cart}>
  <App />
</CartContext.Provider>

const cart = useContext(CartContext)

```

> **Note:** Provide once, read anywhere with useContext — no more prop drilling.

**useReducer and custom hooks**

Think of it like… A reducer is a vending machine — press a labelled button (an action) and get a predictable new state, every time.

- useReducer suits complex state with several related actions, like a cart's add, remove and clear.
- A reducer is a pure function (state, action) => newState — same inputs always give the same output.
- It must build and return new state, never mutate the state it was handed.
- A custom hook is a function starting with 'use' that bundles hook logic for reuse.
- Custom hooks share logic, not state — each component that calls one gets its own independent state.

```bash

function reducer(state, action) {
  switch (action.type) {
    case 'add': return { count: state.count + 1 }
    default: return state
  }
}

```

> **Note:** Reducers are pure (state, action) => newState; custom hooks share logic, not state.


### Deep Dive — State is a snapshot, and updates are immutable

The deepest source of confusion with useState is expecting the state variable to change the moment you set it. It does not. Within a single render, a state value is a snapshot — a photograph taken when that render began — and it stays frozen at that value for the whole render, no matter how many times you call the setter. This is why setCount(count + 1) called twice in a row only increments once: both calls read the same frozen count and both schedule it to become that same value plus one. When the next value depends on the previous, you must use the updater form, setCount(c => c + 1), which hands React a function that receives the latest pending value rather than the stale snapshot. Two updater calls correctly increment by two, because each builds on the result of the last.

The second half of using state correctly is immutability. React decides whether to re-render by checking whether the new state is a different reference from the old one — not whether its contents differ. So cart.push(item) is invisible to React: it mutates the same array, the reference is unchanged, and nothing re-renders. Mutating state is like editing the original photograph; React only reacts when you hand it a brand-new print. You create that new reference with the spread operator from the refresher: setCart([...cart, item]) makes a fresh array, and setCourse({ ...course, price: 520 }) makes a fresh object. This is why the seemingly small spread-and-destructure skills turn out to underpin every single state update you will write.

- A state value is a snapshot, frozen for the whole render.
- Use setX(prev => ...) whenever the next value depends on the previous one.
- React re-renders on a new reference, not on changed contents.
- Build new arrays/objects with spread; never push or mutate state in place.

```bash
setCount(count + 1)     // stale: +1 total
setCount(count + 1)

setCount((c) => c + 1)  // updater: +1
setCount((c) => c + 1)  // updater: +2
```


### Deep Dive — useEffect: dependencies, cleanup and StrictMode

useEffect exists for side effects — the things that reach outside React's render, such as fetching data, setting up a subscription, starting a timer, or touching the DOM directly. Its behaviour is governed entirely by its second argument, the dependency array, which acts like a guest list: the effect re-runs only when a value on the list actually changes. An empty array means it runs once after the first render and never again. Listing [id] means it re-runs whenever id changes, which is exactly how you refetch when the user navigates to a different course. Omitting the array entirely means it runs after every render, which is almost always a mistake and a common cause of infinite fetch loops in generated code.

The other half of useEffect is cleanup, and it is the part AI code forgets most often. Any effect that starts something ongoing must also stop it, or you leak. A timer keeps ticking after the component is gone; an event listener keeps firing; a subscription keeps receiving. You prevent this by returning a cleanup function from the effect — React runs it before the next effect and when the component unmounts. The mental image is turning the tap off as you leave the room: whatever you turned on, turn off in the returned function. clearInterval, removeEventListener and unsubscribe all live there.

This is where StrictMode enters, and why it confuses people. In development, React's StrictMode deliberately mounts each component, immediately unmounts it, and mounts it again. It does this to expose effects with no cleanup: if your effect sets a timer and never clears it, StrictMode's double-invoke leaves two timers running and you notice. So a console message that logs twice in development is not a bug — it is React holding up a mirror to a missing cleanup. Write the cleanup, and the double-invoke becomes harmless. In production StrictMode does not double-invoke, but by then your effects are already correct.

- The dependency array controls when the effect re-runs: [] once, [dep] on change, none every render.
- Return a cleanup function to tear down timers, listeners and subscriptions.
- StrictMode double-invokes effects in development to expose missing cleanups.
- A double log in dev usually means an effect you forgot to clean up.

```bash
useEffect(() => {
  const t = setInterval(tick, 1000)
  return () => clearInterval(t)   // cleanup
}, [])
```


### Deep Dive — useRef, Context and the shape of shared logic

useRef gives you a box whose .current value persists across renders but whose changes never trigger a render. That combination is the whole point: it is a sticky note the renderer never reads. It solves two distinct problems. First, storing a value that must survive renders but should not drive the UI — the classic case is a setInterval id you need to keep so you can clear it later; a plain variable would be reset to its initial value on every render, but a ref survives. Second, reaching a real DOM node for focus, scrolling or measurement. You attach a ref to an element with the ref prop and then read node methods off ref.current. A crucial React 19 simplification: ref is now an ordinary prop, so you can pass it straight through to your own components with no forwardRef wrapper — a source of much old boilerplate simply gone.

Context solves a different problem: prop drilling, the tedious threading of a value through layers of components that do not use it, purely to reach a deep child. Context is the building's PA system compared to passing a note desk to desk down every floor — you provide a value once, high in the tree, and any component below reads it directly with useContext, skipping every layer in between. It is dependency injection for React. The one caution is that every consumer re-renders when the context value changes, so it is wrong for high-frequency updates like keystrokes; it shines for relatively stable shared state like the current user, theme, or cart.

For state with several related operations, useReducer is often clearer than juggling many useState calls. A reducer is a pure function of the form (state, action) => newState — a vending machine where each labelled button (action) yields a predictable new state, and, being pure, it must return new state rather than mutating what it was given. Finally, a custom hook is any function named with a leading 'use' that packages hook logic for reuse. The vital thing to grasp is that custom hooks share logic, not state: two components that call the same useToggle each get their own independent toggle. You are reusing the behaviour, not sharing a single value between them.

- A ref persists across renders without causing one — for stored ids and DOM access.
- React 19 makes ref a normal prop, so no forwardRef is needed.
- Context provides a value once and reads it anywhere below, ending prop drilling.
- Reducers are pure (state, action) => newState; custom hooks share logic, not state.

```bash
const inputRef = useRef(null)
useEffect(() => inputRef.current.focus(), [])
<input ref={inputRef} />   // React 19: ref is a prop
```


### Deep Dive — What a hook is, and why the rules exist

Before you can use hooks well, it helps to know what a hook actually is. A hook is simply a function whose name begins with 'use' and that lets a plain function component tap into React's built-in features: useState gives it memory, useEffect lets it synchronise with the outside world, useContext reads shared values, useRef holds a mutable box. Before hooks existed, only class components could do these things; hooks brought state and lifecycle to ordinary functions, which is why modern React is written almost entirely with them. A hook is a power outlet on the render: call use…() at the top of your function and it plugs into machinery React maintains on the component's behalf.

Now the part that explains every rule you have been told to follow. React does not identify your hooks by name — it identifies them by the order in which they are called. Picture React keeping, for each component instance, an ordered list of memory slots. The first time the component renders, the first useState call claims slot one, the second useState claims slot two, the useEffect claims slot three, and so on down the list. On every subsequent render React walks that same list in the same order, handing slot one back to the first hook it meets, slot two to the second, and so on. It has no names to match on, only position. This is elegant and fast, but it has an ironclad requirement: the sequence of hook calls must be exactly the same on every single render.

That single fact is the origin of the Rules of Hooks. If you call a hook inside an if, a loop, or after an early return, then on some renders that call happens and on others it does not — the slots shift, and slot two's state suddenly gets handed to what used to be slot three. The result is state attaching to the wrong hook, corrupt values, and crashes. So the rules are not arbitrary ceremony: call hooks only at the top level of a component or another hook, never conditionally, so the call order can never change; and call them only from React function components or your own custom hooks, because only those run inside React's render machinery. The eslint-plugin-react-hooks lint rules catch almost every violation automatically — treat a warning from them as a real bug, never as noise to silence. And note the consequence for custom hooks: because each component that calls a custom hook runs its hook calls in its own slot list, custom hooks share logic, not state — every caller gets its own independent copy.

- A hook is a use…() function that lets a function component tap React's memory and lifecycle.
- React tracks hooks by call order, matching each to a memory slot by position, not by name.
- So the call order must be identical every render — no hooks in ifs, loops or after an early return.
- Call hooks only from components or custom hooks; custom hooks share logic, not state.

```bash
function Profile({ id }) {
  const [user, setUser] = useState(null)  // slot 1
  const [open, setOpen] = useState(false) // slot 2
  useEffect(() => { /* ... */ }, [id])    // slot 3
  // order is identical every render, so slots line up
}
```


### Deep Dive — useRef: two jobs and the escape hatch to the DOM

useRef returns a small object with a single property, current, and it has two defining characteristics. Like state, the value survives across renders — React hands you back the same ref object every render, so whatever you stored in .current is still there. Unlike state, changing .current does not trigger a re-render. That combination is the whole point: a ref is a sticky note the renderer never reads. It is exactly the tool you want for a value that must be remembered but must not repaint the screen, and knowing when to reach for it instead of state is a real mark of understanding.

Its first job is to be a mutable box for values that persist but should not drive the UI. The classic example is the id returned by setInterval or setTimeout: you need to keep it so you can clear the timer later, but it should never cause a render. A plain variable cannot do this because it is reset on every render; and state is the wrong tool because storing the id in state would trigger a needless re-render every time it changed, and could even feed stale values into closures. A ref sidesteps both problems. Any 'remember this between renders, but do not react to it' value — a previous prop, a mutable flag, a cached measurement — is a ref, not state.

Its second job is to be an escape hatch to the real DOM. Most of the time you never touch the DOM in React; you describe UI as a function of state and let React do the rest. But a few things genuinely require a live DOM node — moving focus to an input, scrolling an element into view, measuring a box, playing a video. You attach a ref to an element with the ref prop, and after the element has mounted you read its methods off ref.current — typically inside a useEffect, because that runs after the DOM exists. A crucial React 19 simplification: ref is now an ordinary prop, so you can pass it straight through to your own components with no forwardRef wrapper, and a whole category of old boilerplate simply disappears. The discipline to keep is that refs are the escape hatch, not the main road: when state and declarative rendering can do the job, use them; reach for a DOM ref only for the handful of things state genuinely cannot express.

- A ref persists across renders like state, but changing it never triggers a re-render.
- Job one: a mutable box for values you must remember but must not repaint on — like a timer id.
- Job two: a live handle to a real DOM node for focus, scroll or measurement, read in an effect.
- Use a ref, not state, when a change must be remembered without repainting the screen.
- React 19 makes ref a normal prop — pass it to your own components, no forwardRef needed.

```bash
const inputRef = useRef(null)   // job two: a DOM handle
const timer = useRef(null)      // job one: a mutable box

useEffect(() => {
  inputRef.current.focus()      // DOM exists after mount
  timer.current = setInterval(tick, 1000)
  return () => clearInterval(timer.current)
}, [])

<input ref={inputRef} />        // React 19: ref is a prop
```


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


### Concepts Explained — Topic 05

**Every fetch has three states**

Think of it like… Every fetch is a package delivery — it is either in transit, lost, or on your doorstep, and the UI must show all three.

- A remote read is never instant, so you must model loading, error and success as distinct states.
- Hold three pieces of state: the data, a loading flag, and an error value.
- Show a spinner while loading, a message on error, and the data on success — never assume success.
- AI-generated code reliably writes the loading and success branches and forgets the error one.
- A missing error branch is why a real app spins forever on a typo instead of telling the user.

```bash

const [data, setData] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)

```

> **Note:** Model loading, error and success — the error branch is the one AI skips.

**fetch does not reject on 404**

Think of it like… fetch only cries if the road is out — a 404 is a signed 'not found' slip delivered successfully, so you must read the slip.

- fetch rejects its Promise only on a network failure, not on a 404 or 500 HTTP response.
- A 404 is a successful delivery of a failure message, so the await resolves normally.
- Always check response.ok (true for 200-299) before you read the body.
- If it is not ok, throw an error so your catch block runs and the error state is set.
- Skip this check and you will call .json() on an error page and render nonsense.

```bash

const res = await fetch(url)
if (!res.ok) {
  throw new Error(`Request failed: ${res.status}`)
}
const data = await res.json()

```

> **Note:** Check response.ok before reading the body — fetch won't reject on 404.

**No async effect; use AbortController**

Think of it like… An AbortController is a cancel button on an order — when the component leaves, you call it off before a stale reply arrives.

- Never make the useEffect callback itself async — it must return a cleanup, not a Promise.
- Define an async function inside the effect and call it, keeping the effect itself synchronous.
- If the component unmounts mid-request, setting state on the stale reply warns and wastes work.
- Create an AbortController, pass its signal to fetch, and abort it in the effect's cleanup.
- This cancels the in-flight request the moment the component leaves or the dependency changes.

```bash

useEffect(() => {
  const ac = new AbortController()
  loadCourses(ac.signal)
  return () => ac.abort()   // cancel on unmount
}, [])

```

> **Note:** Call an inner async fn from the effect and abort it in cleanup.

**The Neon Data API**

Think of it like… The Data API has two ways to fail — a polite 'no' in the reply envelope, and a thrown brick through the window; handle both.

- Neon's Data API is a REST layer generated automatically in front of your Postgres tables.
- Your React app queries it directly over HTTPS with a client like neon.from('courses').select('*').
- A query that runs but is rejected resolves to { data, error } — you must read error, not assume data.
- A genuine network failure rejects the Promise instead, so a try/catch is still required.
- Handle both channels, and always clear the loading flag in a finally so the UI never hangs.

```bash

const { data, error } = await neon
  .from('courses')
  .select('*')

if (error) setError(error.message)
else setCourses(data)

```

> **Note:** The Data API fails two ways: an { error } in the reply and a thrown reject.

**GRANT: the anonymous role**

Think of it like… A GRANT is the key to the building's front door — the anonymous visitor holds no key at all until you cut them one.

- Through the Data API, unauthenticated requests run as the Postgres role 'anonymous'.
- That role starts with zero privileges: it cannot read or write any table until you GRANT it.
- A GRANT decides whether a role may touch a table at all, and for which operations.
- Grant SELECT on public catalogue tables to anonymous; grant writes only to authenticated.
- If a query silently returns nothing, a missing GRANT is the first thing to check.

```bash

GRANT SELECT ON courses TO anonymous;

GRANT SELECT, INSERT, UPDATE, DELETE
  ON enrollments TO authenticated;

```

> **Note:** anonymous can touch nothing until you GRANT — grants gate the table.

**RLS: policies narrow, never widen**

Think of it like… RLS is the guard inside checking name badges room by room — it can only send you to fewer rooms than your key opens, never more.

- A GRANT says whether a role may touch a table; Row Level Security says which rows within it.
- Enable RLS on a table and write policies that filter rows per user for each operation.
- RLS can only narrow what a GRANT already allows — it never widens access the GRANT withheld.
- So security is a two-step lock: the GRANT opens the table, the policy filters the rows.
- A typical policy limits rows to the current user via auth.user_id(), covered next.

```bash

CREATE POLICY own_rows ON enrollments
  FOR SELECT TO authenticated
  USING (user_id = auth.user_id());

```

> **Note:** GRANT gates the table; RLS filters the rows and only ever narrows.

**The JWT and auth.user_id()**

Think of it like… A JWT is a tamper-proof wristband from the door staff — Postgres reads your id off it and cannot be fooled by a marker pen.

- Neon Auth signs a JWT when a user logs in, and the client attaches it to every Data API request.
- Postgres verifies the signature, so the token cannot be forged or edited in the browser.
- Inside a policy, auth.user_id() returns the JWT's 'sub' claim — the user's id — as text.
- You compare that against a table's user_id column to scope rows to their owner.
- The JWT, not any client-side check, is the real security boundary of the whole app.

```bash

-- auth.user_id() returns the JWT 'sub' as text
INSERT INTO enrollments (user_id, course_id)
VALUES (auth.user_id(), 42);

```

> **Note:** The signed JWT is the security boundary; auth.user_id() reads its sub.

**Public URLs, private connection**

Think of it like… The VITE_NEON_ URL is your public street address; DATABASE_URL is the key to the house — post one, hide the other.

- The VITE_NEON_ URLs for the Data API and Auth are public and safe to ship in the browser bundle.
- Their safety comes not from hiding them but from GRANTs and RLS enforcing access on the server.
- DATABASE_URL is different: it carries the database password and bypasses RLS entirely.
- It must never appear in client code or in any VITE_ variable, or you expose the whole database.
- Use DATABASE_URL only in trusted server-side scripts and migrations, never in the React app.

```bash

# .env.local
VITE_NEON_DATA_API_URL=https://...   # public
VITE_NEON_AUTH_URL=https://...       # public
DATABASE_URL=postgres://...          # SECRET

```

> **Note:** Ship the VITE_NEON_ URLs; never let DATABASE_URL reach the browser.


### Deep Dive — The three states of a fetch, and response.ok

Any time your app reads data from a server, that read takes time and can fail, so it is never in one state — it is in one of three: loading, error, or success. Model all three explicitly, usually as three pieces of state: the data itself, a loading flag, and an error value. While loading, show a spinner; on error, show a message; on success, render the data. It sounds obvious, but this is precisely where AI-generated code fails in a recognisable way: it reliably writes the loading and success branches and forgets the error branch entirely. That omission is exactly why a real app spins forever instead of telling the user something went wrong — there is no error state for it to show. Treat a fetch as a package delivery that is either in transit, lost, or on your doorstep, and make sure your UI can render all three.

There is a specific trap in the browser's fetch that magnifies this. fetch only rejects its Promise on a genuine network failure — the road being out. A 404 or a 500 is a response that arrived successfully; it is a signed 'not found' slip, delivered to your door. So the await resolves normally, and if you go straight to response.json() you will happily parse an error page and render nonsense. The guard is to check response.ok, which is true only for status codes in the 200s, before reading the body — and to throw if it is not, so your catch block runs and sets the error state. This single check is one of the most common things missing from generated data-fetching code.

- Model loading, error and success as three explicit states.
- AI code reliably writes loading and success and forgets error.
- fetch rejects only on network failure — a 404 resolves normally.
- Check response.ok before reading the body, and throw when it is false.

```bash
const res = await fetch(url)
if (!res.ok) {
  throw new Error(`Request failed: ${res.status}`)
}
const data = await res.json()
```


### Deep Dive — Fetching inside effects without leaks

When you fetch inside useEffect, two rules keep you out of trouble. First, never make the effect callback itself async. An async function returns a Promise, but useEffect expects its callback to return either nothing or a cleanup function — hand it a Promise and cleanup breaks. The correct shape is to define an async function inside the effect and call it, leaving the effect callback itself synchronous. Second, handle the case where the component unmounts, or the dependency changes, while a request is still in flight. If the response arrives after the component is gone and you call setState on it, React warns you and you have wasted work — worse, in a fast-navigating app an older, slower request can land after a newer one and overwrite it.

The tool for this is AbortController. You create one, pass its signal into fetch, and call its abort method in the effect's cleanup function. It is a cancel button on an order: when the component leaves, you call the order off before a stale reply can arrive. This ties the in-flight request's lifetime to the component's, so navigating away mid-fetch cleanly cancels the request instead of leaking it. Combine this with the three-states discipline and a finally block that always clears the loading flag, and you have a fetch that behaves correctly whether it succeeds, fails, or is interrupted.

- Never make the useEffect callback async — define an inner async function and call it.
- A late response setting state after unmount wastes work and warns.
- Pass an AbortController signal to fetch and abort it in cleanup.
- Clear the loading flag in a finally so the UI never hangs.

```bash
useEffect(() => {
  const ac = new AbortController()
  loadCourses(ac.signal)
  return () => ac.abort()   // cancel on unmount
}, [])
```


### Deep Dive — Neon: the Data API, GRANTs, RLS and the JWT

Neon is serverless Postgres, and this course uses three of its parts. Postgres itself gives you real tables, constraints and SQL. The Data API is a REST layer Neon generates automatically in front of those tables, which your React app calls directly over HTTPS — no Express server of your own to write — with a client whose queries read like neon.from('courses').select('*'). And Neon Auth issues signed JWTs for email/password accounts. A key subtlety mirrors the fetch lesson: the Data API can fail in two different channels. A query that runs but is rejected resolves to an object with an error field — a polite 'no' in the reply envelope — so you must read error, not blindly assume data. A true network failure rejects the Promise, a brick through the window. You handle both, and clear loading in a finally, or the UI can hang.

Security in Neon is a two-layer lock, and confusing the layers is a common mistake. The first layer is the GRANT. Through the Data API, unauthenticated requests run as the Postgres role 'anonymous', and that role begins with no privileges whatsoever — it cannot read or write any table until you explicitly GRANT it. A GRANT is the key to the front door: it decides whether a role may touch a table at all, and for which operations. You grant SELECT on your public course catalogue to anonymous, but grant writes only to authenticated users. If a query silently returns nothing, a missing GRANT is the first thing to suspect.

The second layer is Row Level Security. Where a GRANT decides whether you may touch a table, RLS decides which rows within it. It is the guard inside the building checking badges room by room. The rule that matters most is that RLS can only narrow what a GRANT already allows — it never widens access the GRANT withheld. A policy scopes rows to their owner using auth.user_id(), which returns the JWT's 'sub' claim as text. And this is the real security boundary of the whole app: Neon Auth signs the JWT, the client attaches it to every request, and Postgres verifies the signature, so the user's identity cannot be forged in the browser. It follows that the VITE_NEON_ URLs are genuinely safe to ship — their safety comes from RLS on the server, not from hiding them — whereas DATABASE_URL carries the password, bypasses RLS entirely, and must never appear in client code or any VITE_ variable.

- The Data API is an auto-generated REST layer your React app calls directly.
- It fails two ways: an { error } in the reply, or a thrown network reject.
- A GRANT gates the whole table; anonymous has nothing until you grant it.
- RLS filters rows and only ever narrows a GRANT, scoping via auth.user_id().
- VITE_NEON_ URLs are safe to ship; DATABASE_URL bypasses RLS and must stay secret.

```bash
GRANT SELECT ON courses TO anonymous;

CREATE POLICY own_rows ON enrollments
  FOR SELECT TO authenticated
  USING (user_id = auth.user_id());
```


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


### Concepts Explained — Topic 06

**A Single Page Application**

Think of it like… A single-page app is a theatre with one stage — JavaScript changes the scenery and the marquee while the audience never leaves their seats.

- A traditional site fetches a fresh HTML page from the server on every navigation.
- A single-page app loads one HTML document, then JavaScript swaps the view in place.
- The router also rewrites the URL bar so back, forward and bookmarks still work.
- No server round-trip means navigation is instant and React state is preserved across views.
- React Router maps each URL path to the component that should render for it.

```bash

<Routes>
  <Route path='/' element={<Home />} />
  <Route path='/courses' element={<Courses />} />
  <Route path='*' element={<NotFound />} />
</Routes>

```

> **Note:** One document; JS swaps views and rewrites the URL, no server reload.

**Use <Link>, not <a>**

Think of it like… An <a> tag rebuilds the whole theatre between scenes; <Link> just swaps the set, keeping every actor in place.

- A plain <a href> triggers a full-page reload, refetching the whole app from scratch.
- That reload throws away all React state you were holding — cart, form, scroll, everything.
- <Link to> navigates within the SPA, swapping the view without any reload.
- It updates the URL and lets React Router render the matching component instantly.
- Use <a> only for links that truly leave your app; use <Link> for every internal route.

```bash

import { Link } from 'react-router'

<Link to='/courses'>Browse</Link>   // SPA nav
<a href='/courses'>Browse</a>        // full reload

```

> **Note:** <Link> navigates in-app and keeps state; <a> reloads and loses it.

**Layout routes and <Outlet/>**

Think of it like… A layout route is a picture frame with a window — <Outlet/> is the window where each page's picture slots into the same frame.

- A layout route is a parent route that renders shared chrome like a navbar and footer.
- Its child routes render inside it, so the shared frame is written once, not per page.
- The layout component renders <Outlet/> to mark where the matched child should appear.
- React Router fills that Outlet with whichever child route matches the current URL.
- This keeps common structure DRY and makes nested sections easy to organise.

```bash

<Route element={<Layout />}>
  <Route path='/' element={<Home />} />
  <Route path='/about' element={<About />} />
</Route>
// Layout renders <Outlet /> for the child

```

> **Note:** A layout route holds shared chrome; <Outlet/> is where children render.

**Dynamic params and useParams**

Think of it like… A dynamic segment is a mail slot labelled :id — useParams reaches in and reads whichever course number the URL dropped through.

- A path segment starting with a colon, like :id, is a placeholder that matches any value.
- One route definition then serves every course: /courses/1, /courses/2 and so on.
- Inside the component, useParams() returns an object of the matched segment values.
- Read the id with const { id } = useParams(), then fetch that specific record.
- useNavigate() lets you move programmatically, for example after a successful form submit.

```bash

<Route path='/courses/:id' element={<Course />} />

function Course() {
  const { id } = useParams()
  return <h1>Course {id}</h1>
}

```

> **Note:** A :param matches any value; useParams() reads it inside the component.

**URL state beats component state**

Think of it like… Putting filters in the URL is writing them on a shareable ticket — bookmark it, send it, hit back, and the same view returns.

- Filters, search terms and pagination are state, but they belong in the URL, not just useState.
- A URL like ?category=Frontend is shareable, bookmarkable and survives a refresh.
- It also makes the browser back button restore the previous filter instead of leaving the app.
- useSearchParams reads and writes the query string like a piece of state.
- Reach for URL state whenever a view should be reproducible from its link alone.

```bash

const [params, setParams] = useSearchParams()

const category = params.get('category') ?? 'All'
setParams({ category: 'Frontend' })

```

> **Note:** Put shareable view state in the URL with useSearchParams, not useState.

**Protected routes wait for auth**

Think of it like… Guarding before auth loads is checking a wristband in the dark — wait for the lights (loading) or you eject your own paying guest.

- A protected route should render only for a signed-in user and redirect everyone else.
- The catch is that the session resolves asynchronously, so at first you know neither in nor out.
- Guard on the loading state first: while loading, show a spinner and redirect nobody.
- Only once loading is false do you decide: render the page, or Navigate to /login.
- Skip the loading check and a signed-in user is bounced to login on every single refresh.

```bash

function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <Spinner />
  return user ? children : <Navigate to='/login' />
}

```

> **Note:** Wait for loading before redirecting, or you eject real users on refresh.

**A client guard is UX, not security**

Think of it like… A client-side guard is a velvet rope, not a vault — anyone can step over it in the code; only RLS on the server locks the door.

- Hiding a link or redirecting from a route improves the experience for honest users.
- It is not security: anyone can edit the JavaScript, call the API directly, or forge a request.
- The client cannot be trusted, because it runs entirely on the user's own machine.
- Real protection lives on the server, where GRANTs and RLS decide what each token may do.
- Design so that even a bypassed client guard exposes nothing the server would not already allow.

```bash

// Hiding the link is not security:
{user && <Link to='/dashboard'>Dashboard</Link>}

// RLS on the server is what protects the rows.

```

> **Note:** Client guards are UX only; server-side RLS is what actually protects data.


### Deep Dive — Single-page apps and client-side routing

A traditional website fetches a fresh HTML page from the server every time you navigate — you physically move to a new document. A single-page application works differently: it loads one HTML document once, and from then on JavaScript swaps the visible view in place and rewrites the URL bar, with no server round-trip. It is a theatre with a single stage where the scenery and the marquee change while the audience never leaves their seats. The benefit is that navigation is instant and, crucially, your React state survives it — the cart, the form, the scroll position are all still there because the page never actually reloaded.

React itself has no router; routing is a separate concern solved by a library, and this course uses React Router in its declarative mode. You declare a set of routes that map URL paths to the components that should render for them, and the router watches the URL and renders the match. This is why the choice between <Link> and a plain <a> tag is not cosmetic. An <a href> triggers a full-page reload: it rebuilds the entire theatre between scenes and throws away every piece of React state you were holding. <Link to> navigates within the SPA — it swaps the set and updates the URL while keeping every actor in place. Use <a> only for links that truly leave your app, and <Link> for every internal route.

- An SPA loads one document; JavaScript swaps views and rewrites the URL.
- Navigation is instant and React state survives because nothing reloads.
- React has no built-in router; React Router maps paths to components.
- <Link> navigates in-app and preserves state; <a> reloads and discards it.

```bash
import { Link } from 'react-router'

<Link to='/courses'>Browse</Link>   // SPA nav
<a href='/courses'>Browse</a>        // full reload
```


### Deep Dive — Layouts, dynamic params and URL state

Real apps share chrome — a navbar, a footer, a sidebar — across many pages, and you do not want to repeat it in every component. A layout route solves this: it is a parent route that renders the shared structure once, and its child routes render inside it. The layout marks where children go by rendering <Outlet/> — a picture frame with a window, where each page's picture slots into the same surrounding frame. React Router fills that Outlet with whichever child route matches the current URL, so the shared chrome is written once and every nested page appears inside it.

Most real routes are not fixed strings but patterns. A path segment written with a leading colon, like /courses/:id, is a placeholder that matches any value, so one route definition serves every course from /courses/1 to /courses/999. Inside the component, useParams() reads the matched value out — const { id } = useParams() — like reaching into a labelled mail slot and pulling out whichever number the URL dropped through. When you need to navigate in code rather than from a click, for instance after saving a form, useNavigate() does it.

Finally, an important habit: some state belongs in the URL, not in useState. Filters, search terms and pagination are the classic cases. If a user filters the catalogue to ?category=Frontend and that lives only in component state, the view vanishes on refresh and cannot be shared. Put it in the URL with useSearchParams and it becomes a shareable ticket — bookmark it, send it to a colleague, press the back button, refresh the page, and the exact same view returns every time. The rule of thumb is: if a view should be reproducible from its link alone, its state belongs in the URL.

- A layout route renders shared chrome once; <Outlet/> is where children appear.
- A :param matches any value; useParams() reads it inside the component.
- useNavigate() moves programmatically, e.g. after a successful submit.
- Put shareable view state (filters, search) in the URL with useSearchParams.

```bash
<Route path='/courses/:id' element={<Course />} />

function Course() {
  const { id } = useParams()
  return <h1>Course {id}</h1>
}
```


### Deep Dive — Protected routes, and why a client guard is not security

Some pages should only render for a signed-in user — a private dashboard, an account page. A protected route wraps such a page and redirects everyone else to the login screen. The subtle part is timing. When your app first loads, the authentication session resolves asynchronously: for a brief moment you do not yet know whether anyone is signed in. If your guard treats that unknown moment as 'not signed in' and redirects, then a genuinely signed-in user gets bounced to /login on every single refresh, because the redirect fires before the session has loaded. It is checking a wristband in the dark and ejecting your own paying guest. The fix is to guard on the loading state first: while loading, render a spinner and redirect nobody; only once loading is false do you decide between rendering the page and navigating to login.

The most important idea in the whole topic, though, is that a client-side guard is user experience, not security. Hiding a dashboard link from signed-out users and redirecting them away from a route makes the app pleasant and coherent — but it protects nothing, because all of that code runs on the user's own machine. Anyone can open dev tools, edit the JavaScript, or call your API directly, stepping straight over the velvet rope. Real protection lives on the server, and for this app that means the GRANTs and Row Level Security from Topic 5, where Postgres itself decides — from the verified JWT — exactly which rows each user may read and write. Design so that even if the client guard is completely bypassed, the server exposes nothing it would not already allow. The client makes the app nice to use; the server is what makes it safe.

- A protected route renders only for signed-in users and redirects the rest.
- The session loads asynchronously — guard on loading before you redirect.
- Skip that check and real users get bounced to login on every refresh.
- A client guard is UX only; server-side RLS is what actually protects the data.

```bash
function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <Spinner />
  return user ? children : <Navigate to='/login' />
}
```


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


### Lab 6.6 — Mini-Capstone — Add Course Reviews, On Your Own

Objective: extend the deployed app with a new full-stack feature, mostly by vibe-coding it yourself.

Goal: With the app built and live, you add one brand-new end-to-end feature — course reviews and star ratings — mostly on your own. You write the prompts, read the generated code against everything this course taught you, correct it, and redeploy. This is the exam of the whole course: a new Neon table with its own RLS, a controlled form, a derived average, and a git push that puts it in production.

**What you'll build**

A reviews feature on the course detail page: a public list of star-rated reviews, a form only signed-in users see, a live average rating, and one-review-per-user enforced by the database — all deployed   (Tech & files: Neon (a new reviews table + GRANTs + RLS), a custom hook, controlled forms, derived state, Vercel redeploy.)

**Step-by-step**

1. Add the reviews table to neon/schema.sql and run it — mirror the enrollments RLS pattern

   ```bash
   create table public.reviews (
  id bigint generated always as identity primary key,
  user_id text not null default auth.user_id(),
  course_id bigint not null references public.courses(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  body text not null,
  unique (user_id, course_id)
);
   ```

2. Grant and protect it — public read, owner-only writes

   ```bash
   grant select on public.reviews to anonymous, authenticated;
grant insert, update, delete on public.reviews to authenticated;
alter table public.reviews enable row level security;
create policy "public read" on public.reviews for select using (true);
create policy "own writes" on public.reviews for insert to authenticated
  with check ((select auth.user_id()) = user_id);
   ```

3. Prompt for the data hook — useReviews(courseId) returning list, average, submit, remove

   ```bash
   // Vibe prompt: 'Write src/hooks/useReviews.js like useEnrollments:
// read reviews for a course_id (public), let a signed-in user submit and
// delete THEIR review, handle the 23505 unique violation, and derive the
// average and count at render — never store them.'
   ```

4. Read what the AI wrote — does it check error, handle 23505, and DERIVE the average?

   ```bash
   const average = count
  ? reviews.reduce((s, r) => s + r.rating, 0) / count
  : null   // derived at render, not stored
   ```

5. Build the star rating as real buttons (accessible), and a controlled review form

   ```bash
   <button type="button" onClick={() => onChange(n)}
  aria-label={`Rate ${n} stars`}>★</button>
   ```

6. Gate writing behind auth; show everyone the list

   ```bash
   {user ? <ReviewForm existing={myReview} onSubmit={submit} />
      : <Link to="/login">Sign in to review</Link>}
   ```

7. Commit and push — Vercel redeploys automatically and your feature goes live

   ```bash
   git add -A && git commit -m 'feat: course reviews' && git push
   ```


**Test it**

Signed out you can read reviews but not write; signed in you can post exactly one review, edit it, and delete it; the average updates live; a second account cannot delete your review (RLS); and after git push the feature is live on your Vercel URL.

**Watch out for**

This is the mini-capstone — you drive it, mostly by prompting. The traps are the ones the course already taught: derive the average at render (never store it), handle the 23505 unique-violation, never send `user_id` (the column defaults to `auth.user_id()`), gate writing behind auth, and remember that RLS — not a client check — is what stops one user editing another's review. Finish by pushing so Vercel redeploys.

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
