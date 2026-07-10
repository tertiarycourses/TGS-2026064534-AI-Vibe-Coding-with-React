# Lab 3.2 — Components and Props

> **Topic 3** · ~50 min · Builds on Lab 3.1

### 📖 The build so far
By the end of the last lab, SkillForge's landing page was one big file and you understood how JSX renders. **In this lab you add:** structure — you split the monolith into real component files (`Navbar`, `Hero`, `CourseCard`, `Footer`) and make `CourseCard` accept a single `course` object as a prop. By the end you'll have a properly componentised SkillForge.

## What you will build

You will break the vibe-coded monolith apart. Right now the landing page is one giant
`App.jsx` with `Navbar`, `Hero`, `CourseGrid` and `Footer` all defined inline, and
`CourseCard` takes nine separate props. You will extract each piece into its own file,
add a reusable `Section` layout component that uses the `children` prop, and — the key
refactor — change `CourseCard` to take a **single `course` object** instead of nine flat
props. When you are done, `App.jsx` reads like a table of contents.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Component | A function that returns JSX and can be reused like a tag |
| Default export | `export default function Foo()` — the file's one main thing |
| Named export | `export function bar()` — for utilities/hooks; import with `{ }` |
| Props | Read-only inputs a parent passes down to a child |
| One-way data flow | Data flows parent → child, never back up by mutation |
| Destructuring props | `function CourseCard({ course })` pulls fields straight out |
| Default parameter | `function Section({ title = 'Untitled' })` gives a prop a fallback |
| `children` | The special prop holding whatever you nest inside a component |
| Composition | Build UIs by nesting components, not by adding more config props |

## Before you start

Continue from the app you have. Copy this lab's snapshot over `src/`:

```bash
cp -R labs/topic-3-core-react-concepts/lab-3.2-components-and-props/src/. skillforge/src/
```

This replaces `src/App.jsx` and adds six files under `src/components/`:
`Navbar.jsx`, `Hero.jsx`, `Footer.jsx`, `Section.jsx`, `CourseGrid.jsx`, `CourseCard.jsx`.
Run `npm run dev` — the page should look like the SkillForge landing page with six
course cards.

---

## Step 1 — Extract the layout pieces

`Navbar`, `Hero` and `Footer` each become their own file with a default export:

```jsx
// src/components/Hero.jsx
export default function Hero() {
  return (
    <header className="container" id="top">
      <h1>Level up your dev skills</h1>
      {/* ... */}
    </header>
  )
}
```

Each is a function that takes no props and returns a chunk of the page. Nothing clever —
just a named box you can move around and reuse.

## Step 2 — Build `Section`, a component with `children`

`Section` is a *layout* component. It does not know what a course is; it only knows how to
frame a titled block of content:

```jsx
export default function Section({ title, subtitle, children }) {
  return (
    <section className="container" id="catalogue">
      <h2>{title}</h2>
      {subtitle && <p className="muted">{subtitle}</p>}
      {children}
    </section>
  )
}
```

`children` is a special prop: it is whatever you put *between* the opening and closing
tags when you use the component. So `<Section title="..."><CourseGrid /></Section>` passes
`<CourseGrid />` in as `children`, and it renders where `{children}` sits.

## Step 3 — Refactor `CourseCard` to one object prop

This is the important change. Before, the card was called like this:

```jsx
<CourseCard emoji="⚛️" title="React Fundamentals" category="Frontend" level="Beginner"
  price={480} hours={16} rating={4.8} seats={12} summary="..." />
```

Nine props to line up perfectly, per card, six times. Now the component takes one object:

```jsx
export default function CourseCard({ course }) {
  const { emoji, title, category, level, price, hours, rating, summary } = course
  // ...
}
```

and you call it with `<CourseCard course={{ id: 1, emoji: '⚛️', title: '...' /* ... */ }} />`.

## Step 4 — Compose everything in `App.jsx`

```jsx
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Section title="Course catalogue" subtitle="Six courses to take you from your first component to full-stack.">
        <CourseGrid />
      </Section>
      <Footer />
    </>
  )
}
```

`App` no longer contains any markup detail. It *composes* named components. That is the
goal of this lab.

---

