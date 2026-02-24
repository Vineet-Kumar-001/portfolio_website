# AIML Engineer Portfolio

Personal portfolio site for an AI/ML engineer, with a bold hero section, an interactive 3D canvas, and content tailored for hiring managers and collaborators.

## Overview

This is a single-page, static site built with plain HTML/CSS/JavaScript and a small three.js scene embedded in the hero section.

- **Hero**: Strong headline, concise summary, call-to-action buttons, and an interactive 3D constellation that responds to pointer movement.
- **About**: Short narrative explaining how you think and work, written in clear, human-friendly microcopy.
- **Skills & Stack**: Practical, resume-ready breakdown of modeling, MLOps, systems, and tools.
- **Projects**: Three example case-study style projects, easy to adapt to your real work.
- **Experience**: Timeline-style summary of roles and impact.
- **Collaboration & Contact**: How you like to work, plus clear CTAs for hiring managers and collaborators.

## Getting started

1. Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).
2. Ensure you have an internet connection so the three.js CDN import and Google Fonts can load.

You don't need any build tools or a backend — everything runs client-side.

## Customisation

Update the following to make the portfolio your own:

- **Name & role**: In `index.html`, change the occurrences of `Your Name` and adjust the subtitle/role text.
- **Contact**: Replace `you@example.com` and the placeholder social links in the Contact section.
- **Projects & experience**: Rewrite the project descriptions, tags, and timeline items with your actual work.

If you want to host it:

- You can serve this folder using any static hosting (GitHub Pages, Netlify, Vercel, etc.).

## Notes

- The 3D hero uses a dynamic `import()` from the unpkg CDN for `three.module.js`. If WebGL or the network import fails, the rest of the site still works; only the 3D visual is skipped.

