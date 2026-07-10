# Lab 3.1 — JSX and the Virtual DOM

> **Topic 3** · ~35 min · Builds on Topic 2 (the deployed landing page)

### 📖 The build so far
By the end of the last lab, SkillForge was a deployed landing page you built by prompting. **In this lab you add:** the understanding beneath it — how JSX compiles to `React.createElement` calls and how the Virtual DOM reconciles changes, explored with a small live demo component. By the end you'll have a clear mental model of how your JSX becomes real DOM.

## What you will build

A single teaching component, `DomVsReact`, with two side-by-side counters. The left
panel increments a number the old-fashioned way — by reaching into the page and
overwriting a DOM node by hand. The right panel does the same thing with React state.
Same feature, two completely different philosophies. You will render it on its own so
you can study one idea without the rest of the app in the way.

## Concepts you will meet

| Concept | In one line |
|---|---|
| JSX | HTML-looking syntax that compiles to plain JavaScript function calls |
| `jsx()` calls | What JSX actually becomes — objects, not HTML strings |
| Virtual DOM | An in-memory JS object tree describing the UI you want |
| Reconciliation | React diffs the new tree against the old and patches only the difference |
| Declarative vs imperative | Describe *what* the UI is, not *how* to mutate it step by step |
| `className` | JSX uses `className`, not `class` (because `class` is a reserved word in JS) |
| Fragments `<>...</>` | Return several elements without adding a wrapper `<div>` |
| `{expression}` | Curly braces embed a JS *expression* (not a statement) into JSX |
| XSS escaping | JSX escapes interpolated text automatically; `dangerouslySetInnerHTML` opts out |

## Before you start

You need the working SkillForge app from Topic 2 (Vite + React 19). From the repo root:

```bash
cd skillforge
npm install   # if you have not already
```

Copy this lab's snapshot over your app's `src/`:

```bash
cp -R labs/topic-3-core-react-concepts/lab-3.1-jsx-and-the-dom/src/. skillforge/src/
```

That drops in a temporary `src/App.jsx` (it renders only `DomVsReact`) and the new
`src/components/DomVsReact.jsx`. Then run `npm run dev` and open the local URL.

> The next lab rebuilds `App.jsx` into the real landing page. This throwaway `App.jsx`
> just lets you look at one component in isolation.

---

## Step 1 — Render one component in isolation

Open `src/App.jsx`. It is deliberately tiny:

```jsx
import DomVsReact from './components/DomVsReact'

export default function App() {
  return (
    <main>
      <DomVsReact />
    </main>
  )
}
```

Notice `<DomVsReact />` — you use your own component with the same angle-bracket syntax
as a built-in tag. That is the whole mental model of React: your UI is a tree of
components, and components are just functions that return description-of-UI (JSX).

## Step 2 — Click both counters and watch them behave identically

Run the app. Click **+1 by hand** and **+1 with state**. Both numbers go up. From the
user's point of view they are the same. The difference is entirely in *how the code
gets there* — and that difference is the reason React exists.

## Step 3 — Read the imperative panel

```jsx
function bump() {
  const node = document.getElementById('imperative-count')
  node.textContent = String(Number(node.textContent) + 1)
}
```

This is vanilla JavaScript. You find a DOM node, read its current text, and write new
text back. There is no `count` variable holding the truth — **the DOM itself is the
storage**. You are giving the browser step-by-step instructions: *how* to update.

## Step 4 — Read the React panel

```jsx
const [count, setCount] = useState(0)
// ...
<button onClick={() => setCount(count + 1)}>+1 with state</button>
// ...
Count: <span>{count}</span>
```

Here there is no `document.getElementById`, no `.textContent`. You change a value
(`count`) and describe what the UI should look like for that value (`{count}`). React
does the DOM surgery for you. You describe *what*, never *how*.

---

## 🎤 Vibe prompt

```text
In my Vite + React 19 app, create src/components/DomVsReact.jsx as a default-exported
function component that teaches the difference between the real DOM and React's virtual
DOM. Render two side-by-side panels using the existing CSS classes (.container, .grid,
.card, .badge, .muted):

1. An "imperative" panel with a <span id="imperative-count">0</span> and a button whose
   onClick reads that node's textContent, adds 1, and writes it back — no React state.
2. A "declarative" panel that uses useState(0) and a button that calls setCount, and
   shows the value with {count}.

Add short captions explaining that the left panel says HOW to update the DOM while the
right panel says WHAT the UI should be. Also give me a temporary src/App.jsx that renders
only <DomVsReact />. No TypeScript, 2-space indent, single quotes, no semicolons.
```

## 🔍 Read what the AI wrote

- **Did it write `className`, not `class`?** In JSX the attribute is `className`. If the
  agent emitted `class="card"`, React 19 will actually warn in the console and may drop
  it. Search the file for ` class=` and fix any it left behind.
- **Is there exactly one root element per return?** Each component returns one tree. This
  file uses a `<section>` wrapper and, inside `App`, a `<main>`. If an agent returns two
  sibling elements with no wrapper, it must use a Fragment `<>...</>` or the file will not
  compile.
- **Did it reach for `innerHTML`?** A common AI shortcut for the imperative panel is
  `node.innerHTML = ...`. Prefer `textContent`: `innerHTML` parses its input as HTML and
  is the classic cross-site-scripting (XSS) hole. Flag it.
- **Did it put a statement inside `{}`?** `{}` in JSX accepts an *expression* (something
  that has a value), not a statement. `{if (x) ...}` is invalid; the ternary
  `{x ? a : b}` is the expression form. Check the captions.
- **Is `useState` imported from `react`?** It should be `import { useState } from 'react'`
  — no default `React` import is needed under React 19's automatic JSX transform.

