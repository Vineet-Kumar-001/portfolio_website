# Vineet Kumar · AIML Portfolio (Next.js)

Next.js version of my AIML portfolio: bold hero with a 3D scene, clear microcopy for hiring managers and collaborators, project case studies, and a simple contact backend ready for SendGrid.

## Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **UI**: React 18, Tailwind CSS
- **3D**: React Three Fiber + `@react-three/drei` on top of `three`
- **Animation**: OrbitControls for interactive 3D (Framer Motion / GSAP can be added later)
- **Backend**: Next.js route handler for contact (`/api/contact`)
- **Deploy target**: Vercel

## Folder structure (high level)

```text
next-aiml-portfolio/
  app/
    layout.tsx          # Root layout + sticky header
    page.tsx            # Main landing page (hero + sections)
    globals.css         # Tailwind + base styles
    api/
      contact/route.ts  # Contact form backend (SendGrid-ready)
    projects/
      page.tsx                     # Projects grid
      news-sentiment/page.tsx      # Case study 1
      anomaly-detection/page.tsx   # Case study 2
      recsys/page.tsx              # Case study 3
  components/
    Header.tsx          # Logo + nav
    HeroSection.tsx     # r3f 3D hero section
  package.json
  tailwind.config.js
  next.config.mjs
  tsconfig.json
```

## Running locally

```bash
cd next-aiml-portfolio
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Contact backend (SendGrid-ready)

The form in the **Contact** section posts to `/api/contact`.

- Handler: `app/api/contact/route.ts`
- Shape:
  - Accepts `email` and `message` from a POSTed `<form>`.
  - Validates inputs and redirects back to `/?sent=1` on success.
  - Contains a clearly marked TODO showing where to plug in SendGrid (or any email provider) using an API key from environment variables (e.g. `SENDGRID_API_KEY`).

## Deployment (Vercel)

This project works out-of-the-box on Vercel:

1. Push the repo to GitHub.
2. In Vercel, **Import Project** and choose this folder as the root (`next-aiml-portfolio`).
3. Default settings are usually enough:
   - Build command: `next build`
   - Output directory: `.next`
4. (Optional) Add env vars for SendGrid under Project Settings → Environment Variables.

Vercel will give you preview URLs on every push plus a production URL once you promote a deployment.

## Performance & a11y notes

- The hero 3D scene is loaded via `dynamic()` with `ssr: false`, so 3D only runs on the client and does not block the initial server-rendered content.
- The scene uses a modest number of points and lightweight materials to keep animation smooth on typical laptops and phones. If you see FPS drops, lower the point count in `HeroSection.tsx`.
- Basic accessibility:
  - Semantic headings (`h1`/`h2`/`h3`) and logical section order.
  - Clear text contrast on a dark background.
  - Focusable links/buttons with visible focus via Tailwind defaults.

