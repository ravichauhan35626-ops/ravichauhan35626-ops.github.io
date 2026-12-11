# Publish Ravi's portfolio

## GitHub Pages

1. Confirm your GitHub username is exactly `ravichauhan35626-ops`.
2. Create a public repository named `ravichauhan35626-ops.github.io` under that account.
3. In the VS Code terminal, from this project folder, run:

   ```powershell
   git init -b main
   git add .
   git commit -m "Publish portfolio"
   git remote add origin https://github.com/ravichauhan35626-ops/ravichauhan35626-ops.github.io.git
   git push -u origin main
   ```

4. In the repository, open **Settings > Pages** and set the source to **GitHub Actions**.
5. The workflow at `.github/workflows/deploy.yml` builds and publishes the site. Its default address will be `https://ravichauhan35626-ops.github.io`.

## Add a .com.np domain

1. Check availability and apply for your chosen name at [register.com.np](https://register.com.np/). The registrar requires a personal domain to be based on the applicant's legal name and asks for an accepted identity document.
2. After approval, add the domain under **Repository Settings > Pages > Custom domain**.
3. Configure the GitHub Pages DNS records with a DNS provider, then submit that provider's nameservers in the domain's **Edit DNS** page at register.com.np. Use [GitHub's custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) for the current DNS record values.
4. Add the approved name to a `public/CNAME` file in this project and push the change. DNS changes may take up to 24-48 hours; once GitHub verifies the domain, enable **Enforce HTTPS** in Pages settings.

You need to create the GitHub repository and domain registration using your own accounts. Neither is connected in this workspace yet.
