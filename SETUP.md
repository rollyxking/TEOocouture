# TEO-Couture setup

## Environment variables (.env locally, and in Vercel)
    VITE_SUPABASE_URL=
    VITE_SUPABASE_ANON_KEY=
No email keys or SMTP credentials are needed.

## Database
Run `supabase/schema.sql`, then `supabase/update.sql`, once each in the SQL Editor.
Skip any you have already run.

## Supabase Authentication
- URL Configuration, Site URL: https://te-oocouture-21iq.vercel.app
- Redirect URLs:
  - https://te-oocouture-21iq.vercel.app/confirmed
  - https://te-oocouture-21iq.vercel.app/reset-password
- Email provider: keep "Confirm email" on.
- Keep the default "Confirm signup" and "Reset password" templates.

## Limits of the built-in email service
- It delivers only to members of your Supabase organization's team.
- It sends about 2 auth emails per hour.
- It is meant for testing. Members of the public will NOT receive
  confirmation or reset emails, so they cannot complete sign-up.

Email links always open the live site, even when you run the app locally.
