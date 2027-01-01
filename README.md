# Portfolio

Personal portfolio of Snaehath P, live at **https://snaehath.github.io/portfolio/**.

Built with React 19, TypeScript, Tailwind CSS 4 and Vite. Available in English and German, with light and dark themes.

## Develop

```bash
npm ci
npm run dev      # local server
npm run lint
npm run build    # type-check and build to dist/
```

Pushing to `main` deploys to GitHub Pages.

## Update the content

| What | Where |
| --- | --- |
| Experience, projects, skills, education | `src/lib/data.ts` (each text has an `en` and a `de` version) |
| Interface labels in German | `src/messages/de.json` (the key is the English text) |
| Resume | `public/resume.pdf` |
| Project screenshots | `public/projects/` |
| Hero voice (made with Chirrup) | `public/audio/voice.mp3`, with its waveform and word timings in `src/lib/voice.json` |
| Link preview image | `public/og.png` |

A project appears on the main page when it has a `featured` block, under "Models" or "Products" depending on its `kind`; all others are listed under "View all projects".
