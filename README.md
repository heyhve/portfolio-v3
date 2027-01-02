# Portfolio

Use Node.js 20.19.x or 22.12+ and npm.

- Install dependencies with `npm ci`.
- Start development with `npm run dev`.
- Run `npm run build` followed by `npm run preview` to test production output.
- Run `npm test` to build and check all eight pages.
- Publish from `main` with `npm run deploy`. This builds the site and publishes the generated files to `gh-pages`.

Vite renders the components in `src/PortfolioSite.jsx` into static HTML for
`/`, `/about`, `/contact`, `/articles/`, `/projects/`, `/projects/aube`, `/projects/prompt-lab`, and `/projects/batiscrib`. Production hosting must resolve extensionless
paths to their matching HTML files. Navigation and content work without
JavaScript. The browser script handles below-the-fold reveals and loads
PostHog in production after the page loads.

Check all eight routes at mobile and desktop widths after layout changes.
Run Lighthouse against the preview server, since the development server
doesn't include analytics.
