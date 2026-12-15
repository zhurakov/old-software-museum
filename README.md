# The Museum of Old Software & Websites

A browsable museum of classic software, operating systems and websites, arranged in five halls by era:

1. **Dawn of the Personal Computer** (1977–1984)
2. **Windows, Mice & Icons** (1985–1989)
3. **The Early Web** (1990–1995)
4. **The Dial-Up Years** (1996–1999)
5. **Y2K & the New Millennium** (2000–2005)

Each exhibit shows the year, what it was, why it mattered, and links to try it or see it again (Internet Archive, Wayback Machine, browser emulators such as v86, PCjs, Infinite Mac, Webamp).

Visitors can sign in with an emailed magic link, save exhibits to **My collection**, upvote exhibits, and suggest new exhibits. Suggestions stay *pending* until a curator approves them at /curator.

## Stack

- **Next.js** (App Router) on **Vercel**
- **Cloudflare D1** (SQLite) as the database, reached through a small authenticated Cloudflare Worker gateway (source in db-worker/)
- **Resend** for magic-link sign-in emails (sender museum@mail.zhurakov.com)
- Screens are stylised **HTML/CSS recreations**, not screenshots, so no third-party images are used.

## Development

    npm install
    cp .env.example .env.local   # fill in the values
    npm run dev

Database schema: db/schema.sql. Seed catalogue: src/lib/seed.ts.
