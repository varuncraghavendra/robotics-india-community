# Robotics India Community (RIC) — Website

A static, dependency-free website for Robotics India Community: black background, editorial big type, an interactive mouse-controlled robot mascot in the hero, and eight pages (Home, Initiatives, Opportunities, Partnerships, Robots, Blogs, Join Us, Contact Us).

No build step, no framework — just HTML/CSS/JS, so it deploys instantly.

## File structure

```
├── index.html            Home (hero + robot, vision/mission, moments carousel, CTA)
├── initiatives.html
├── opportunities.html
├── partnerships.html
├── robots.html
├── blogs.html
├── join-us.html
├── contact-us.html
├── css/
│   ├── style.css         Design system + header/footer/shared components
│   └── home.css          Home-page-only styles (hero, robot, carousel)
├── js/
│   ├── main.js            Header scroll state, mobile nav, scroll reveals, form UX
│   └── robot.js           Mouse-tracking / drag-to-move robot mascot
└── vercel.json
```

## Deploy to Vercel

**Option A — Vercel CLI (fastest)**
```bash
npm i -g vercel
cd ric-site
vercel
```
Follow the prompts (framework preset: "Other" / static). That's it — no build command needed.

**Option B — GitHub + Vercel dashboard**
1. Push this folder to a new GitHub repo.
2. Go to vercel.com → **Add New Project** → import the repo.
3. Framework preset: **Other**. Leave build command empty, output directory as `.` (root).
4. Deploy.

## Customizing

- **Colors / fonts / spacing** — all tokens live at the top of `css/style.css` (`:root` block). Change `--saffron`, `--circuit-blue`, `--signal-green`, etc. to retheme everything at once.
- **Copy** — every page is plain HTML; text can be edited directly in each `.html` file.
- **Robot mascot** — the SVG markup is inline in `index.html` inside `.robot-wrap`; behavior (eye-tracking, head tilt, drag, click-to-wave) is in `js/robot.js`.
- **Real photos** — the "Moments" carousel and blog/robot cards currently use gradient placeholder tiles (`.m-1`–`.m-6`, etc.). Swap in `<img>` tags or background-images once you have real photography.
- **Forms** — the newsletter/contact/join forms are front-end only (no backend). Wire them to a form service (e.g. Formspree, Resend, a Vercel serverless function) or your own API by replacing the `submit` handler in `js/main.js`.
- **Social links** — update the Discord/LinkedIn/YouTube `href`s in the footer of every page (currently placeholders).

## Notes

- Fonts (Space Grotesk, Inter, JetBrains Mono) load from Google Fonts via CDN — no local font files needed.
- Respects `prefers-reduced-motion`.
- Fully responsive, with a slide-in mobile nav under 900px.
