# Magu.dev — Kevin Kiragu's Portfolio

Personal portfolio of **Kevin Kiragu**, a full-stack software engineer based in Nairobi, Kenya.

**Live:** https://kevins-portfolio-green.vercel.app

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19
- Tailwind CSS v4
- Framer Motion for animations
- MUI icons + [Iconify](https://iconify.design) for tech logos
- Poppins via `next/font`

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Project structure

```
src/
  app/
    layout.js        # fonts, metadata/SEO, theme bootstrap, header/footer
    page.jsx         # section order
    globals.css      # theme tokens (light/dark), header offset
  components/
    Header.jsx       # fixed nav, active-section tracking, mobile drawer
    welcome.jsx      # hero
    whychooseme.jsx  # "About" section
    showcase.jsx     # projects — edit the `projects` array to add/remove
    DevToolbox.jsx   # skills grid — edit the `toolbox` object
    contactsection.jsx
    Footer.jsx
    profileCard.jsx
    Themebutton.jsx  # floating light/dark toggle
  contexts/
    ThemeContext.jsx # theme state + pre-paint init script
public/              # images (prefer .webp, ~1200px wide for project shots)
```

## Theming

Colours live as CSS variables in `globals.css` (`--background`, `--foreground`,
`--button`, …) under `:root` (light) and `.dark`. The theme class is applied to
`<html>` by an inline script before first paint, so there's no flash. Use
Tailwind's `dark:` variant for theme-specific styling — it follows the `.dark`
class, not the OS setting.

## Deploy

Deployed on [Vercel](https://vercel.com).
