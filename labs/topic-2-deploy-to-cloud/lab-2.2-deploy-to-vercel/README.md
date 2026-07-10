# Lab 2.2 — Deploy to Vercel

> **Topic 2** · ~40 min · Builds on Lab 2.1 (your project is on GitHub)

### 📖 The build so far
By the end of the last lab, SkillForge lived in a GitHub repository. **In this lab you add:** a real deployment — you connect the repo to Vercel and ship the landing page to the public internet. By the end you'll have SkillForge live at a shareable `*.vercel.app` URL that redeploys on every push.

## What you will build

You will first understand what "building" a React app actually means by running
the production build locally and previewing it. Then you will deploy SkillForge
to Vercel by importing your GitHub repo — no servers, no config uploads, just a
few clicks. Vercel will rebuild and redeploy automatically every time you push,
give every branch its own preview URL, and serve your app worldwide over HTTPS.
You will also add a `vercel.json` so client-side routing (Topic 6) works.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Build step | Compiling your `src/` into static `dist/` files a browser can run. |
| Static hosting | Serving plain HTML/CSS/JS files — no running server needed. |
| `npm run preview` | Serve the built `dist/` locally to test the production output. |
| Production deployment | The live site at your project's main URL, built from `main`. |
| Preview deployment | A separate throwaway URL built from a branch or pull request. |
| Environment variable | A value injected at build time; here, your Neon endpoint URLs. |
| `VITE_` prefix | The rule that decides which env vars reach browser code — and which stay secret. |
| SPA rewrite | Sending every URL to `index.html` so the JavaScript router can handle it. |

## Before you start

Your SkillForge repo must be on GitHub (Lab 2.1). You need a free Vercel account:
sign up at <https://vercel.com> with **"Continue with GitHub"** so Vercel can see
your repos.

Run everything in `skillforge/`:

```bash
cd skillforge
```

> This is a config lab. The only file you create is `vercel.json`; the rest is
> understanding the build and clicking through the Vercel dashboard.

---

## Step 1 — Understand the build: `npm run build`

Your `src/App.jsx` uses JSX and ES modules. A browser cannot run JSX directly.
When you ran `npm run dev` in Topic 1, Vite compiled your code on the fly. For a
real deployment you compile it **once, ahead of time**, into plain files:

```bash
npm run build
```

Vite reads `index.html`, follows the `<script src="/src/main.jsx">`, bundles your
whole component tree plus its dependencies, minifies it, and writes the result to
a new `dist/` folder. Look inside:

```bash
ls dist
```

You will see `index.html` and an `assets/` folder holding a hashed `.js` bundle
and a `.css` file — for example `assets/index-a1b2c3d4.js`. The hash in the name
changes whenever the content changes, which lets browsers cache the file forever
and still pick up new versions instantly. **This `dist/` folder is your entire
app.** There is no React, no Node, no server inside it — just static assets.

That is the key idea: **a React app compiles down to static HTML, CSS, and
JavaScript.** Hosting it needs nothing more than a place that serves files.

## Step 2 — Preview the production build locally

`dist/` is what the world will download, so test *that*, not just the dev server:

```bash
npm run preview
```