## 🎤 Vibe prompt

```text
Refactor my monolithic src/App.jsx into components. Create these files under
src/components/, each a default export, using only the existing CSS classes (.container
.card .grid .row .badge .muted):

- Navbar.jsx: brand on the left, nav links + a "Sign in" button on the right.
- Hero.jsx: a headline, a muted paragraph, and two buttons.
- Footer.jsx: a copyright line with the current year via new Date().getFullYear().
- Section.jsx: a layout component with props { title, subtitle, children } that renders
  an <h2>, an optional subtitle, and then {children}.
- CourseGrid.jsx: renders six <CourseCard> inside a <div className="grid">.
- CourseCard.jsx: IMPORTANT — it must take a SINGLE prop `course` (an object) and
  destructure { emoji, title, category, level, price, hours, rating, summary } from it,
  NOT nine separate props.

Then rewrite src/App.jsx to import and compose Navbar, Hero, Section (wrapping CourseGrid)
and Footer. No TypeScript, 2-space indent, single quotes, no semicolons.
```

## 🔍 Read what the AI wrote

- **Did it actually collapse to one `course` prop?** Agents love to keep the nine flat
  props because that is what the old code had. Confirm the signature is
  `function CourseCard({ course })` and that `App`/`CourseGrid` pass `course={{...}}`.
- **Did it mutate a prop?** Look for anything like `course.title = ...` or
  `props.title += ...` inside a component. Props are **read-only**. Mutating them is a
  bug even when it appears to work.
- **Default export vs named export.** Each component should be a single `export default`.
  If the agent wrote `export function Hero()` (named) but the import is
  `import Hero from './Hero'` (default), the import resolves to `undefined` and the app
  renders nothing. The two must match.
- **Did it invent new CSS?** The prompt says reuse the existing classes. If it produced a
  new stylesheet or Tailwind classes, that will not match the design tokens. Steer it back
  to `.card`, `.grid`, `.badge`, etc.
- **Is `children` actually used?** A tell-tale AI mistake is to give `Section` a `content`
  prop instead of using `children`, or to forget to render `{children}` at all — in which
  case the course grid disappears.

## 🧠 Why it works

A **component is just a function**. It takes inputs and returns a description of UI. When
you write `<Hero />`, React calls `Hero()` and splices the returned tree into the page.
Because it is a plain function, you get all the benefits of functions for free: you can
name it, reuse it, move it to its own file, and reason about it in isolation. Splitting the
monolith is not busywork — a 300-line `App.jsx` forces you to hold the whole page in your
head at once, while `Navbar`, `Hero`, `Section`, `CourseGrid`, `Footer` each fit on a
screen and can be understood alone. This is the number-one thing AI agents get *lazy*
about: they will happily generate one enormous component because it technically runs. Your
job in the read-and-correct loop is to insist on the split.

**Props are the inputs to that function, and they flow one way: parent → child.** The
parent decides what a child receives; the child reads those values but must never write
back to them. This is **one-way data flow**, and it is what makes a React app traceable:
to find out why a card shows "$480", you look at whoever rendered `<CourseCard>` and passed
that value in — you never have to wonder whether the card changed it. Concretely, props are
**read-only**. Doing `course.price = 0` inside `CourseCard` is a bug: you would be mutating
an object that belongs to the parent, and React does not expect the change, so the UI and
the data drift apart. If a child needs to influence the parent, the parent passes down a
*function* (you will do exactly this in Lab 3.4 with `onChange`) — the child calls it, and
the parent decides what to do. Data down, events up.

Why refactor `CourseCard` from nine props to one `course` object? Three reasons. First,
**less to thread**: passing nine attributes through every call site is nine chances to
misspell one or swap two numbers. Second, **the shape becomes meaningful**: `course` is a
*thing* in your domain, and `{ id, title, price, ... }` is that thing's structure — the
code now mirrors the concept. Third, and most important for this course, **it matches the
database**: in Topic 5 you will fetch rows from a Neon Postgres `courses` table, and each row
arrives as exactly this object. Because `CourseCard` already speaks "course object," you
will drop the live data in without touching the component at all. Designing your prop
shapes to match your data shapes is what lets the later topics slot together.

