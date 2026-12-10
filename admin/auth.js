(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('auth-pending');
  const cfg = window.FALCON_AUTH_CONFIG || {};
  const login = document.getElementById('authLogin');
  const setup = document.getElementById('authSetup');
  const app = document.getElementById('adminApp');
  const message = document.getElementById('authMessage');
  const loginButton = document.getElementById('loginButton');
  const logoutButton = document.getElementById('logoutButton');
  const userLabel = document.getElementById('authUser');

  function configured() {
    return cfg.domain && cfg.clientId &&
      !cfg.domain.includes('YOUR_') && !cfg.clientId.includes('YOUR_') &&
      Array.isArray(cfg.allowedEmails) && cfg.allowedEmails.length > 0 &&
      !cfg.allowedEmails.some(x => x.includes('YOUR_'));
  }
  function show(el) { [login, setup, app].forEach(x => x.hidden = true); el.hidden = false; root.classList.remove('auth-pending'); }
  function deny(text) { message.textContent = text; show(login); }

  if (!configured()) {
    show(setup);
    return;
  }
  if (typeof createAuth0Client !== 'function') {
    deny('Authentication service could not be loaded. Refresh the page or contact the administrator.');
    return;
  }

  (async () => {
    try {
      const client = await createAuth0Client({
        domain: cfg.domain,
        clientId: cfg.clientId,
        authorizationParams: cfg.authorizationParams,
        cacheLocation: 'memory',
        useRefreshTokens: false
      });
      if (location.search.includes('code=') && location.search.includes('state=')) {
        await client.handleRedirectCallback();
        history.replaceState({}, document.title, location.pathname);
      }
      if (!(await client.isAuthenticated())) {
        loginButton.addEventListener('click', () => client.loginWithRedirect(cfg.authorizationParams));
        show(login);
        return;
      }
      const user = await client.getUser();
      const email = String(user?.email || '').toLowerCase();
      const allowed = cfg.allowedEmails.map(x => String(x).toLowerCase());
      if (!user?.email_verified || !allowed.includes(email)) {
        await client.logout({ logoutParams: { returnTo: location.origin + location.pathname } });
        return;
      }
      userLabel.textContent = user.name || user.email;
      logoutButton.addEventListener('click', () => client.logout({ logoutParams: { returnTo: location.origin + location.pathname } }));
      show(app);
      window.dispatchEvent(new Event('falcon-admin-authenticated'));
    } catch (error) {
      console.error(error);
      deny('Sign-in could not be completed. Check the authentication configuration and try again.');
    }
  })();
})();
