# Lab 1.3 — Vibe-Code the SkillForge Landing Page

> **Topic 1** · ~50 min · Builds on Lab 1.2

### 📖 The build so far
By the end of the last lab, SkillForge could render a single `CourseCard`. **In this lab you add:** the rest of the landing page around it — a navbar, a hero, a grid of six hand-written course cards and a footer. By the end you'll have a complete SkillForge landing page in one file.

## What you will build

The full SkillForge Academy landing page: a **Navbar**, a **Hero** banner, a
**CourseGrid** showing six course cards, and a **Footer** — a real, presentable
page you could show someone. You will vibe-code it as one monolithic `App.jsx`
with the six cards written out by hand. That is deliberate: it works today, and
Topic 3 turns this exact code into clean, reusable components.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Composition | Building a page by nesting small components inside a bigger one. |
| Multiple components per file | Several function components can live in one file (fine for now, not forever). |
| Fragment `<>…</>` | An invisible wrapper that lets `App` return several siblings with no extra `<div>`. |
| Layout classes | `.container`, `.grid`, `.card`, `.badge` from `index.css` arrange the page. |
| Reuse vs. repetition | The same `<CourseCard>` used six times — working code that is begging to be refactored. |

## Before you start

You need Lab 1.2's `CourseCard` component working. This lab keeps that component
(unchanged) and rewrites `App.jsx` into the full page. Copy this lab's `src/`
over your app's `src/`:

```bash
# from the skillforge/ folder
cp -R ../labs/topic-1-vibe-coding/lab-1.3-landing-page/src/. src/
```

This replaces `src/App.jsx` and refreshes `src/components/CourseCard.jsx`. It does
not touch `index.css`.

---

## Step 1 — Sketch the page as four sections

A landing page is just a stack of sections. You will define four small
components — `Navbar`, `Hero`, `CourseGrid`, `Footer` — **all inside `App.jsx`**,
and have `App` render them in order. Defining them in one file is not best
practice, but it keeps everything in view while you learn composition.

## Step 2 — Build the pieces

Each section is a function returning JSX. `Navbar` and `Footer` use the `.row` and
`.container` helpers; `Hero` is a centred banner with a call-to-action button:

```jsx
function Hero() {
  return (
    <header className="container" style={{ textAlign: 'center' }}>
      <h1>Level up your dev skills</h1>
      <p className="muted">
        Hands-on courses in React, backend and AI — taught the way you actually
        learn: by building.
      </p>
      <button>Browse courses</button>
    </header>
  )
}
```

## Step 3 — Build the CourseGrid with six cards

`CourseGrid` wraps six `<CourseCard>` elements in a `.grid` container. Each card
gets its data as **hardcoded literal props** — you type all nine props, six times:

```jsx
function CourseGrid() {
  return (
    <section id="courses" className="container">
      <h2>Popular courses</h2>
      <div className="grid">
        <CourseCard emoji="⚛️" title="React Fundamentals" category="Frontend" level="Beginner" price={480} hours={16} rating={4.8} seats={12} summary="Components, props and state — the three ideas the whole library is built on." />
        {/* …five more cards, each with every prop written out by hand… */}
      </div>
    </section>
  )
}
```

See this lab's `src/App.jsx` for all six cards in full.

## Step 4 — Assemble the app

`App` returns the four sections in a fragment so there is no needless wrapper
`<div>`:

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

Save and open the browser — the full landing page renders, six cards in a
responsive grid that reflows as you resize the window.

---

## 🎤 Vibe prompt

Paste this into your AI agent from inside the `skillforge` folder:

```text
Rewrite src/App.jsx into the SkillForge Academy landing page. Keep the existing
src/components/CourseCard.jsx component and import it.

In App.jsx, define four function components in this same file:
- Navbar: an app title "🎓 SkillForge Academy" on the left and a few links plus a
  "Sign in" button on the right. Use the .row helper class.
- Hero: a centred <header> with an <h1> headline, a muted paragraph, and a
  "Browse courses" button.
- CourseGrid: a <section> with an <h2> and a div.grid containing SIX <CourseCard>
  elements. Write each card out explicitly with hardcoded literal props (emoji,
  title, category, level, price, hours, rating, seats, summary). Use these six
  courses: React Fundamentals (⚛️, Frontend, Beginner, 480, 16h, 4.8, 12 seats),
  Mastering React Hooks (🪝, Frontend, Intermediate, 620, 16h, 4.9, 8),
  Full Stack with Neon (🗄️, Backend, Intermediate, 750, 24h, 4.7, 15),
  Vibe Coding with AI (🤖, AI, Beginner, 390, 8h, 5.0, 20),
  React Router In Depth (🧭, Frontend, Intermediate, 520, 12h, 4.6, 10),
  Testing React Apps (🧪, Quality, Advanced, 690, 16h, 4.5, 6).
- Footer: a centred, muted copyright line.

App returns <Navbar/>, <Hero/>, <CourseGrid/>, <Footer/> inside a fragment.
Use only existing index.css classes (.container, .grid, .card, .badge, .muted, .row).
Do NOT use a .map() loop, do NOT import a data file, and do NOT use any hook —
write the six cards out by hand for now.
```

## 🔍 Read what the AI wrote