Vite serves `dist/` on a local URL (usually <http://localhost:4173>). Open it.
It should look and behave exactly like `npm run dev` did — but this is the
minified, production output. If something works in `dev` but breaks in
`preview`, it will break in production too; this is where you catch it first.

Stop the preview server with `Ctrl+C` when you are done. `dist/` is git-ignored
(Lab 2.1) — you never commit it. The cloud builds its own copy.

## Step 3 — Add `vercel.json` for SPA routing

Copy the `vercel.json` from this lab into the root of `skillforge/`:

```bash
cp ../labs/topic-2-deploy-to-cloud/lab-2.2-deploy-to-vercel/vercel.json vercel.json
```

It contains one rule:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Right now SkillForge is a single page, so you will not *see* this do anything
yet. It is here for Topic 6, when you add React Router. A rewrite tells Vercel:
"for **any** incoming URL, serve `index.html`." See **Why it works** for the full
explanation — it is the fix for the classic "refresh gives a 404" bug.

Commit and push it so Vercel picks it up:

```bash
git add vercel.json
git commit -m "Add Vercel SPA rewrite for client-side routing"
git push
```

## Step 4 — Import the repo into Vercel

1. In the Vercel dashboard, click **Add New… → Project**.
2. Find **skillforge** in your list of GitHub repositories and click **Import**.
   (If you do not see it, click **Adjust GitHub App Permissions** and grant
   Vercel access to the repo.)
3. Vercel inspects the repo and **auto-detects the framework preset as Vite**.
   Confirm these settings — they should already be filled in correctly:

   | Setting | Value |
   |---|---|
   | Framework Preset | **Vite** |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm install` (or `npm ci`) |

   You do not need to change anything. Vercel knows how to build a Vite app.

## Step 5 — Set environment variables (forward look at Topic 5)

Before you deploy, open the **Environment Variables** section on the import
screen. SkillForge does not need any variables *yet* — the Neon client in
`src/lib/neon.js` only comes alive in Topic 5 — but this is where they go, so
learn the rule now.

In Topic 5 you will add two:

| Name | Value | Safe in the browser? |
|---|---|---|
| `VITE_NEON_DATA_API_URL` | your project's Data API URL | Yes — it is a public endpoint. |
| `VITE_NEON_AUTH_URL` | your project's Neon Auth URL | Yes — a public endpoint; Row Level Security protects your data. |

The `VITE_` prefix is not decoration — it is a security boundary. **Vite embeds
every `VITE_`-prefixed variable directly into the JavaScript bundle the browser
downloads.** Anyone can open DevTools and read them. That is *fine* for the two
above: both are public URLs, not credentials.

It is a disaster for anything secret. Neon also gives you a **connection string**
(`DATABASE_URL`, the `postgresql://user:password@…` one). It carries your database
password and **bypasses Row Level Security entirely** — it can read and write every
row of every user. **Never** put that in a `VITE_` variable, because that would
bake an all-powerful credential into a file every visitor downloads. The connection
string belongs only in server-side environments (Vercel Functions, edge functions),
never in anything prefixed `VITE_`. Remember: **`VITE_` means "shipped to the browser."**

> **Forward look — Lab 6.5.** In Topic 6 you deploy the *full-stack* SkillForge to
> Vercel: the same app, now backed by the Neon database and Neon Auth. That is where
> you actually paste these two `VITE_NEON_*` URLs into Vercel's Environment Variables.
> Note one consequence of the rule above: because a `VITE_` value is inlined into the
> bundle **at build time**, changing one in the Vercel dashboard does nothing to the
> already-built site — you must trigger a **redeploy** for the new value to take effect.

For this lab, leave the variables empty and continue.

## Step 6 — Deploy

Click **Deploy**. Vercel clones your repo, runs `npm install` then
`npm run build`, and publishes the resulting `dist/` to its global CDN. After a
minute you get a live URL like `https://skillforge-<hash>.vercel.app`. Open it —
your SkillForge landing page is now on the public internet over HTTPS.

## Step 7 — Watch automatic redeploys

This is the payoff of connecting Git to Vercel. Make a visible change locally:

```bash
# edit the page heading in src/App.jsx, then:
git add src/App.jsx
git commit -m "Update landing page headline"
git push
```

Within seconds Vercel notices the push to `main`, rebuilds, and updates your
production URL — no button to click. Every push to `main` becomes a new
**production deployment**. If you push a *different* branch or open a pull
request, Vercel builds a separate **preview deployment** at its own URL and (for
PRs) comments the link right on GitHub. You can click that link to review the
change live before it ever reaches production. This per-branch preview is how
teams review UI changes; you get it for free.

---

## 🎤 Vibe prompt

Deployment mostly goes right — until a build fails in the cloud with a wall of
log output. That is where an AI agent earns its keep. When a Vercel build fails,
copy the failing log and paste it in:

```text
My Vercel deployment of a Vite + React app failed. Here is the end of the build
log:

<paste the red error lines from the Vercel build log here>

Tell me the single most likely cause and the exact fix. It builds fine locally
with `npm run build`, so focus on what differs in CI: case-sensitive import
paths (Linux vs macOS), a dependency in devDependencies that should be in
dependencies, a missing VITE_ environment variable, or an out-of-date lock file.
Do not rewrite my app — just diagnose the build.
```

You can also ask an agent to write the `vercel.json` rewrite:

```text
Write a vercel.json for a Vite single-page app so that any deep-link URL (e.g.
/courses/react-basics) serves index.html and lets the client-side router handle
it, instead of returning a 404. Just the rewrite, nothing else.
```

Then compare its output to the `vercel.json` in this lab.

## 🔍 Verify

No app code changed, but you changed how the project is built and served. Check:

- **`dist/` is real and complete.** After `npm run build`, `dist/index.html`
  exists and references a hashed file under `dist/assets/`. If `dist/` is empty
  or missing, the build failed — read the terminal output.
- **`preview` matches `dev`.** The site at `npm run preview` behaves like the dev
  server. A difference here (e.g. a broken image path) is a real production bug.
- **`vercel.json` is valid JSON and committed.** Run
  `node -e "JSON.parse(require('fs').readFileSync('vercel.json'))"` — no output
  means it parsed. A trailing comma is the classic mistake AI and humans both make.
- **No secret got a `VITE_` prefix.** Scan your env vars: only public values
  (`VITE_NEON_DATA_API_URL`, `VITE_NEON_AUTH_URL`) may carry it. The Neon
  connection string (`DATABASE_URL`) — or any private credential — with a `VITE_`
  prefix is a leak waiting to happen.
- **The push actually redeployed.** After a `git push`, the Vercel dashboard
  shows a new deployment with your commit message. If not, the Git connection did
  not take — reconnect the repo.

## 🧠 Why it works

**A React app is a build artifact, not a running program.** In development, Vite
runs a server that compiles your JSX on every request so you get instant hot
reload. That server is a *dev* convenience; it is not what ships. `npm run build`
does the compilation once — transforming JSX into plain JavaScript, bundling all
your modules and their dependencies into a few files, minifying them, and adding
content hashes to the filenames — and drops the result in `dist/`. What comes out
is ordinary static assets: an `index.html`, a JavaScript bundle, a stylesheet.
There is no React "running" on a server anywhere. React runs entirely in the
visitor's browser, downloaded as that JS bundle.

Because the output is just static files, hosting is trivial and cheap: any
service that can serve files over HTTP can serve your whole app. That is why
Vercel can put it on a global CDN and why it loads fast everywhere. Vercel's real
value is not the hosting — it is the pipeline. By watching your GitHub repo, it
turns `git push` into "build in a clean Linux container, then publish." The build
happens on *their* machine from *your* committed source, which is exactly why you
never commit `dist/` (Lab 2.1): the source is the single truth, and the artifact
is regenerated on demand. It also explains a whole class of "works on my machine,
fails in CI" bugs — the cloud build starts from your lock file on a clean Linux
box, so a dependency you only have installed locally, or an import whose
capitalization is wrong (Linux filesystems are case-sensitive; macOS is not),
fails there and not on your laptop.

### Why the `VITE_` rule is a security boundary, not a naming convention

Vite deliberately refuses to expose most environment variables to browser code,
because browser code is public by definition — anyone can read it in DevTools.
The one exception is variables you *explicitly* opt in by prefixing with `VITE_`.
Those get **inlined into the bundle** at build time: the literal string value is
written directly into the JavaScript every visitor downloads. So the prefix is a
promise you are making — "this value is safe for the whole world to see." The two
Neon **endpoint URLs** keep that promise: they are public addresses, not
credentials, and your data is guarded by Row Level Security policies on the
database (Topic 5), not by hiding a URL. The Neon **connection string**
(`DATABASE_URL`) is the opposite: it carries the database password and bypasses
those policies entirely, so it can touch every row of every user. Give it a
`VITE_` prefix and you have published an admin credential to the internet. The
mental model that keeps you safe: **anything named `VITE_*` is shipped to, and
readable by, every browser. The connection string never gets that prefix — it
lives only in server-side runtimes.**

Because a `VITE_` value is frozen into the bundle at build time, it also is *not*
something you can flip at runtime: change one in the Vercel dashboard and nothing
updates until the next build. That is why editing an env var on Vercel always
means "redeploy" — you will do exactly this when you ship the full-stack app in
**Lab 6.5**.

### Why the SPA rewrite is needed

Your built app has exactly **one** HTML file: `dist/index.html`. When React
Router (Topic 6) shows a page at, say, `/courses/react-basics`, it is not
loading a new file — it is JavaScript swapping components while updating the URL
bar. That works fine as long as the browser already has `index.html` loaded. But
if a user **refreshes** on `/courses/react-basics`, or pastes that deep link into
a fresh tab, the browser asks the *server* for a file at that path. There is no
`courses/react-basics.html` in `dist/` — so a naive static host returns **404**.

The rewrite fixes this at the host: `{ "source": "/(.*)", "destination":
"/index.html" }` tells Vercel to answer *every* path with `index.html`. The app
boots, React Router reads the URL, and renders the right page. One config line
turns a pile of static files into something that behaves like a multi-page app on
refresh and deep-link. This is also why Vercel's approach is cleaner than GitHub
Pages' (Lab 2.3): a rewrite is a first-class feature here, whereas on Pages you
resort to a `404.html` copy trick or a `HashRouter`.

## ✅ Check your work

- [ ] `npm run build` completes and creates `dist/index.html` + `dist/assets/…`.
- [ ] `npm run preview` serves the built site and it looks correct.
- [ ] `vercel.json` exists in the project root, is valid JSON, and is committed.
- [ ] Your Vercel project's live `.vercel.app` URL loads SkillForge over HTTPS.
- [ ] The import screen showed **Framework Preset: Vite** auto-detected.
- [ ] A `git push` to `main` triggers a new production deployment automatically.
- [ ] You can explain why the Neon URLs may use `VITE_` but `DATABASE_URL` may not.

## 🛠 Your turn

1. Create a branch (`git checkout -b tweak-hero`), change the hero text, push it,
   and open a pull request on GitHub. Find the **preview deployment** URL Vercel
   posts and open it. Confirm production is unchanged. Then merge the PR and watch
   production update.
2. In Vercel project **Settings → Domains**, add a custom domain if you own one,
   or just rename the project to get a cleaner `*.vercel.app` subdomain. Note how
   the URL changes but every deployment still lives at its own permanent hash URL.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| Build fails in Vercel but works locally | CI runs a clean install on Linux from your lock file. | Commit an up-to-date `package-lock.json`; check for import paths whose capitalization differs from the real filename (case-sensitive on Linux). |
| Page is blank; console shows a 404 for the JS asset | Wrong base path — Vite built assets at `/` but they are served elsewhere. | On Vercel the base is `/`, so leave `vite.config.js` alone. (The `base` setting is a *Pages* concern — see Lab 2.3.) |
| Refresh on a sub-route returns 404 (once you add Router in Topic 6) | No SPA rewrite. | Add the `vercel.json` rewrite from Step 3 and redeploy. |
| Neon calls fail in production but work locally (Topic 5+) | Env vars set in `.env.local` are not uploaded to Vercel. | Add `VITE_NEON_DATA_API_URL` and `VITE_NEON_AUTH_URL` in Vercel **Settings → Environment Variables**, then redeploy. |
| An env var you set does not appear in the app | Missing the `VITE_` prefix, so Vite did not expose it. | Rename it to start with `VITE_` and redeploy (only if it is truly public). |
| `vercel.json` ignored | Invalid JSON (often a trailing comma) or not committed/pushed. | Validate the JSON and confirm it is in the pushed commit. |

---
### ✅ SkillForge after this lab
SkillForge is live on a public Vercel URL and auto-deploys whenever you push to GitHub.