Finally, `Section` demonstrates **composition over configuration**. A tempting alternative
design is to give `Section` a hundred props — `showGrid`, `gridColumns`, `cardStyle` — to
control everything it might contain. That path leads to an unmaintainable component with
a giant prop list. Instead, `Section` accepts `children` and simply renders whatever you
nest inside it. It stays tiny and generic; the caller composes the specific content. Most
good React APIs prefer `children` (composition) over an ever-growing bag of config props.

`children` and named props are not either/or — a well-designed component usually takes both. A
reusable `Button` is the classic example: its label is whatever you nest inside it, while its
behaviour and styling arrive as ordinary props.

```jsx
function Button({ children, onClick, variant = 'primary', disabled = false }) {
  return (
    <button className={variant} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
// <Button variant="secondary" onClick={enroll}>Add to cart</Button>
```

The `{children}` slot makes it flexible about *content*; the `onClick`, `variant` and `disabled`
props keep it configurable about *behaviour*. That is the same shape as `Section` (a `title` prop
plus `children`), and it is how you build every small UI primitive: name the handful of things that
vary, and let `children` absorb the rest. Notice that `onClick` here is a **function passed down as a
prop** — the "events up" half of one-way data flow, which Lab 3.4 leans on to send a child's changes
back to its parent.

### Props vs state (a preview)

You will meet **state** in Topic 4, but it helps to see the contrast now:

| | Props | State |
|---|---|---|
| Who owns it | The **parent** passes it in | The component **owns** it internally |
| Can the component change it | No — **read-only** | Yes — via a setter like `setCount` |
| Direction | Flows **down** (parent → child) | Lives **inside** one component |
| Changing it re-renders | The parent re-renders and passes new props | Calling the setter re-renders this component |
| Example | `course`, `title`, `onChange` | `count`, `query`, `isOpen` |

For now, everything on the page is driven by props. That is fine — the catalogue is still
static. Topic 4 adds the state that makes it interactive.

## ✅ Check your work

- [ ] `src/components/` contains `Navbar.jsx`, `Hero.jsx`, `Footer.jsx`, `Section.jsx`,
      `CourseGrid.jsx`, `CourseCard.jsx`, each a default export.
- [ ] `CourseCard`'s signature is `function CourseCard({ course })` — one prop.
- [ ] `App.jsx` imports and composes the five components and contains no course markup.
- [ ] The page renders a navbar, a hero, a titled section, six course cards, and a footer.
- [ ] The footer year is the current year (proof that `{new Date().getFullYear()}` runs).
- [ ] Nothing in any component assigns to a prop (no `course.x = ...`).

## 🛠 Your turn

1. Add an optional `align` prop to `Section` with a default parameter
   (`function Section({ title, align = 'left', children })`) and use it to set
   `textAlign`. Confirm that omitting the prop falls back to `'left'`.
2. Give `Hero` a `ctaLabel` prop (default `'Browse catalogue'`) and render it on the
   primary button. Now the same `Hero` component could headline different pages.
3. Split the meta line (`{level} · {hours}h · ★ {rating}`) out of `CourseCard` into a
   small `CourseMeta` component that takes `{ course }`. Notice you can pass the whole
   object straight down.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `Element type is invalid: expected a string ... but got: undefined` | Import/export mismatch (named vs default) | If the file has `export default function Hero`, import it as `import Hero from './Hero'` (no braces) |
| The course grid is blank inside `Section` | `Section` forgot to render `{children}`, or used a `content` prop instead | Add `{children}` to `Section`'s JSX and pass content between the tags |
| `Cannot destructure property 'emoji' of 'course' as it is undefined` | `<CourseCard />` was rendered without a `course` prop | Always pass `course={{...}}`; or add a default like `{ course = {} }` while debugging |
| Card shows nine `undefined`s | Still passing flat props (`title=...`) to the new object-based `CourseCard` | Wrap the fields in one object: `course={{ title: '...', ... }}` |
| Console warning about a duplicate `key` (later) | Not relevant yet — appears in Lab 3.3 when you `.map()` | Handled in the next lab |

---
### ✅ SkillForge after this lab
SkillForge is split into reusable component files, with `CourseCard` driven by a single `course` prop.
