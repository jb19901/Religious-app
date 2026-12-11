# Setting up the circles server (Supabase)

Both apps share one free Supabase project. It takes about 10 minutes.

1. Go to https://supabase.com, sign up (free), and click **New project**.
   - Name: `faith-apps`. Choose a strong database password and save it somewhere safe.
   - Region: pick the one closest to most users (for example Singapore or Frankfurt).
2. In the project, open **SQL Editor** and click **New query**. Paste in everything from
   `supabase/migrations/0001_circles.sql` and click **Run**. It should say "Success".
3. Open **Authentication → Emails → Magic Link** (sometimes called "Templates"). Change the message body so it
   shows the code instead of a link, for example:
   `Your sign-in code is {{ .Token }}`
4. Open **Project Settings → API** and copy the **Project URL** and the **anon public** key.
   Put them in a file called `.env` (copy `.env.example`), or send them to Claude.
   The anon key is safe to put in the app. Never share the `service_role` key.
5. Before launch: set up custom email sending (**Authentication → Emails → SMTP**). Supabase's built-in email
   only sends a few emails an hour. A free Resend or Brevo account is enough.
   Then move to the Pro plan (US$25 a month). Free projects pause after a week with no use.

## What is stored
- For each person: email (for sign-in), first name, the circles they belong to.
- For each circle: name, invite code, which members checked in on which days (yes/no only), shared
  intentions or dua requests, and who prayed for them.
- Prayer logs, streaks, Quran progress and location never leave the phone.
