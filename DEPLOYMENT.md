# Ravi Chauhan Portfolio Hosting

The portfolio is live at [ravichauhan35626-ops.github.io](https://ravichauhan35626-ops.github.io/). GitHub Actions automatically builds and publishes updates pushed to `main` using `.github/workflows/deploy.yml`.

## Add a .com.np domain

1. `ravichauhan.com.np` currently appears available. Apply at [register.com.np](https://register.com.np/); the registrar requires a personal domain to be based on the applicant's legal name and supporting identity documents.
2. After the registrar approves the domain and it is under your control, add it under **Repository Settings > Pages > Custom domain**.
3. Configure GitHub Pages DNS records with a DNS provider, then submit that provider's nameservers in the domain's **Edit DNS** page at register.com.np. Follow [GitHub's custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) for current DNS values.
4. Add the approved domain to `public/CNAME` and push the change. DNS propagation can take 24-48 hours; after GitHub verifies the domain, enable **Enforce HTTPS** in Pages settings.

Domain registration and DNS changes must be completed from your own registrar account.
