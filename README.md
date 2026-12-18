# Mahek Kidwai — Updated PM Portfolio (Free Vercel Setup)

## What's Inside
- `index.html` — Navigation (`About`, `Projects`, `Prototypes`, `Contact`) with light mode default + dark mode toggle.
- `styles.css` — Clean, modern, responsive design.
- `app.js` — Reads everything dynamically from `projects.json`.
- `projects.json` — **The only file you need to edit** to change text, add projects, or wire up images.

## How Vercel Knows Where Each Image Goes
Vercel doesn't guess—you match each image filename in `projects.json`:
1. Create a folder named `images` inside your GitHub repo and upload your clean screenshots (e.g., `breexi.png`, `hippocrates.png`, `roavios.png`, `docec.png`, `headshot.jpg`).
2. In `projects.json`, change `"image": ""` to `"image": "images/breexi.png"` on that exact project.
3. For your profile photo in `index.html`, replace `<div class="avatar-inner">MK</div>` with `<div class="avatar-inner"><img src="images/headshot.jpg" alt="Mahek Kidwai"></div>`.

## Confidentiality Reminder Before Publishing
Your Drive file `Klovertech_Production_Delivery_Plan.pdf` is marked **Confidential - Engineering Planning**. Keep your public **BREEXI** case study focused on your PM process, timeline structure, and decisions—avoid uploading private repo names, raw client recordings (`client communication.mp4`), or sensitive screenshots directly to a public GitHub repo.