## 🧠 Why it works

**JSX is not HTML.** It only looks like it. When Vite compiles this file, every tag
becomes a plain JavaScript function call. `<span>{count}</span>` compiles to roughly:

```js
jsx('span', { children: count })
```

That call does not touch the page. It returns an ordinary JavaScript object — something
like `{ type: 'span', props: { children: 0 } }`. Your whole component, when called,
returns a *tree* of these objects. That tree is the **Virtual DOM**: a lightweight,
in-memory description of what you want the screen to look like right now. It is cheap to
create because it is just objects, not real DOM nodes.

Here is the payoff. When state changes — you call `setCount(1)` — React calls your
component again and gets a **new** virtual tree. It then compares (diffs) the new tree
against the previous one, a process called **reconciliation**. It finds the single thing
that changed (the text `0` became `1`) and issues the one minimal real-DOM operation
needed to make the browser match. It does not rebuild the page, and it does not ask you
which node to touch. You described *what* the UI should be for `count === 1`; React
figured out *how* to get there. That is the difference between **declarative** (React)
and **imperative** (the left panel) code.

Why does this matter beyond a counter? Look again at the imperative panel: the current
number lives in a DOM string, and the handler has to know the exact `id` of the node to
update. In a real app with dozens of interdependent values, keeping every DOM node in
sync by hand is where bugs breed — you forget one `getElementById`, or two handlers fight
over the same node. React removes that entire class of bug by making state the single
source of truth and re-deriving the DOM from it every time.

A few syntax rules fall directly out of "JSX is JavaScript." You write `className` instead
of `class` because `class` is a reserved word in JavaScript. A component must return **one
root element**, because a function returns one value; when you genuinely have siblings,
you wrap them in a **Fragment** `<>...</>`, which groups them without adding a real
`<div>` to the page. Curly braces `{}` embed a JavaScript **expression** — a value — which
is why `{count}`, `{price === 0 ? 'Free' : price}`, and `{items.map(...)}` all work, but
`{if (...)}` and `{for (...)}` (statements, not values) do not. And because the text you
interpolate is treated as a *string value*, JSX **escapes it automatically**: if `count`
were the string `<img onerror=alert(1)>`, React would render those characters as visible
text, not as a live tag. That built-in escaping is your default XSS protection. The escape
hatch, `dangerouslySetInnerHTML`, turns it back off and hands raw HTML to the browser —
its scary name is the point. Only reach for it with content you fully trust.

A few more rules fall out of the same "JSX is function calls" idea. **Every attribute is
camelCased**, not just `className`: `onClick`, `tabIndex`, and `htmlFor` (JSX's stand-in for the
HTML `for`, since `for` is a reserved word too). **Tags with no children must self-close** —
`<input />`, `<img />`, `<br />` — because each tag is a function call that has to be closed; a bare
`<input>` is tolerated in HTML but is a syntax error in JSX. And nesting is just nested calls:
`<article><h3>{title}</h3></article>` compiles to roughly `jsx('article', { children: jsx('h3', {
children: title }) })`, and a parent with several children gets a `children` *array*. That is the
whole reason a component returns one root element — one function call returns one object — and it is
why, once you render a *list* of children from an array (Lab 3.3), React needs a `key` to tell those
array entries apart across renders.

## ✅ Check your work

- [ ] Both counters increase by 1 on each click.
- [ ] The left panel uses `document.getElementById(...).textContent`; the right panel
      uses `useState` and `{count}` — no `getElementById` anywhere on the right.
- [ ] There is no ` class=` attribute in the file (only `className`).
- [ ] `App.jsx` renders `<DomVsReact />` and the page shows the two panels side by side.
- [ ] Open DevTools → Elements, click **+1 with state**, and watch React update only the
      one text node (it flashes), not the whole card.

## 🛠 Your turn

1. Add a **Reset** button to each panel. Notice how easy it is on the React side
   (`setCount(0)`) versus the imperative side (you must know the node id again). Which one
   would you trust in a 500-component app?
2. Make the imperative panel lie. Add a second button to the imperative panel that ALSO
   changes `#imperative-count`, then trigger a React re-render of the whole `DomVsReact`
   (e.g. add a `useState` toggle at the top). Observe how the hand-written DOM value can
   drift out of sync — a bug that is impossible on the declarative side.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `Adjacent JSX elements must be wrapped in an enclosing tag` | A component returned two sibling elements | Wrap them in a Fragment `<>...</>` or a single parent element |
| Console warning: `Invalid DOM property 'class'. Did you mean 'className'?` | Used HTML `class` in JSX | Rename every `class=` to `className=` |
| `Cannot read properties of null (reading 'textContent')` | `getElementById` ran before the node existed, or the id is misspelled | Make sure the `id` in the handler exactly matches the `id` on the `<span>` |
| `Unexpected token` around `{if (...)}` | Put a statement inside JSX braces | Use an expression: a ternary `{cond ? a : b}` or compute the value above the `return` |
| The React counter does not update | Read/wrote a plain variable instead of calling `setCount` | Only `setCount(...)` triggers a re-render; a normal `count = count + 1` does nothing visible |
| Console warning: `Invalid DOM property 'for'. Did you mean 'htmlFor'?` | Used the HTML `for` attribute on a `<label>` | Rename `for` to `htmlFor` (as `class` becomes `className`) |
| Parsing error around an `<input>` or `<img>` | An empty (void) element was not self-closed | Self-close it: `<input />`, `<img />`, `<br />` |

---
### ✅ SkillForge after this lab
A small demo component makes JSX-to-DOM and the Virtual DOM visible, grounding the rest of the course.
