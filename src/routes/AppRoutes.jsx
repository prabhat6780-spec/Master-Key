import { Route, Routes } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import AirCoolersPage from '../pages/AirCoolersPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import ComparePage from '../pages/ComparePage';
import CoolingTechnologyPage from '../pages/CoolingTechnologyPage';
import AboutPage from '../pages/AboutPage';
import DealerEnquiryPage from '../pages/DealerEnquiryPage';
import SupportPage from '../pages/SupportPage';
import ContactPage from '../pages/ContactPage';
import BlogListPage from '../pages/BlogListPage';
import BlogArticlePage from '../pages/BlogArticlePage';
import PrivacyPolicyPage from '../pages/PrivacyPolicyPage';
import TermsPage from '../pages/TermsPage';
import NotFoundPage from '../pages/NotFoundPage';

export function SyncAppRoutes() {
  return (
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
  );
}
