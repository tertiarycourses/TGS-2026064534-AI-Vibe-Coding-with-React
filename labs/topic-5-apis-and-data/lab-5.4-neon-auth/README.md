# Lab 5.4 — Real Authentication With Neon Auth

> **Topic 5** · ~55 min · Builds on Lab 5.3

### 📖 The build so far
By the end of the last lab, anyone could read and write SkillForge's enrollments. **In this lab you add:** accounts — sign up and sign in with Neon Auth, and Row-Level Security so each user only sees and edits their own enrollments. By the end you'll have a SkillForge where data is scoped per authenticated user.

## What you will build

Login. An `AuthContext` that tracks the current session with Neon Auth's
`useSession()` hook, an `AuthForm` that signs users up and in, and a
session-aware user menu in the navbar. Once you're signed in, `auth.user_id()`
becomes your real user id — so the Lab 5.3 enroll button that was rejected by RLS
now **works**. You'll re-test it and watch security let you in.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Session / JWT | A signed token proving who you are; neon-js attaches it to every Data API request automatically. |
| `useSession()` | A Neon Auth **hook** returning `{ data, isPending }` — it manages the subscription for you. |
| `isPending` | The session resolves asynchronously; without this flag the UI flashes "signed out" on load. |
| `signUp.email` | Neon Auth is built on Better Auth — sign-up **requires** a display `name`. |
| `{ data, error }` | Every auth call *resolves* to this and never throws — check `error` or a wrong password does nothing. |
| `auth.user_id()` | RLS reads your id from the token's `sub` claim — it can't be forged from the browser. |
| CORS / allowed origins | Neon Auth rejects calls from origins you haven't allow-listed. |

## Before you start

Have the Lab 5.3 app (with its failing enroll button). Copy this lab in:

```bash
cp -R labs/topic-5-apis-and-data/lab-5.4-neon-auth/src/. skillforge/src/
```

This adds `src/context/AuthContext.jsx` and `src/components/AuthForm.jsx`, and
updates `src/components/Navbar.jsx`, `src/main.jsx` and `src/App.jsx`.

> The `Navbar.jsx` in this snapshot assumes your Topic 4 `ThemeContext` exposes
> `useTheme() → { theme, toggle }` and your `CartContext` exposes
> `useCart() → { count }`. If yours name things differently, adjust those calls.

---

## Step 1 — Confirm your dev origin is allow-listed

This is the step that blocks a whole classroom. **Neon Auth enforces CORS.** The
first thing your app does now is call the Auth URL to resolve a session, and the
browser will refuse that call if your origin isn't on Neon's allow-list —
preflight fails with *"No 'Access-Control-Allow-Origin' header"* and no amount of
React debugging will fix it.

In the Neon Console, open the **Auth** settings and confirm
`http://localhost:5173` is in the allowed / trusted origins (you added it in Lab
5.2). When you deploy in Topic 6, add your Vercel domain here too. This is not a
code problem and it produces no React error — it fails at the network layer, so
recognise it by the CORS message in the console.

## Step 2 — Add the AuthProvider

`main.jsx` now wraps the app in `<AuthProvider>`, placed **outside**
`<CartProvider>` so everything can read who's signed in:

```jsx
<BrowserRouter>
  <ThemeProvider>
    <AuthProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </AuthProvider>
  </ThemeProvider>
</BrowserRouter>
```

## Step 3 — Read `AuthContext.jsx`

The whole provider is startlingly short, because Neon Auth's `useSession()` is a
**React hook** that manages its own subscription:

```jsx
const { data, isPending } = neon.auth.useSession()

const value = {
  session: data?.session ?? null,
  user: data?.user ?? null,
  loading: isPending,
  signUp: (email, password, name) =>
    neon.auth.signUp.email({ email, password, name }),
  signIn: (email, password) => neon.auth.signIn.email({ email, password }),
  signOut: () => neon.auth.signOut(),
}
```

That is the whole thing. There is no `getSession()` promise to resolve, no
`onAuthStateChange` to subscribe to, and no cleanup to remember — the hook
subscribes and unsubscribes internally and re-renders your component when the
session changes. If you have used Supabase, this is a real simplification: you no
longer hand-roll a `useEffect` that calls `getSession()`, wires up
`onAuthStateChange`, and unsubscribes in cleanup. `useAuth()` returns
`{ session, user, loading, signUp, signIn, signOut }`.

## Step 4 — The initial-load flash

