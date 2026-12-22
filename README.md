# TechCart

A responsive static storefront demo built with HTML, CSS, and JavaScript. Product data and the shopping cart are stored locally in the browser. Checkout sends an order enquiry through WhatsApp; no online payment is processed.

## Deploy with GitHub Pages

1. Create a GitHub repository named `techcart` under `ananthojusankethkumar` and add these project files to its `main` branch.
2. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
3. Open **Actions**, enable workflows if prompted, and run **Deploy TechCart to GitHub Pages** (or push another commit to `main`).
4. When the workflow completes, the site will be available at:

   `https://ananthojusankethkumar.github.io/techcart/`

The workflow in `.github/workflows/deploy.yml` deploys the static site whenever changes are pushed to `main`. No build step or database is required.
