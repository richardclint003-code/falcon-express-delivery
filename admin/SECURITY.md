# Falcon Admin authentication setup

The admin route is fail-closed: it does not display operational controls until an authenticated, verified, allow-listed user is returned by the configured OIDC/Auth0 tenant.

## Required provider setup

1. Create a Single Page Application in Auth0 or a compatible OIDC provider.
2. Add the deployed admin URL as an allowed callback URL and allowed logout URL, for example:
   `https://<scrubbed-url-domain>/falcon-express-delivery/admin/%60
3. Add the GitHub Pages origin as an allowed web origin:
   `<scrubbed-url-domain>
4. Edit `auth-config.js` with the tenant domain, public client ID, and exact administrator email addresses.
5. Keep client secrets out of this repository. A browser SPA uses the public client ID and Authorization Code Flow with PKCE.

## Important production limitation

GitHub Pages is static hosting. This gate controls the normal admin user interface, but sensitive shipment data and write operations must ultimately live behind an authenticated server-side API. Do not place private customer data or privileged API secrets in this repository or browser localStorage. For strong route protection, put `/admin/*` behind an access proxy such as Cloudflare Access or move the admin application to a host that enforces authentication before serving files.
