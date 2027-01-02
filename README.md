# Anni Drumm — Portfolio

*Nordic by nature. Digital by passion.*

[**View the live portfolio — annidrumm.vercel.app**](https://annidrumm.vercel.app/)

[![Anni Drumm portfolio cover — Mindful Journal, Recipe Search and Influencer Finder](docs/portfolio-cover.webp)](https://annidrumm.vercel.app/)

A bilingual personal portfolio built with Next.js, React and CSS.

My approach to product management is shaped by my experience in healthcare, design and frontend development. I enjoy understanding what people need and turning ideas into useful digital products — a perspective I bring to my work in digital health.

## Selected projects

- [Health in Minutes](https://health-in-minutes.vercel.app/) — digital health, health literacy and practical everyday health suggestions ([source](https://github.com/annidrumm/health-in-minutes))
- [Mindful Journal](https://my-mindful-journal.vercel.app/) — digital health, needs-based reflection and everyday recovery ([source](https://github.com/annidrumm/mindful-journal))

## Product iterations from earlier development projects

- [Recipe Search](https://daily-recipe-search.vercel.app/) — responsive frontend development and recipe data from a REST API ([source](https://github.com/annidrumm/recipe-api))
- [Influencer Finder](https://influencer-finder.vercel.app/) — final project for my software development training (2020), revisited through desktop optimisation (1.2) and niche discovery (1.3) ([source](https://github.com/annidrumm/influencer-finder))

Health in Minutes and Mindful Journal are the main product case studies, available in English and German. They explain the product challenge, intended audience, learning hypotheses, priorities, product decisions, prototype refinements and possible next steps. The prototypes use fictional data. They are personal portfolio projects rather than planned product launches; initial user feedback would be exploratory, not formal validation. Both digital health case studies include illustrative comparisons between versions 1.0 and 2.0. Recipe Search and Influencer Finder also have product case studies that document the development decisions. Influencer Finder includes an [archived version 1.1](https://influencer-finder-hpfm-git-archive-v1-1-annidrumms-projects.vercel.app/) for comparison. Each project links directly to its live demo and source code.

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

The English/German preference is stored in the browser. Project covers are local static WebP images. The project demo links point to their original deployments. Case studies open as native dialogs with keyboard focus management within the portfolio, rather than external pages.

- Copy and project details: `app/page.jsx`
- Design and responsive layout: `app/globals.css`
