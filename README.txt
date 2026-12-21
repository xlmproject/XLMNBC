NBC TOKEN — CLOUDFLARE PAGES PACKAGE

Files:
- index.html, styles.css, script.js: responsive token website
- assets/nbc-logo.png: square token logo for website and metadata
- assets/nbc-hero.png: hero artwork
- stellar.toml: Stellar asset metadata
- _headers: serves the TOML with a plain-text content type

Deploy:
1. Upload the contents of this ZIP to a Cloudflare Pages project named xlmnbc.
2. The site should be available at https://xlmnbc.pages.dev/.
3. Copy stellar.toml to the .well-known/ directory so it is served at:
   https://xlmnbc.pages.dev/.well-known/stellar.toml
   (If using direct-upload, create the .well-known folder and place stellar.toml inside it.)
4. Verify the logo URL and TOML URL after deployment.

Important:
- The Trade buttons open https://stellarterm.com, as requested. They do not preselect
  an NBC market pair because no verified NBC trading-pair URL was supplied.
- The website cannot guarantee perpetual hosting; Cloudflare account, service, and
  domain availability are subject to Cloudflare's terms and continued operation.
- Token holders control assets in their own Stellar accounts, subject to network rules
  and any issuer-level controls. This package does not establish legal ownership terms
  or guarantee that a buyer has unrestricted rights.
- Verify the issuer and asset details on Stellar before publishing or trading.
