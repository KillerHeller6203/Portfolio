<div align="center">

<img src="public/profile.jpg" alt="Sounak Dutta" width="96" height="96" style="border-radius:50%" />

# Sounak Dutta — Portfolio

**Backend & AI Engineer** · building Ruxip, an AI helper for Windows

[**sounakdutta.dev**](https://sounakdutta.dev) · [Ruxip](https://ruxip.site) · [GitHub](https://github.com/KillerHeller6203) · [LinkedIn](https://www.linkedin.com/in/dutta-sounak)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## About

My personal portfolio. It shows the work I'm proudest of, led by **Ruxip**, with my projects, skills, experience and a way to contact me.

- Dark by default, with a soft-grey light mode (toggle in the navbar)
- One neutral palette plus a single violet accent
- A Ruxip case study page (`/ruxip`) with the same live demo as [ruxip.site](https://ruxip.site)
- Fully static, so it loads fast and needs no server
- Works on phones, tablets and desktops

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui-style components |
| Theming | next-themes (class-based dark and light) |
| Motion | motion (`motion/react`) |
| Icons and fonts | lucide-react, Geist Sans and Geist Mono |
| Hosting | Vercel, with a custom domain |

## Getting started

You need Node.js 20 or newer.

```bash
git clone https://github.com/KillerHeller6203/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Make the production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |

## Editing the site

### Content

All text and links live in one file: **`src/content/site.ts`**. That covers my name, role, links, projects, skills, experience, education and the About text. You never need to touch the components to change words.

### Accent colour

Change `--primary` (and `--ring`) in `src/app/globals.css`. There are two places: once under `:root` for light mode and once under `.dark`.

### Résumé

1. Put the PDF at `public/resume.pdf`.
2. In `src/content/site.ts`, set `links.resume` to `"/resume.pdf"`.

### Ruxip demo

The hero and the `/ruxip` page play the same demo as ruxip.site. The demo files are copied from ruxip-web into `src/components/ruxip/`, and its styles are in the "Ruxip demo" block of `globals.css`. If the demo changes on ruxip.site, copy `demo-window.tsx` over again.

To show a screen recording on the case study page instead:

1. Save the video as `public/ruxip-demo.mp4` (keep it under about 10 MB).
2. In `src/content/site.ts`, set `ruxip.video` to `"/ruxip-demo.mp4"`.

### More shadcn/ui components

```bash
npx shadcn@latest add dialog
```

## Project structure

```
public/
  profile.jpg           my photo (About section)
src/
  app/
    layout.tsx          fonts, theme provider, page metadata
    page.tsx            the home page, built from the sections
    globals.css         colours, theme and the Ruxip demo styles
    ruxip/              the Ruxip case study page
    favicon.ico, icon.png, apple-icon.png
  content/
    site.ts             all text and links
  components/
    sections/           navbar, hero, focus, ruxip, projects, skills,
                        experience, about, contact
    ruxip/              the demo window, logo, icons and tilt effect
    ui/                 button, card, badge
```

## Deploying

The site is deployed on **Vercel**. Every push to `main` builds and publishes automatically.

1. Import the GitHub repo on Vercel. No settings are needed.
2. Add the domain under **Settings → Domains**.
3. At the domain provider, add an `A` record for the root domain pointing at the address Vercel shows, and a `CNAME` for `www`.

## Contact

- Email: see the Contact section on the site
- LinkedIn: [linkedin.com/in/dutta-sounak](https://www.linkedin.com/in/dutta-sounak)
- GitHub: [@KillerHeller6203](https://github.com/KillerHeller6203)

---

<div align="center">

Designed and built by Sounak Dutta.

</div>
