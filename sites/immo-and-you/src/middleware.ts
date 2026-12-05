import { defineMiddleware } from "astro:middleware";

// Solange die GitHub-App für das CMS nicht eingerichtet ist, wirft Keystatic online einen 500-Fehler.
// Stattdessen zeigen wir einen verständlichen Hinweis (Einrichtung: docs/07-cms.md).
export const onRequest = defineMiddleware(async (context, next) => {
  const isCmsApi = context.url.pathname.startsWith("/api/keystatic");
  try {
    const response = await next();
    if (isCmsApi && response.status === 500) return setupHint();
    return response;
  } catch (error) {
    if (isCmsApi) {
      console.error(error);
      return setupHint();
    }
    throw error;
  }
});

function setupHint() {
  const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>CMS noch nicht eingerichtet</title>
<style>body{font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1.5rem;line-height:1.6;color:#1b1f24}code{background:#f4f5f7;padding:.1rem .3rem;border-radius:.25rem}</style></head>
<body><h1>CMS noch nicht eingerichtet</h1>
<p>Die Online-Anmeldung für das CMS ist noch nicht freigeschaltet: Die Zugangsdaten der GitHub-App fehlen oder sind falsch.</p>
<p>Einrichtung: <code>docs/07-cms.md</code>, Abschnitt „Einmalige Einrichtung der Online-Pflege“.</p>
<p><a href="/">Zur Startseite</a></p></body></html>`;
  return new Response(html, { status: 503, headers: { "content-type": "text/html; charset=utf-8" } });
}
