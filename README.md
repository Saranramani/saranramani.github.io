# Saranprabhakaran Ramani · Portfolio

Personal portfolio built with **React 19 + Vite 7 + Framer Motion**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Edit content

Everything you'd want to change lives in **`src/data.js`**: profile, stats, project, achievements, skills.
Replace `public/resume.pdf` to update the résumé download.

## Deploy to GitHub Pages (free)

1. Create a public repo on your personal GitHub, ideally named `<your-username>.github.io`.
2. Push this folder to the `main` branch.
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Every push to `main` builds and deploys automatically (`.github/workflows/deploy.yml`).

Your site: `https://<your-username>.github.io/` (or `https://<your-username>.github.io/<repo-name>/` for any other repo name; it works for both without changes).

## Structure

```
src/
  data.js              ← all content
  styles.css           ← theme (dark + light) and layout
  App.jsx
  components/
    Background.jsx     ← aurora, particle network, cursor spotlight
    Nav.jsx            ← floating nav, theme toggle, mobile menu
    Hero.jsx           ← headline + animated tech orbit
    Sections.jsx       ← About, Work, Experience, Skills, Contact, Footer
    TechIcon.jsx, Icons.jsx, ui.jsx
```
