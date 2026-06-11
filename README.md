# Math Challenge

A simple math practice game for kids. Built with React, Material UI, and Vite. Runs as a PWA on phones and tablets.

## Gameplay

- 20 questions: one-digit addition, one-digit subtraction, two-digit addition, two-digit subtraction (5 each)
- Timer starts when the game begins
- Wrong answers add a 5-second penalty
- On-screen number pad for touch devices

## Development

```bash
npm install
npm run dev
```

## Deploy to Netlify

1. Push this folder to a Git repository
2. Connect the repo in [Netlify](https://www.netlify.com/)
3. Build settings are already configured in `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

Or deploy manually:

```bash
npm run build
# Upload the dist/ folder to Netlify
```

## Install as PWA

On mobile or tablet, open the site in Chrome/Safari and use **Add to Home Screen** to install the app.
