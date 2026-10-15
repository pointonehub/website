# Point One

A Next.js App Router website for Point One, built with TypeScript and custom responsive CSS.

## Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Pages

- `/` — Point One advisory homepage
- `/contact` — contact information and inquiry form; submissions are sent to `pointoneconsult@gmail.com` through Resend.

## Contact email setup

1. Copy `.env.example` to `.env.local`.
2. Create a Resend API key and set `RESEND_API_KEY` in `.env.local`.
3. Verify `pointonehub.com` in Resend, then set `RESEND_FROM_EMAIL` to `Point One <inquiries@pointonehub.com>` and `CONTACT_TO_EMAIL` to `pointoneconsult@gmail.com`.
4. Add both environment variables to the website host’s server-side environment before deployment. Never expose the API key with a `NEXT_PUBLIC_` variable.

Restart the development server after changing `.env.local`. The contact endpoint includes field validation and a honeypot, but should receive shared rate limiting or bot protection before a high-traffic production launch.