Look at `loading` (it is just `isPending`). On the very first render, the hook has
not yet resolved whether someone is signed in. If you rendered immediately, a
signed-in user would see the app flash to "Sign in" for a split second before
snapping to their account. That flicker is the **single most common bug in
AI-generated auth code**. The fix is to hold the UI until the session resolves —
`App.jsx` shows a "Loading…" line while `loading` is true, and `Navbar` renders
the account slot only once it is known.

## Step 5 — `name` is required on sign-up

Neon Auth is built on **Better Auth**, whose email sign-up **requires a display
name**:

```js
neon.auth.signUp.email({ email, password, name })  // name is REQUIRED
neon.auth.signIn.email({ email, password })
```

That is why `AuthForm` shows a **Name** field only in sign-up mode. Omit `name`
and the call comes back with an `error` — and, like every Neon Auth call, it
**resolves** to `{ data, error }` rather than throwing, so you must read `error`
or a failed sign-up looks like a button that does nothing.

## Step 6 — Sign up and in

Reload the app and scroll to **My learning** — it now shows the `AuthForm`
(because you're signed out). Enter a name, an email, and an 8+ character password,
and click **Sign up**. You're logged in immediately: the navbar shows a **Sign
out** button, and "My learning" swaps to your (empty) enrollment list.

## Step 7 — Re-test enrollment: RLS now admits you

Go back to the catalogue and click **Enroll**. This time it **succeeds**. The
course appears in "My learning". Nothing about the enrollment code changed since
Lab 5.3 — the only difference is that neon-js is now sending your session token,
`auth.user_id()` reads your real id out of it, and the policy `with check
((select auth.user_id()) = user_id)` is satisfied. Mark a course complete, remove
one, sign out and back in — your enrollments persist because they live in
Postgres, scoped to your user.

---

## 🎤 Vibe prompt

```text
In my Vite + React app with a `neon` client (@neondatabase/neon-js) at
src/lib/neon.js whose auth is Neon Auth (Better Auth under the hood), add
authentication.

1. src/context/AuthContext.jsx — export `AuthProvider` and `useAuth()`. Inside the
   provider call the HOOK `neon.auth.useSession()` which returns { data, isPending }
   where data is { user, session } | null. Do NOT use getSession()/onAuthStateChange
   — the hook manages its own subscription, so there is no effect and no cleanup.
   Expose { session: data?.session ?? null, user: data?.user ?? null,
   loading: isPending, signUp(email,password,name) => neon.auth.signUp.email({ email,
   password, name }), signIn(email,password) => neon.auth.signIn.email({ email,
   password }), signOut() => neon.auth.signOut() }. NOTE: signUp.email REQUIRES
   `name`. Every auth call RESOLVES to { data, error } and never throws. useAuth
   throws if used outside the provider.

2. src/components/AuthForm.jsx — email + password form with a sign-in / sign-up
   toggle. Show a Name field ONLY in sign-up mode (name is required). Call
   preventDefault, check the returned `error`, and show it.

3. Update src/components/Navbar.jsx to show a Sign out button when logged in and a
   Sign in link when not — render the account slot only once `loading` is false, to
   avoid the initial-load flash.

4. Update src/main.jsx to wrap <App/> in <AuthProvider> placed outside
   <CartProvider>, inside <ThemeProvider>.

Reminder: our dev origin must be allow-listed in Neon (CORS), or auth calls fail
preflight. Use existing CSS classes.
```

## 🔍 Read what the AI wrote

- **Is `loading` (`isPending`) gating the UI?** The tell-tale flash bug: code that
  reads `session` immediately and renders "signed out" before the hook resolves.
  There must be a flag that holds the UI until the session is known.
- **Did it invent `getSession()`/`onAuthStateChange`?** AI trained on Supabase will
  reach for a manual `useEffect` + subscribe + unsubscribe. With Neon Auth's
  `useSession()` hook that is unnecessary — and wrong, because the hook already
  manages the subscription.
- **Does `signUp` pass `name`?** Better Auth requires it. A `signUp` that only
  sends `{ email, password }` comes back with an `error`.
- **Is `error` checked after every auth call?** They *resolve* to `{ data, error }`
  and never throw, so a bare `await` with no `if (error)` swallows failures.
- **Provider order.** `AuthProvider` must sit outside `CartProvider` (both inside
  `ThemeProvider`, all inside `BrowserRouter`) so cart and app code can read the
  session.
- **Does `useAuth` guard the context?** Calling it outside the provider should
  throw a clear error, not silently return `null` and crash later.

## 🧠 Why it works

**What a session actually is.** When you sign in, Neon Auth verifies your
credentials and hands back a **JWT** — a JSON Web Token: a small, cryptographically
signed string that says "this is user `abc-123`, valid until this time". neon-js
stores it and, crucially, **attaches it to the `Authorization` header of every
Data API request automatically**. You never pass a user id by hand; it rides along
in the token.

**Why the token can't be forged.** Your RLS policies call `auth.user_id()`, which
Postgres computes by reading the **`sub` claim** out of the verified token. The
signature is made with a secret only Neon's servers hold, so a browser cannot mint
a token for a different user or tamper with the id inside one — any edit
invalidates the signature and the request is rejected. This is the answer to
"isn't it dangerous to ship the Data API URL?": the URL only lets you *knock*; the
session token proves *who you are*; and the server, not the client, decides what
that identity may do.

**RLS is the security boundary — not a hidden key.** It's worth stating plainly
because it inverts the intuition of anyone coming from "hide your secrets"
security. There is no secret in your bundle to hide: both Neon URLs are public and
your table structure is discoverable. None of that is the defense. The defense is
the set of GRANTs and policies in `neon/schema.sql`: *the `authenticated` role may
touch `enrollments`; and it may read/insert/update/delete only rows where
`auth.user_id() = user_id`*. Those run on the server on every single query, keyed
off the verified token. Get them right and it does not matter what a client sends —
it can only ever touch its own data.

**The asynchronous-session trap, made easy.** Authentication state isn't known
synchronously. On load, neon-js has to read and validate the stored token before
it can tell you there's a session. If your UI treats "not resolved yet" as "logged
out", every refresh flashes the signed-out view at logged-in users, and worse,
protected content may render for a frame before disappearing. Neon Auth surfaces
that unresolved state as `isPending`; modelling it as a third state — *don't know
yet* (`loading`) — and waiting for it is what separates correct auth code from the
demo that "works on my machine". It's the same three-states lesson from Lab 5.1,
now applied to identity — and because `useSession()` is a hook, you get the live
updates without hand-writing a subscription.

**And CORS, one more time.** Neon Auth checks the `Origin` of every request
against your allow-list before it will answer. This is a server-side guard that
has nothing to do with your React code, which is exactly why it is confusing the
first time: the console shows a CORS/preflight error, not a JavaScript stack
trace. The fix is always in the Neon Console — add the origin — never in the app.

## ✅ Check your work

- [ ] `http://localhost:5173` is in Neon's allowed origins; no CORS error in the
      console.
- [ ] `AuthProvider` wraps the app in `main.jsx`, outside `CartProvider`.
- [ ] Signing up (with a **name**) logs you in immediately; the navbar shows Sign
      out.
- [ ] Refreshing the page keeps you signed in with **no** flash to "Sign in".
- [ ] The enroll button from Lab 5.3 now **succeeds** and the course appears in
      "My learning".
- [ ] `AuthContext` uses the `neon.auth.useSession()` hook (no manual
      `getSession`/`onAuthStateChange`) and passes `name` to `signUp.email`.
- [ ] `useAuth()` returns `{ session, user, loading, signUp, signIn, signOut }`.

## 🛠 Your turn

1. Add a "You must be signed in to enroll" gate that hides the enroll buttons for
   signed-out users (the snapshot already does a version of this — improve the
   message or add a "Sign in" call-to-action that scrolls to the form).
2. Show a friendlier message for the two most common auth errors: a wrong password
   on sign-in, and signing up with an email that already exists. Map `error.message`
   to your own copy.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| CORS preflight failure on the first auth call | Your origin isn't allow-listed in Neon Auth. | Add `http://localhost:5173` (and later your Vercel domain) to Neon's allowed origins. |
| UI flashes "Sign in" then shows the account on every refresh | You rendered before `isPending` became false. | Gate the UI on `loading` (= `isPending`) until the session resolves. |
| Sign-up returns an `error` about a missing field | `signUp.email` was called without `name`. | Pass `name` — Better Auth requires a display name on sign-up. |
| A wrong password silently does nothing | You didn't read `error` from the resolved `{ data, error }`. | Auth calls never throw — check `error` after every one. |
| Enroll still fails after signing in | `AuthProvider` missing/mis-ordered, so no token is attached. | Ensure `<AuthProvider>` wraps `<App/>` in `main.jsx`; check the navbar shows Sign out. |
| `useAuth must be used inside an <AuthProvider>` | A component using `useAuth` renders outside the provider. | Move it inside the `<AuthProvider>` tree in `main.jsx`. |

---
### ✅ SkillForge after this lab
Users can sign up and sign in with Neon Auth, and RLS scopes every enrollment to its owner.
