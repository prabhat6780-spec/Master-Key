import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App, { routeLoaders } from './App';
import './styles/index.css';

function matchRouteLoader(pathname) {
  if (pathname === '/') return routeLoaders.home();
  if (pathname === '/air-coolers') return routeLoaders.airCoolers();
  if (pathname.startsWith('/air-coolers/')) return routeLoaders.productDetail();
  if (pathname === '/compare') return routeLoaders.compare();
  if (pathname === '/cooling-technology') return routeLoaders.coolingTechnology();
  if (pathname === '/about') return routeLoaders.about();
  if (pathname === '/dealer-enquiry') return routeLoaders.dealerEnquiry();
  if (pathname === '/support') return routeLoaders.support();
  if (pathname === '/contact') return routeLoaders.contact();
  if (pathname === '/blog') return routeLoaders.blogList();
  if (pathname.startsWith('/blog/')) return routeLoaders.blogArticle();
  if (pathname === '/privacy-policy') return routeLoaders.privacyPolicy();
  if (pathname === '/terms-and-conditions') return routeLoaders.terms();
  return routeLoaders.notFound();
}

async function mount() {
  const container = document.getElementById('root');
  const hasPrerendered =
    container &&
    container.innerHTML.trim() !== '' &&
    !container.innerHTML.includes('<!--app-html-->');

  // Preload the active route chunk before hydrating pre-rendered HTML to prevent hydration suspense flicker
  await matchRouteLoader(window.location.pathname).catch(() => {});

  const tree = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );

  if (hasPrerendered) {
    hydrateRoot(container, tree);
  } else {
    createRoot(container).render(tree);
  }
}

mount();
