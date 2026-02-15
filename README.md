# For My Love ❤️

A romantic surprise website built with **React (Vite)** and **Tailwind CSS**.

## Features

- Mobile-first responsive romantic UI
- Hero, love letter, memories gallery, countdown, reasons list, final surprise
- Floating hearts background animation
- Typing effect for love letter
- Modal image viewer with hover zoom
- Anniversary countdown with custom date input
- Confetti effect + full-screen surprise message
- Background music triggered by first interaction
- Hidden easter egg after 5 heart clicks
- Animated cursor and loading screen
- Smooth scroll navigation + custom scrollbar

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Customize Content

Edit `src/config.js`:

- Text content
- Gallery images
- Countdown default date
- Music URL
- Reasons list

## Deploy on Vercel

1. Push this folder to GitHub.
2. Open Vercel and click **Add New Project**.
3. Import the repo.
4. Framework preset: **Vite** (auto-detected).
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click **Deploy**.

## Deploy on Netlify

1. Push this folder to GitHub.
2. In Netlify, click **Add new site** > **Import an existing project**.
3. Select the repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click **Deploy site**.

## Folder Structure

```text
src/
  components/
  App.jsx
  config.js
  index.css
  main.jsx
```
