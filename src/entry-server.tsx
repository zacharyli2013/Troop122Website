import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { App } from './App';
import { BASE_PATH, ROUTER_BASENAME } from './lib/base';

export function render(url: string): string {
  // StaticRouter expects the location to include the router basename (if any)
  // so that <Link> renders the same prefixed hrefs as the client build.
  const location = ROUTER_BASENAME ? `${BASE_PATH.replace(/\/$/, '')}${url}` : url;
  return renderToString(
    <StaticRouter basename={ROUTER_BASENAME} location={location}>
      <App />
    </StaticRouter>,
  );
}

// Re-exported so the prerender script can build page heads and the sitemap
// from the same source as the client application.
export { headHtml, metaForPath, SITEMAP_ROUTES } from './lib/seo';
export { SITE_URL } from './content/site';
