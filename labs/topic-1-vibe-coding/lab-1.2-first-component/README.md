# Lab 1.2 — Vibe-Code Your First Component

> **Topic 1** · ~45 min · Builds on Lab 1.1

### 📖 The build so far
By the end of the last lab, SkillForge was a running Vite dev server showing a single heading. **In this lab you add:** your first real React component — a `CourseCard` that displays one course's title, level, seats and price. By the end you'll have one hand-built card rendering on the page.

## What you will build

Your first real React component: a `CourseCard` that displays one course from the
SkillForge catalogue — emoji, title, category badge, level, summary, price, hours,
rating and seats — styled with the design classes already in `index.css`. You will
then render that card from `App.jsx`. One card, hardcoded, done properly.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Component | A JavaScript function that returns JSX (a chunk of UI). |
| JSX | HTML-like syntax you write inside JavaScript; it compiles to function calls. |
| `className` | JSX's name for the HTML `class` attribute (`class` is a reserved word in JS). |
| Single root element | Everything a component returns must sit under exactly one parent tag. |
| `{ }` in JSX | Curly braces drop a JavaScript **expression** into the markup. |
| Props | The inputs to a component — passed like HTML attributes, received as a function argument. |
| Destructuring | Pulling `{ title, price }` straight out of the props object into local variables. |

## Before you start

You need the running `skillforge` app from Lab 1.1. Confirm `npm run dev` still
serves it. This lab adds two files. Copy this lab's `src/` over your app's `src/`:

```bash
# from the skillforge/ folder
cp -R ../labs/topic-1-vibe-coding/lab-1.2-first-component/src/. src/
```

(Adjust the path to wherever you keep the `labs/` folder.) This creates
`src/components/CourseCard.jsx` and replaces `src/App.jsx`. It does **not** touch
`src/index.css` — you keep the shared styles from the course.

---

## Step 1 — Create the component file

Make a `src/components/` folder and add `CourseCard.jsx` inside it. Grouping
components in their own folder keeps `src/` tidy as the app grows.

## Step 2 — Write the component

`CourseCard` is a function that takes its data as **props** and returns JSX. It
uses the shared `.card`, `.badge` and `.muted` classes so it looks right without
any new CSS:

```jsx
export default function CourseCard({
  emoji,
  title,
  category,
  level,
  price,
  hours,
  rating,
  seats,
  summary,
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

      <p className="muted">
        ⭐ {rating} · {seats} seats left
      </p>
    </article>
  )
}
```

## Step 3 — Render it from App.jsx

A component that nobody uses shows nothing. In `App.jsx`, import `CourseCard` and
place one on the page, passing each field as a prop:

```jsx
import CourseCard from './components/CourseCard'

export default function App() {
  return (
    <div className="container">
      <h1>SkillForge Academy</h1>
      <p className="muted">Your very first React component.</p>

      <CourseCard
        emoji="⚛️"
        title="React Fundamentals"
        category="Frontend"
        level="Beginner"
        price={480}
        hours={16}
        rating={4.8}
        seats={12}
        summary="Components, props and state — the three ideas the whole library is built on."
      />
    </div>
  )
}
```

Save and check the browser — one styled course card appears.

---

## 🎤 Vibe prompt

Instead of typing the component yourself, let the agent draft it. Paste this into
Claude Code (or Cursor / Copilot) from inside the `skillforge` folder:

```text
Create a React component at src/components/CourseCard.jsx for the SkillForge app.

- It is a function component with a default export.
- It receives these props by destructuring them from the props object:
  emoji, title, category, level, price, hours, rating, seats, summary.
  Keep them as a FLAT prop list — do NOT wrap them in a single `course` object.
- Return one root <article className="card"> and use ONLY existing CSS classes
  from index.css: "card", "badge", "muted", "row". Do not invent new classes and
  do not add a stylesheet.
- Show: the emoji large, the category in a .badge, the title as an <h3>, the
  level and summary, "SGD {price}", "{hours} hours", and a line with the rating
  (a star) and "{seats} seats left".

Then update src/App.jsx to import CourseCard and render ONE card with the
React Fundamentals course: emoji "⚛️", category "Frontend", level "Beginner",
price 480, hours 16, rating 4.8, seats 12, summary
"Components, props and state — the three ideas the whole library is built on."

Do not use useState or any hook. Do not import a data file.
```

## 🔍 Read what the AI wrote

Do not accept the code just because the card renders. Check these specific things —
they are where agents slip up:

- **`className`, never `class`.** Every styling attribute must be `className`.
  If the agent wrote `class="card"`, React will warn in the console and the class
  may not apply. This is the single most common JSX mistake.
- **Exactly one root element.** The `return` must wrap everything in one tag
  (here, `<article>`). If the agent returned two sibling tags with no parent, it
  won't compile — a fragment `<>…</>` or a wrapping element is required.
