# Anni Drumm — Portfolio

*Nordic by nature. Digital by passion.*

[**View the live portfolio — annidrumm.vercel.app**](https://annidrumm.vercel.app/)

[![Anni Drumm portfolio cover — Mindful Journal, Recipe Search and Influencer Finder](docs/portfolio-cover.webp)](https://annidrumm.vercel.app/)

A bilingual personal portfolio built with Next.js, React and CSS.

My approach to product management is shaped by my experience in healthcare, design and frontend development. I enjoy understanding what people need and turning ideas into useful digital products — a perspective I bring to my work in digital health.

## Selected projects

- [Health in Minutes](https://health-in-minutes.vercel.app/) — health literacy, microlearning and user-centred product design
- [Mindful Journal](https://my-mindful-journal.vercel.app/) — digital health and interactive prototyping
- [Recipe Search](https://daily-recipe-search.vercel.app/) — nutrition and frontend development
- [Influencer Finder](https://influencer-finder.vercel.app/) — design and software development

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

## Deployment

The portfolio is deployed on Vercel at [annidrumm.vercel.app](https://annidrumm.vercel.app/). No environment variables or API keys are required for the portfolio itself.

The English/German preference is stored in the browser. Project covers are local static WebP images. The project demo links point to their original deployments.

- Copy and project details: `app/page.jsx`
- Design and responsive layout: `app/globals.css`
