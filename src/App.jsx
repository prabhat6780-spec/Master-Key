import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { CompareProvider } from './context/CompareContext';

export const routeLoaders = {
  home: () => import('./pages/HomePage'),
  airCoolers: () => import('./pages/AirCoolersPage'),
  productDetail: () => import('./pages/ProductDetailPage'),
  compare: () => import('./pages/ComparePage'),
  coolingTechnology: () => import('./pages/CoolingTechnologyPage'),
  about: () => import('./pages/AboutPage'),
  dealerEnquiry: () => import('./pages/DealerEnquiryPage'),
  support: () => import('./pages/SupportPage'),
  contact: () => import('./pages/ContactPage'),
  blogList: () => import('./pages/BlogListPage'),
  blogArticle: () => import('./pages/BlogArticlePage'),
  privacyPolicy: () => import('./pages/PrivacyPolicyPage'),
  terms: () => import('./pages/TermsPage'),
  notFound: () => import('./pages/NotFoundPage'),
};

const HomePage = lazy(routeLoaders.home);
const AirCoolersPage = lazy(routeLoaders.airCoolers);
const ProductDetailPage = lazy(routeLoaders.productDetail);
const ComparePage = lazy(routeLoaders.compare);
const CoolingTechnologyPage = lazy(routeLoaders.coolingTechnology);
const AboutPage = lazy(routeLoaders.about);
const DealerEnquiryPage = lazy(routeLoaders.dealerEnquiry);
const SupportPage = lazy(routeLoaders.support);
const ContactPage = lazy(routeLoaders.contact);
const BlogListPage = lazy(routeLoaders.blogList);
const BlogArticlePage = lazy(routeLoaders.blogArticle);
const PrivacyPolicyPage = lazy(routeLoaders.privacyPolicy);
const TermsPage = lazy(routeLoaders.terms);
const NotFoundPage = lazy(routeLoaders.notFound);

function PageLoadingFallback() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4 py-16">
      <div className="flex items-center gap-3 text-sm font-medium text-[#082B78]">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#082B78] border-t-transparent" />
        <span>Loading Master Key...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CompareProvider>
      <Layout>
        <Suspense fallback={<PageLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/air-coolers" element={<AirCoolersPage />} />
            <Route path="/air-coolers/:slug" element={<ProductDetailPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/cooling-technology" element={<CoolingTechnologyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/dealer-enquiry" element={<DealerEnquiryPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </CompareProvider>
  );
}
