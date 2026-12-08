# Sounak Dutta — Portfolio

My personal portfolio site, built with Next.js, Tailwind CSS and shadcn/ui.
It opens in dark mode, and visitors can switch to light mode from the navbar.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit the content

Every word and link on the site is in **`src/content/site.ts`**.
Lines marked `TODO` still need real values (domain, Ruxip links, résumé PDF).

## The Ruxip demo

The hero and the case study page (`/ruxip`) play an animated Ruxip demo
(`src/components/agent-demo.tsx`), the same one as on ruxip.site.

To show a screen recording on the case study page instead:

1. Put the video at `public/ruxip-demo.mp4` (keep it small, under ~10 MB).
2. In `src/content/site.ts`, set `ruxip.video` to `"/ruxip-demo.mp4"`.

## Change the accent colour

The site uses one neutral palette plus one accent colour.
Change `--primary` (and `--ring`) in `src/app/globals.css`, once under `:root` (light) and once under `.dark`.

## Add the résumé PDF

1. Put the file at `public/resume.pdf`.
2. In `src/content/site.ts`, set `links.resume` to `"/resume.pdf"`.

## Add more shadcn/ui components

```bash
npx shadcn@latest add dialog
```

## Deploy

Push to GitHub and import the repo on Vercel. No settings needed.

## Folder map

```
src/
  app/              layout, home page, global styles (colours live here)
  app/ruxip/        the Ruxip case study page
  content/site.ts   all text and links
  components/
    sections/       navbar, hero, focus, ruxip, projects, skills, experience, about, contact
    ui/             shadcn/ui components (button, card, badge)
```
