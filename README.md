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
  app/              layout, page, global styles (colours live here)
  content/site.ts   all text and links
  components/
    sections/       navbar, hero, focus, ruxip, projects, tech strip, experience, contact
    ui/             shadcn/ui components (button, card, badge)
```
