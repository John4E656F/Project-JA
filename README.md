# John Mark & Ailyn Grace — Wedding Invitation

Mobile-first interactive wedding invitation built with **Next.js (App Router), TypeScript and Tailwind CSS v4**.

- Wedding: Wednesday, December 30, 2026, 9:00 AM (Asia/Manila)
- Venue: DNM Catering and Events, Muñoz West, Roxas, Isabela

## Run

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

Requires Node.js 20.9+ and pnpm.

## Structure

| Path | Purpose |
| --- | --- |
| `src/lib/wedding.ts` | **All content**: names, date, time, venue, Maps link, events, dress code, notes, closing lines, photos, music |
| `src/lib/calendar.ts` | Google Calendar link |
| `app/globals.css` | Tailwind theme (colours, fonts), petals, book cover, scroll rods |
| `src/components/` | One component per section |

Sections in order: Cover (book) → Intro → Save the date (tassel scroll) → Countdown → Add to calendar → Festivities (swipe cards) → Venue → Photos → Good to know → Footer.

## Edit

- **Date/time:** update `startISO`, `calendarStartUTC`, `calendarEndUTC` and the display strings in `wedding.ts` (UTC = Manila time − 8 h).
- **Events:** add entries to `events`; swipe dots appear when there are two or more.
- **Photos:** put files in `public/photos/` and list them in `photos`; the gallery shows only when the list is not empty.
- **Music:** put an MP3 in `public/music/` and set `musicSrc`; a play/pause button appears. It never autoplays.
- **Colours/fonts:** the `@theme` block in `app/globals.css`.

## Deploy

Vercel: import the repo/branch, framework preset **Next.js**, no extra settings.
