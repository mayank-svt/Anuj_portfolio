# Anuj Malviya Portfolio

A React and Vite portfolio for video editing and visual storytelling work.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it with `npm run preview`.

## Project content

- `src/components/` contains the portfolio sections and UI.
- `src/data/projects.js` contains project titles, categories, thumbnails, and video URLs.
- `public/images/` contains the hero, page background, project thumbnails, and software logos.
- Project videos are served from ImageKit; update their complete URLs in `src/data/projects.js`.

Video cards play muted previews on hover. Clicking a video opens fullscreen playback with audio where the browser supports fullscreen. The page background remains fixed while scrolling.

Do not commit passwords, tokens, or other credentials. The local `password files/` folder is intentionally ignored by Git.
