# SENSO

[Live site](https://aghapoorhanan.github.io/senso/)

SENSO is a fictional fine-dining restaurant website for a design and development portfolio. The site includes a cinematic hero, 24-item Italian menu, browser-local ordering, reservation and private dining forms, an accessible gallery, and a demo newsletter.

## Run locally

Use Node.js 22.12 or later and npm. From this folder, run:

```sh
npm install
npm run dev
```

Open the Local URL printed by Vite. Create and serve the production build with:

```sh
npm run build
npm run preview
```

The build runs TypeScript checks and outputs a self-contained static site to `dist/`. React Router uses hash-based section navigation and Vite uses a relative base, so the same build can run from a domain root or a repository subdirectory.

## Deploy

### Cloudflare Pages

Connect the source repository to a new Pages project. Set the build command to `npm run build`, the build output directory to `dist`, and the project root to the folder containing `package.json`. Set the build environment to a supported Node version, such as Node 22. For a direct upload, build locally and upload the contents of `dist/` through the Pages dashboard. [Vite static deployment guide](https://vite.dev/guide/static-deploy.html)

### GitHub Pages

In the repository's **Settings → Pages**, choose **GitHub Actions**. Use the workflow below and keep Vite's relative base. If SENSO is in a subdirectory, set the workflow's build working directory and artifact path accordingly. [Vite GitHub Pages deployment guide](https://vite.dev/guide/static-deploy.html#github-pages)

```yaml
name: Deploy Senso
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - uses: actions/configure-pages@v5
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
        id: deployment
```

Once you choose a public URL, update the social preview image to an absolute URL and add that domain's canonical URL and sitemap. The structured data marks SENSO as fictional.

## Demonstration data

Only dish IDs and quantities persist in LocalStorage. Customer details are used in the active form and are discarded on completion. Checkout, reservations, and private inquiries produce demo confirmations in the browser. The menu prices are sample EUR amounts and fulfillment adds a €6.00 sample delivery fee. Checkout never requests a payment method.

## Verification

The build includes a TypeScript check. To rerun the Chromium smoke tests while Vite is serving:

```sh
python -m pip install playwright
python -m playwright install chromium
python qa/browser-smoke.py --url http://127.0.0.1:5173/ --screenshots ../
```

The smoke test checks seven viewport widths, hero playback and reduced motion, section navigation, menu filters and search, menu details, cart persistence and totals, all four demo forms, gallery navigation, browser errors, and image loading. See [QA results](QA.md) and [asset notes](ASSETS.md).
