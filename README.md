# TrustLayer Pricing Model

An interactive unit-economics model for TrustLayer, a risk-based translation service pitched at The Boardroom 2026. It loads the base case from the pitch and recalculates ARR, margin, break-even and CAC payback as you change any assumption.

The chart shows one average customer: column width is the share of words in each tier, height is the price per word, lined is direct cost and solid is what is left. Prices and costs can be dragged on the chart. Changed inputs are kept in the URL hash, so a copied link reopens the same scenario. Print gives one page.

Live: https://idontreallyknow-20.github.io/trustlayer

## Run it

It's one static HTML file with no dependencies or build step.

```sh
npx serve .
```

Then open http://localhost:3000. Deploys to Vercel as a static site (`vercel.json` sets clean URLs and headers).

## Files

- `index.html`: the model (markup, styles and script in one file)
- `test/model.test.cjs`: checks the model against outputs captured from the first version (`node test/model.test.cjs`)
- `fonts/`: Besley and Libre Franklin, self-hosted, both SIL Open Font License
- `404.html`: not-found page
- `og.png`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`: social preview and icons
- `robots.txt`, `sitemap.xml`: crawler files

---

Built by [Joseph Leung](https://idontreallyknow-20.github.io).
