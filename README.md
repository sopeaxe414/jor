# Jordan — Informational Website (English)

A complete static website about Jordan (English). Includes responsive layout, image gallery, pages for history and culture, and a 3D waving flag using Three.js.

## Features
- Homepage with hero, facts, highlights and 3D flag.
- History and Culture pages with rich English content.
- Responsive CSS and lightweight JavaScript.
- Gallery that uses Unsplash dynamic images (no uploads required).
- Deployable as a static site (GitHub Pages, Netlify, Vercel).

## How to run locally
1. Clone or copy files into a folder.
2. From the folder run a simple HTTP server (recommended):
   - Python 3: `python -m http.server 8000`
   - Node (http-server): `npx http-server -p 8000`
3. Open `http://localhost:8000` in your browser.

## Deployment
- **GitHub Pages**: push to a repo, then Settings > Pages > Deploy from branch main (or gh-pages).
- **Netlify / Vercel**: connect your GitHub repo and deploy (automatic builds not required for static).

## Assets & Images
- Images are loaded from Unsplash dynamic URLs (e.g `https://source.unsplash.com/1600x900/?petra`) — they return royalty-free photos for embedding.
- 3D flag uses the flag image URL as texture.

## Notes
- No build step required.
- To replace images with local files, put them in `/assets/images/` and update the `src` attributes in the HTML files.

## License
MIT License (see LICENSE).