- **Numbers use `{ }`, strings use quotes.** `price={480}` passes the *number*
  480; `price="480"` would pass the *string* "480". Both display the same, but
  the number is correct and matters once you do arithmetic later. Watch for the
  agent quoting numbers.
- **Props destructured, not a `course` object.** Confirm the signature is
  `CourseCard({ emoji, title, … })`, not `CourseCard({ course })`. The flat prop
  list is deliberate — Topic 3.2 will refactor it to a single object as a
  teaching moment, so keep it flat now.
- **Only existing classes.** The agent should reuse `.card`, `.badge`, `.muted`,
  `.row` from `index.css`. If it added a `<style>` block or a new `.css` file,
  delete it — the design system is already provided.
- **`style={{ … }}` is double-braced.** Inline styles take an object, so it is
  `style={{ fontSize: '2rem' }}` — outer braces = "JS expression", inner braces =
  "an object". A single brace is an error.

## 🧠 Why it works

**A component is just a function.** `CourseCard` is an ordinary JavaScript
function whose job is to return a description of some UI. React calls your
function, takes what it returns, and turns it into real DOM nodes. That is the
whole idea: your interface is built out of functions that return markup, and you
compose them like Lego. The name must start with a **capital letter** —
`CourseCard`, not `courseCard` — because React uses the capital to tell your
components apart from built-in HTML tags like `<article>`.

**JSX is HTML-flavoured JavaScript.** The stuff inside `return ( … )` looks like
HTML but it is not — it is JSX, which Vite compiles into plain function calls
before the browser sees it. Because it is really JavaScript, a few HTML habits
change:

- The attribute is `className`, not `class`, because `class` is a reserved word
  in JavaScript. Similarly `for` becomes `htmlFor`, and multi-word attributes are
  camelCase (`onClick`, `tabIndex`).
- A component must return a **single root element**. React needs one thing to
  render; if you want siblings with no wrapper, use an empty fragment `<>…</>`.
- To put a value into the markup, wrap a JavaScript **expression** in curly
  braces: `{title}`, `{seats} seats left`, `{rating}`. Anything that produces a
  value works between `{ }` — a variable, a sum, a function call. Statements like
  `if` or `for` do **not** go there; only expressions.

**Props are the component's arguments.** When you write
`<CourseCard title="React Fundamentals" price={480} />`, React collects those
attributes into a single object — `{ title: 'React Fundamentals', price: 480 }` —
and passes it to your function as its first argument (conventionally named
`props`). You could write `function CourseCard(props)` and then use
`props.title`, `props.price`, and so on. Instead we **destructure** in the
parameter list — `function CourseCard({ title, price, … })` — which pulls each
field into its own local variable in one line. Same data, less noise. Props flow
**one way**: the parent (`App`) decides the values and the child (`CourseCard`)
displays them. A child never edits its own props; it just receives and renders
them. That one-way flow is what makes React apps predictable — to change what a
card shows, you change what the parent passes in.

## ✅ Check your work

- [ ] `src/components/CourseCard.jsx` exists and default-exports a `CourseCard` function.
- [ ] The browser shows one card with emoji, a "Frontend" badge, title, level, summary, "SGD 480", "16 hours", "4.8" and "12 seats left".
- [ ] The component uses `className` everywhere (no `class`), and the browser console shows no warnings.
- [ ] `CourseCard`'s props are a flat list `{ emoji, title, category, level, price, hours, rating, seats, summary }` — not a single `course` object.
- [ ] No new CSS file or `<style>` block was added; only `index.css` classes are used.

## 🛠 Your turn

1. Add a **"Enroll"** `<button>` to the bottom of the card. It doesn't have to do
   anything yet — just make it appear and pick up the shared button styling.
2. Show the price with cents, e.g. `SGD 480.00`. Try
   `{price.toFixed(2)}` inside the braces and notice that real JavaScript runs there.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `Adjacent JSX elements must be wrapped in an enclosing tag` | The component returns two or more siblings with no parent. | Wrap them in one element or a fragment `<>…</>`. |
| Warning: `Invalid DOM property 'class'. Did you mean 'className'?` | Used `class` instead of `className`. | Rename every `class` attribute to `className`. |
| Card shows the word `[object Object]` | Put an object between `{ }`, e.g. `{course}`. | Render a field, e.g. `{course.title}`, or pass flat props. |
| `CourseCard is not defined` | Forgot to import it in `App.jsx`. | Add `import CourseCard from './components/CourseCard'`. |
| Nothing renders / blank card | Component name is lowercase, so React treats `<courseCard>` as an unknown HTML tag. | Capitalise the component and the tag: `CourseCard`. |
| `style` throws "objects are not valid as a React child" or won't apply | Wrote `style={{...}}` wrong or passed a string. | Inline styles need an object: `style={{ fontSize: '2rem' }}`. |

---
### ✅ SkillForge after this lab
A reusable `CourseCard` component renders one course’s details on the page.
