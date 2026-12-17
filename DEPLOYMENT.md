# Ravi Chauhan Portfolio Hosting

The portfolio is live at [ravichauhan35626-ops.github.io](https://ravichauhan35626-ops.github.io/). GitHub Actions automatically builds and publishes updates pushed to `main` using `.github/workflows/deploy.yml`.

## Custom domain: `ravichauhan.com.np`

The approved domain is configured in `public/CNAME`, which the deployment workflow publishes with the site. To finish connecting it:

1. In **Repository Settings > Pages**, set the custom domain to `ravichauhan.com.np`.
2. In Cloudflare, configure the DNS records required for GitHub Pages. Use [GitHub's custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) for the current record values.
3. Wait for DNS propagation and GitHub's domain verification, then enable **Enforce HTTPS** in Pages settings.

GitHub Pages settings and Cloudflare DNS changes must be completed from your own accounts.
