# Chef Rips

A React, TypeScript, Tailwind CSS, and shadcn/ui portfolio with an Express API for inquiries. Sample dishes and services are clearly marked; replace them before publishing.

## Local development

Use Node.js 22.18 or newer and pnpm 12.21.0. Install dependencies with `pnpm install --frozen-lockfile`. Copy `.env.example` to `.env`, then set `DATABASE_URL` to your Neon PostgreSQL connection string. Never commit this file.

Run the SQL in [`db/schema.sql`](db/schema.sql) in the Neon SQL editor once. In separate terminals, run:

```sh
pnpm run dev:server
pnpm run dev
```

Open the address printed by Vite. Its development server proxies `/api` requests to the API on port 3001. Without `DATABASE_URL`, the site still runs, but inquiry submissions return an explicit error. The API also reports failures when the database or table is unavailable.

Routes are defined in [`src/router.tsx`](src/router.tsx) using TanStack Router. Add future pages to its route tree; the server serves the application for browser routes without intercepting API requests or missing assets.
The home page and `/contact` share the inquiry form in [`src/components/ContactForm.tsx`](src/components/ContactForm.tsx).

## Customize

- Add your photos under `public/`, then update `featuredImage`, its `featuredImageAlt` description, and the dish entries in [`src/data/portfolio.ts`](src/data/portfolio.ts). Image paths should start with `/`, for example `/photos/dish.jpg`. Set `featuredImage` to `undefined` to restore the placeholder.
- Each portfolio dish has a region/cuisine and food type. The filters are built from the dish entries; extend the `Region` or `FoodType` types in that file when adding new options.
- The home page's Italy map is a separate guide to regional specialties, not a list of the chef's portfolio dishes. Its map paths, dishes, and credited Wikimedia photo URLs are in [`src/data/italy-regions.json`](src/data/italy-regions.json); retain the photo and map credits when updating them.
- Portfolio photos use a circular, feathered style. Dishes without an image use the placeholder in `public/photo-coming-soon.svg`.
- The ingredients page uses credited stock photos in `public/ingredient-photos/`. If you replace them, update the photo credits in [`src/Ingredients.tsx`](src/Ingredients.tsx).
- Replace the example services and sample notices in [`src/Home.tsx`](src/Home.tsx) and [`src/Portfolio.tsx`](src/Portfolio.tsx). Add your actual contact details when ready.
- Replace the sample About page copy in [`src/About.tsx`](src/About.tsx) with your own story.
- Do not add testimonials until you have permission to publish real ones.

## Deploy on Render

Push this project to GitHub and create a Render Blueprint from the repository using [`render.yaml`](render.yaml), or create a Node web service with build command `pnpm install --frozen-lockfile && pnpm run build` and start command `npm start`. Set `NODE_VERSION` to `24.11.1`, `PNPM_VERSION` to `12.21.0`, and configure `DATABASE_URL` as a secret environment variable in Render. Run the schema SQL against the Neon database before accepting submissions.

The lockfile does not pin tarball URLs to a private mirror; pnpm uses its configured registry (the public npm registry by default). When updating dependencies, use the public npm registry to avoid introducing private mirror URLs that Render cannot access.

Submissions are **stored only**; they do not send email or notifications. View inquiries in Neon using its SQL editor, for example `SELECT id, name, email, message, created_at FROM inquiries ORDER BY created_at DESC;`. Restrict access to the database. Establish a privacy notice and a retention/deletion policy before collecting real personal information.

## Checks

```sh
npm run build
npm test
npm run lint
```
