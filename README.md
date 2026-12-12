# Jasrajsinh Jethwa — Interactive 3D Portfolio

Personal developer portfolio built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Three.js**, and **React Three Fiber**.

## Highlights
- **Interactive 3D Hero Mascot (`public/models/mascot.glb`):**
  - Grounded on a rotating glowing 3D pedestal with studio `<Environment>` lighting and `OrbitControls` 360° drag rotation.
  - Real-time GPU vertex shader (`onBeforeCompile`) animates a side-to-side **"Hi"** wave at the top, transitions smoothly into a back-and-forth **"Follow me!"** beckon as the character rotates `180°` on scroll, and fades cleanly into the Career section.
- **Scroll-Driven Career & Qualifications Timeline:**
  - `Zignuts Technolab` (`FEB 2024 – OCT 2026`) → `Adri IT Solutions` (`APR – MAY 2023`) → `Government Engineering College (GEC), Modasa` (`2020 – 2024`, CGPA `7.98 / 10`).
- **6 Non-Overlapping Production & Full-Stack Projects:**
  - Freightro, Rubato, Co-Tasker, AI-Powered Semantic Search & Automation, Label, and Wordle Clone — with both Carousel and All-Grid views.
- **Categorized Tech Stack & Direct Contact:**
  - Topic-preset `mailto:` composer, one-click email copy, and social links.

## Tech Stack
- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **3D & Shaders:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), custom GLSL vertex deformation
- **Styling:** Tailwind CSS

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Before Pushing / Deploying
1. Update your `linkedin` and `github` URLs inside `src/data/resume.ts`.
2. (Optional) Swap in any custom rigged `.glb` at `public/models/mascot.glb` or update `public/models/mascot-manifest.json`.
3. Push to GitHub and import into [Vercel](https://vercel.com/) for zero-config deployment.
