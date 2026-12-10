# Anant Palve · Personal website

A personal portfolio covering cybersecurity, AI systems, defense technology, and financial systems.

**Live site** — [anantp.pages.dev](https://anantp.pages.dev/)

![Portfolio homepage](docs/screenshots/hero.jpg)

## Features

- Responsive black, white, and gray design.
- Name typing animation with a blinking cursor.
- A rotating 3D cube lattice with subtle signals moving along its edges.
- Project summaries, technology lists, GitHub links, and a downloadable résumé.
- Reduced-motion support and animation pausing when the lattice is offscreen or the page is hidden.

## Repository structure

```text
personal-website/
├── dist/
│   ├── index.html                 # Content, project links, and lattice markup
│   ├── style.css                  # Layout, typography, and responsive styles
│   ├── script.js                  # Name typing and scroll reveals
│   ├── lattice.js                 # Cube rotation, projection, and signal animation
│   └── mark.svg                   # Cube favicon
├── docs/
│   ├── screenshots/
│   │   ├── hero.jpg
│   │   ├── projects.jpg
│   │   └── interests.jpg
│   └── linkedin-post.md
├── .gitignore
└── README.md
```

The editable static site lives directly in `dist/`. It requires no build step or package installation.

## Run locally

From the repository root, start a local server with Python 3.

```sh
python -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000/). Stop the server with Ctrl+C.

## Edit the site

- Update biography, projects, interests, and technology lists in `dist/index.html`.
- Change the design in `dist/style.css`.
- Adjust typing timing in `dist/script.js`.
- Adjust rotation and signal timing in `dist/lattice.js`.
- The résumé link points to the PDF on the live site. The PDF is excluded from this repository.

The cube starts with eight vertices at the corners of a unit cube. Rigid rotation and orthographic projection preserve its 3D proportions. Signals interpolate along the projected edges, so they remain attached as the cube turns.

## Publish to Cloudflare Pages

The live `anantp` project uses Cloudflare Pages Direct Upload. A GitHub push saves source changes. Publication is a separate step.

1. Open the `anantp` project in Cloudflare under Workers & Pages.
2. Choose **Create deployment** and **Production**.
3. Upload the contents of `dist/`, or a ZIP with `index.html` at its root.
4. Choose **Save and deploy** and verify the live site.

When updating the existing live site, include your local `anant-palve-resume.pdf` in the upload if you want to retain that résumé URL. Cloudflare deploys the uploaded files as a complete site snapshot. Keep the PDF outside GitHub and copy it into `dist/` locally before publishing.

For a new project using Git integration, select this repository, leave the build command empty, and set the output directory to `dist`. Cloudflare requires a new Pages project to switch from Direct Upload to Git integration. See the [Cloudflare Direct Upload guide](https://developers.cloudflare.com/pages/get-started/direct-upload/).

## Screenshots

Screenshots of the published site are in `docs/screenshots/`. Suggested LinkedIn image order is hero, projects, then interests. The post draft is in `docs/linkedin-post.md`.