The agent will produce **working but repetitive** code — and that is exactly the
point of this lab. Recognising the smell is the skill; resist the urge to fix it
yet.

- **Six near-identical cards is intentional here.** You will notice the six
  `<CourseCard>` lines differ only in their prop values. That repetition is real
  and it is a code smell — but do **not** refactor it now. Topic 3.3 replaces all
  six with a single `.map()` over the shared course data, and doing it by hand
  first is what makes that lesson land. Leave it repetitive.
- **Everything-in-one-file is also intentional.** `Navbar`, `Hero`, `CourseGrid`
  and `Footer` all sitting in `App.jsx` is fine for a first draft but won't scale.
  Topic 3.2 moves each into its own file. Notice how big `App.jsx` is getting —
  that feeling is the motivation for the refactor.
- **Did it stay off `.map()` and off the data file?** For this lab the cards must
  be hardcoded literals. If the agent "helpfully" imported `courses.js` and
  looped, it jumped ahead of the syllabus — revert it to six explicit cards so the
  Topic 3 progression works.
- **Check the fragment.** `App` should return the four sections wrapped in `<>…</>`,
  not an extra `<div>`. If the agent added a wrapper `<div>`, it's harmless but
  unnecessary; a fragment adds no node to the DOM.
- **Data must match the catalogue.** The six courses, prices and ratings should
  match the values above (they mirror the real SkillForge catalogue). An agent may
  invent plausible-but-wrong numbers — verify each card against the prompt.
- **Only existing classes.** No new stylesheet, no invented class names — just
  `.container`, `.grid`, `.card`, `.badge`, `.muted`, `.row`.

## 🧠 Why it works

**Composition: pages are trees of components.** `App` does not draw anything
itself — it returns four other components, and each of those returns more markup,
some of which (`CourseGrid`) returns yet more components (`CourseCard`). React
walks this tree from the top: it calls `App`, sees `<Hero/>`, calls `Hero`, and so
on down to the leaf `<article>` and `<h3>` tags, assembling the final HTML. This is
the mental model that makes React scale — you never build one giant blob of
markup; you build small, named pieces and nest them. A "page" is simply the
component at the top of the tree.

**Why `App` returns a fragment.** A component must return a single root element,
but the landing page is four siblings — navbar, hero, grid, footer — with no
natural wrapper. You *could* wrap them in a `<div>`, but that adds a meaningless
node to the page. A **fragment**, written `<>…</>`, groups siblings for React's
sake while rendering nothing itself. Use it whenever you need to return several
elements but don't want an extra box in the DOM.

**Reuse is the payoff of components — repetition is the warning sign.** Look at
`CourseGrid`: one `CourseCard` component, used six times with different props.
That is reuse working exactly as intended — you wrote the card's markup once in
Lab 1.2 and now you get six cards for free. But notice the *other* thing: you
typed the `<CourseCard … />` line out six times, changing only the values. When
you find yourself copy-pasting structure and editing only the data, the code is
telling you the data should live in a list and the structure should be written
once. That is precisely what Topic 3 does — it moves the six courses into
`data/courses.js` and renders them with `courses.map(course => <CourseCard … />)`,
so adding a seventh course becomes a data change, not a copy-paste. Today you feel
the pain on purpose; later you earn the fix. Working code first, clean code next —
that ordering is itself a vibe-coding lesson: get it running, read it honestly,
then improve it.

## ✅ Check your work

- [ ] The page shows a navbar, a hero with a headline and button, a grid of six cards, and a footer.
- [ ] All six courses appear with the correct titles, prices and ratings from the catalogue.
- [ ] The grid reflows into fewer columns as you narrow the browser window.
- [ ] `App.jsx` defines `Navbar`, `Hero`, `CourseGrid` and `Footer`, and `App` returns them in a fragment.
- [ ] The six cards are written out by hand — no `.map()`, no imported data file, no hooks.
- [ ] The browser console shows no warnings or errors.

## 🛠 Your turn

1. Add a seventh course card by copy-pasting a `<CourseCard>` line and changing
   the props. Count how many edits that took — remember the number when you reach
   Topic 3.3.
2. Give the `Navbar` links real anchors: make "Courses" scroll to the grid by
   pointing `href="#courses"` at the `id="courses"` section (already present).

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `Adjacent JSX elements must be wrapped in an enclosing tag` | `App` returns four siblings with no wrapper. | Wrap them in a fragment `<>…</>`. |
| Only one card, or cards overlap | The six `<CourseCard>` elements aren't all inside the `.grid` div, or `.grid` is missing. | Put all six cards inside one `<div className="grid">`. |
| A card is blank or shows `undefined` | A prop was misspelled or omitted on that card. | Compare that card's props against the working ones; every card needs all nine. |
| `CourseCard is not defined` | Missing import at the top of `App.jsx`. | Add `import CourseCard from './components/CourseCard'`. |
| The page has no styling | `index.css` isn't imported (it's imported in `main.jsx`) or class names are misspelled. | Keep `import './index.css'` in `main.jsx`; use the exact class names from `index.css`. |
| Two components with the same name error | The agent redefined `CourseCard` inside `App.jsx` as well as importing it. | Keep `CourseCard` only in its own file; import it once. |

---
### ✅ SkillForge after this lab
A full SkillForge landing page — navbar, hero, six course cards and footer — renders as a single page.
