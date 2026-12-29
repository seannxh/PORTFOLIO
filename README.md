# Sean Noh's portfolio

My portfolio site: https://portfolio-rij8.onrender.com

Built with React, TypeScript and Vite, with plain CSS.

## Change something

- **Words, links and projects:** all in `src/content.ts`.
- **Colours and layout:** `src/styles.css`. The site's colours are the variables at the top.
- **The small demos beside each project:** `src/demos`, one file each. They use sample data and call no server.
- **Resume:** replace `public/snohwres.pdf` and keep the file name, so old links still work.

## Run it

```bash
npm install
npm run dev
```

| Command | Does |
|---|---|
| `npm run build` | Production build in `dist` |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |

Render builds and publishes `main` on every merge.
