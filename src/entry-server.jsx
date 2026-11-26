import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { CompareProvider } from './context/CompareContext';
import { HeadContext, serializeHeadTags } from './components/seo/SeoHead';
import { SyncAppRoutes } from './routes/AppRoutes';

export function render(url) {
  const headCollector = { title: '', metas: [], links: [], schemas: [] };

  const html = renderToString(
    <HeadContext.Provider value={headCollector}>
      <StaticRouter location={url}>
        <CompareProvider>
          <Layout>
            <SyncAppRoutes />
          </Layout>
        </CompareProvider>
      </StaticRouter>
    </HeadContext.Provider>
  );

  const head = serializeHeadTags(headCollector);
  return { html, head };
}
