// literarylauncher.pages.dev: ana sayfa bu paketten açılır. /d/*, /yetkili, /panel destek sunucusuna; indirme ve /surum launcher sunucusuna; /loo/* Loo sunucusuna; kalanı grimmc.com'a.
export default {
  async fetch(req, env) {
    const u = new URL(req.url), y = u.pathname;
    if (y.startsWith('/d/') || y === '/yetkili' || y === '/panel') return env.DESTEK.fetch(req);
    if (y === '/LiteraryLauncher-Kurulum.exe' || y === '/surum') return env.KANAT.fetch(req);
    if (y.startsWith('/loo/')) return env.LOO.fetch(req);
    const r = await env.ASSETS.fetch(req);
    if (r.status !== 404) return r;
    return /\.[a-z0-9]{2,5}$/i.test(y) ? r : Response.redirect('https://grimmc.com' + y + u.search, 302);
  },
};
