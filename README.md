# Portfolio

React + Vite + Framer Motion. Dark glass design with orange and yellow accents.

## Run it
```bash
npm install
npm run dev      # opens at http://localhost:5173
npm run build    # production build in /dist
```

## Where to edit
- `src/data.js` : your name, email, links, experience, skills and projects
- `src/components/` : one file per section (Hero, About, Experience, Skills, Projects, Contact)
- `src/styles.css` : colors are the variables at the top (`--or` orange, `--ye` yellow)
- Photo: put an image in `public/` and set `PHOTO` in `src/components/Hero.jsx`

## Deploy free
- Vercel: import the GitHub repo, framework "Vite", deploy.
- GitHub Pages: the workflow in `.github/workflows/deploy.yml` builds and publishes `dist` whenever you push to `main`. In the repository settings, set Pages source to **GitHub Actions**.
