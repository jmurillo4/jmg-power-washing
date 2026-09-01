# JMG Power Washing Services

Marketing site + estimate request form + admin business center for JMG Power
Washing Services LLC (veteran owned, serving the 540 area -- Front Royal /
Winchester / Strasburg area, VA -- update this to the real service area).

Stack: Next.js 16 (App Router) + Tailwind CSS v4 + Supabase (auth + database),
deployed on Vercel -- same stack as the other client projects.

## What's built

- **Marketing homepage** (`app/page.tsx`) -- hero, services, why-choose-us,
  service area, FAQ, and an estimate request form. Styled around the logo's
  blue/cyan spray gradient with a "diagonal wipe" motif (see `app/globals.css`
  for the design tokens).
- **Estimate request form** (`components/QuoteForm.tsx`) -- posts to
  `/api/quote-request`, which writes to a `quote_requests` table in Supabase.
- **Admin business center** (`/admin`) -- password login via Supabase Auth;
  `/admin/dashboard` lists submitted requests. Protected by `middleware.ts`.

## Placeholder content that needs real info from Jose

- **Service area towns** (`components/ServiceArea.tsx`) -- currently guesses
  Front Royal / Winchester / Strasburg / Warren & Shenandoah County based on
  the 540 area code. Replace with the actual towns he serves.
- **Services & pricing** -- no price list exists yet (the Instagram only says
  "FREE estimates"), so the site doesn't quote prices -- every service links
  to the free estimate form instead. Update `components/Services.tsx` if he
  wants specific services added/removed.
- **Photos** -- hero and section art is currently CSS-only (no photography).
  Swap in his real before/after photos once you have them from him.
- **Logo file** -- the actual logo image isn't wired into the site yet (only
  its color palette was used). Add the logo file to `/public` and swap it into
  `components/Nav.tsx` and `components/Footer.tsx`.

## Local setup

1. `npm install`
2. Create a Supabase project (or reuse one), then in the SQL editor run
   `supabase/schema.sql` to create the `quote_requests` table and its RLS
   policies.
3. Copy `.env.local.example` to `.env.local` and fill in your Supabase URL
   and anon key (Supabase dashboard -> Settings -> API).
4. Create at least one admin user in Supabase Auth (Dashboard -> Authentication
   -> Users -> Add user) -- that's the login for `/admin`.
5. `npm run dev`

## Deploying

Push to GitHub, import into Vercel, and add the same two environment
variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) in the
Vercel project settings.
