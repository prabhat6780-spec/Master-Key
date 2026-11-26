import { Link } from 'react-router-dom';
import { ArrowLeft, Wind } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) | Master Key Air Coolers"
        description="The requested page could not be found on the Master Key Air Coolers website."
        canonicalPath="/404"
        noindex
      />

      <section className="flex min-h-[60vh] items-center justify-center bg-[#F5F7FA] px-4 py-16">
        <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xs">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF7FF] text-[#082B78]">
            <Wind className="h-7 w-7" />
          </div>
          <p className="mt-4 text-xs font-bold tracking-wider text-[#C8102E] uppercase">
            Error 404
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#071526]">Page Not Found</h1>
          <p className="mt-2 text-sm text-slate-600">
            The page or air cooler URL you requested may have moved or does not exist.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#082B78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06205a]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              to="/air-coolers"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#071526] hover:border-[#082B78]"
            >
              Browse Air Coolers
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
