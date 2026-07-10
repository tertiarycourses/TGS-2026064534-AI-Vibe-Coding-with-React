# SkillForge Academy — reference implementation

This is the **finished app** built across the 24 labs. Use it to check your work, or
run it to see where the course is heading. You build your own copy starting in
Lab 1.1 — see [../LEARNER_GUIDE.md](../LEARNER_GUIDE.md).

```bash
npm install
cp .env.example .env.local   # paste in your Neon Data API URL + Auth URL
npm run dev
```

Before it will load data, in the Neon Console: enable **Neon Auth** and the
**Data API**, add `http://localhost:5173` to the **allowed origins**, then run
[`../neon/schema.sql`](../neon/schema.sql) once in the SQL Editor — it creates the
tables, the `GRANT`s, the Row Level Security policies and the seed data.
