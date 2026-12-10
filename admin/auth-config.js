window.FALCON_AUTH_CONFIG = {
  // Create a Single Page Application in your OIDC/Auth0 provider and replace these values.
  domain: "YOUR_AUTH0_DOMAIN",
  clientId: "YOUR_AUTH0_CLIENT_ID",
  authorizationParams: {
    redirect_uri: window.location.origin + window.location.pathname,
    audience: "",
    scope: "openid profile email"
  },
  // Only these verified email addresses may open the console.
  allowedEmails: ["YOUR_ADMIN_EMAIL@example.com"]
};
