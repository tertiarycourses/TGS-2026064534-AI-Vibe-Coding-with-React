# Illustration projects

Four small, standalone React apps that sit alongside the course's main project,
**SkillForge Academy** (which you build across the 24 labs in [`../labs/`](../labs/)).

SkillForge shows you how the pieces of a real application fit together. That is exactly why it is
a poor place to meet any one piece for the first time: a large app teaches architecture, but it
hides the individual idea behind nine other ideas.

Each project below strips everything else away so that **one cluster of concepts has nowhere to
hide**. None of them needs a database, an API key or an account. Clone, install, run — then break
them on purpose.

| Project | Illustrates | Maps to |
|---|---|---|
| [`notes-app/`](notes-app/) — **QuickNotes** | Controlled inputs, one-object forms, lists & keys, effects + cleanup, custom hooks, prop drilling | Topic 3 (Labs 3.3–3.4), Topic 4 (Labs 4.2, 4.5) |
| [`kanban-gantt/`](kanban-gantt/) — **TaskFlow** | `useReducer`, immutable nested updates, the `key={index}` bug (live toggle), `useRef`, derived data | Topic 4 (Labs 4.1–4.4) |
| [`crypto-dash/`](crypto-dash/) — **Crypto Dash** | Loading / error / empty / success, `response.ok`, no-async-effect, `AbortController`, `useFetch` | Topic 5 (Lab 5.1) |
| [`shopping-cart/`](shopping-cart/) — **ShopKart** | Prop drilling → Context, `useReducer`, guard hooks, `useMemo` on the provider value | Topic 4 (Lab 4.4) |

## Run any of them

```bash
cd projects/<name>
npm install
npm run dev
```

Every project is plain **Vite + React 19**, function components and hooks only, plain CSS with the
same design tokens as SkillForge. The only runtime dependencies are `react` and `react-dom` —
the drag-and-drop, the Gantt timeline, the debounce and the fetch layer are all hand-rolled,
because writing them is the teaching value.

`crypto-dash` calls the public CoinGecko API. No key is needed, but the free tier is rate-limited;
if you see the error panel, wait a minute and press **Retry**.

## The two demos worth doing live

**TaskFlow — the `key={index}` bug.** Type a note into a task card, then drag that card to reorder
the column. With `key={task.id}` the note follows its card. Flip the **"Use index as key (broken)"**
toggle, reorder again, and watch the note stay behind on the wrong card. That is React reusing the
wrong DOM node because you told it the row's identity is its position. It is the clearest two-minute
demonstration of `key` in the whole course.

**ShopKart — prop drilling.** Read `App.jsx` and follow `addToCart` down through `ProductList` →
`ProductCard` → `AddToCartButton`. Two of those three components never use it; they only pass it
along. Then look at how `useCart()` deletes the entire chain.

## Where the concepts are explained

Each project's own `README.md` carries the full walkthrough: a vibe prompt, an audit checklist for
the AI's output, a "the concept, properly explained" section, extensions, and a common-errors table.
The same material appears in prose in [`../LEARNER_GUIDE.md`](../LEARNER_GUIDE.md) and on the course
slide deck.
