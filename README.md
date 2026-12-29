# Chef Rips

A React, TypeScript, Tailwind CSS, and shadcn/ui portfolio with an Express API for inquiries. Sample dishes and services are clearly marked; replace them before publishing.

## Local development

Use Node.js 22.18 or newer. Install dependencies with `npm install`. Copy `.env.example` to `.env`, then set `DATABASE_URL` to your Neon PostgreSQL connection string. Never commit this file.

Run the SQL in [`db/schema.sql`](db/schema.sql) in the Neon SQL editor once. In separate terminals, run:

```sh
npm run dev:server
npm run dev
```

Open the address printed by Vite. Its development server proxies `/api` requests to the API on port 3001. Without `DATABASE_URL`, the site still runs, but inquiry submissions return an explicit error. The API also reports failures when the database or table is unavailable.

## Customize

- Add your photos under `public/`, then update `featuredImage` and the dish entries in [`src/data/portfolio.ts`](src/data/portfolio.ts). Image paths should start with `/`, for example `/photos/dish.jpg`.
- Replace the example services in that file and the sample notices and introduction in [`src/App.tsx`](src/App.tsx). Add your actual contact details when ready.
- Do not add testimonials until you have permission to publish real ones.

## Deploy on Render

Push this project to GitHub and create a Render Blueprint from the repository using [`render.yaml`](render.yaml), or create a Node web service with build command `npm install --no-package-lock && npm run build` and start command `npm start`. Set the Node version to 24.11.1 and configure `DATABASE_URL` as a secret environment variable in Render. Run the schema SQL against the Neon database before accepting submissions.

This initial setup does not include a lockfile: the development environment's package mirror produces private download URLs. Generate and commit a lockfile using the public npm registry when it is accessible, then switch the Render build command to `npm ci && npm run build` for reproducible installs.

Submissions are **stored only**; they do not send email or notifications. View inquiries in Neon using its SQL editor, for example `SELECT id, name, email, message, created_at FROM inquiries ORDER BY created_at DESC;`. Restrict access to the database. Establish a privacy notice and a retention/deletion policy before collecting real personal information.

## Checks

```sh
npm run build
npm test
npm run lint
```
