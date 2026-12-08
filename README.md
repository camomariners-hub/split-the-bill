# Split the Bill

A simple bill splitter built with Next.js. Log in with email and password to save splits and see your history (stored in Supabase).

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## What it does

- Enter the subtotal and tax
- Pick a tip (0, 15, 18, 20, 25%) or type your own
- Add, remove and name the people at the table
- Optionally round each share up to the nearest dollar
- See the total and what each person owes
- Log in or sign up (email and password, no confirmation email)
- Save a split, then see or delete it on the History page

## Connect Supabase

1. Create a project at supabase.com and turn off **Authentication > Sign In / Providers > Confirm email**.
2. In **SQL Editor**, paste all of `supabase/schema.sql` and run it.
3. Copy `.env.example` to `.env.local` and paste the **Project URL** and **publishable key** from Project Overview.
4. Restart `npm run dev`.

On Vercel, add the same two variables in **Settings > Environment Variables**, then redeploy.
