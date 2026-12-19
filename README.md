# Anni Drumm — Portfolio

Nordic by nature. Digital by passion.

A bilingual personal portfolio built with Next.js, React and CSS. Includes a project overview, a short introduction, an about section and contact links.

## Local development

Requires Node.js 20+.

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
```

Next.js exports the static site to `out/`.

## Deploy on Vercel

1. Create a GitHub repository and upload the extracted source files at its root.
2. In Vercel, create a new project and import that repository.
3. Choose Next.js as the framework preset and keep the repository root as the root directory.
4. Use the default build settings and deploy. No environment variables or API keys are required for the portfolio itself.
5. Share the production URL from the deployed project.

The English/German preference is stored in the browser. Project covers are local static WebP images. The project demo links point to their original deployments.

Copy and project details: `app/page.jsx`
Design and responsive layout: `app/globals.css`
