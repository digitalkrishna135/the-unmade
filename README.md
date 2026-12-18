# THE UNMADE®

**A museum of things that never existed.**

An experimental digital exhibition about impossible objects, alternate realities and ideas that have not been made yet.

## Run it on your computer

1. Install **Node.js 20 or newer** from https://nodejs.org/.
2. Open this repository in VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

```bash
npm install
npm run dev
```

5. Open **http://localhost:3000** in Chrome.

Keep the terminal running while you view the website. Press `Ctrl + C` in the terminal to stop the development server.

## Publish it online with Vercel

1. Sign in at https://vercel.com/ using your GitHub account.
2. Select **Add New → Project**.
3. Import **digitalkrishna135/the-unmade**.
4. Keep the detected framework set to **Next.js**.
5. Click **Deploy**. The current project does not need environment variables.
6. Vercel will provide a public `*.vercel.app` URL. Future pushes to `main` can deploy automatically.

## What's in the experience

- Cinematic editorial landing page and exhibition navigation
- Real-time Three.js metallic artifact with pointer response
- GSAP scroll entrances and reduced-motion handling
- Hall of Almosts with inspectable artifact records
- Anatomy Room visual explainer
- Dream Press form/material experiments
- Responsive layout and WebGL fallback

## Stack

Next.js 15, React 19, TypeScript, Three.js, GSAP, Lucide, custom CSS.

## Project status

The source code is on the `main` branch. Before sharing the site publicly, confirm that the production build succeeds and finish the Vercel deployment.
