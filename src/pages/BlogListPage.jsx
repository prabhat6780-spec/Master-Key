import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { BLOG_POSTS } from '../data/blogs';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

export default function BlogListPage() {
  return (
    <>
      <SeoHead
        title="Cooling Guides & Blog | Master Key Air Coolers"
        description="Practical guides on choosing the right air cooler, Honeycomb 7090 technology, cooler vs air conditioner differences, inverter compatibility, and maintenance."
        keywords="air cooler buying guide, Master Key cooler blog, honeycomb cooling pads, air cooler in Gujarat"
        canonicalPath="/blog"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EAF7FF]/75 to-white py-10">
        <Container>
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Blog' }]} />
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF7FF] px-3 py-1 text-xs font-semibold text-[#082B78]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Master Key Knowledge Centre</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071526] sm:text-5xl">
            Cooling Guides & Insights
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Clear, honest guidance on evaporative air cooling, capacity selection, inverter backup,
            and seasonal care.
          </p>
        </Container>
      </section>

      <section className="bg-[#F5F7FA] py-12 sm:py-16">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#082B78]/40 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#EAF7FF] px-3 py-1 text-[11px] font-semibold text-[#082B78]">
                    {post.category}
                  </span>
                  <h2 className="mt-3 text-xl font-bold text-[#071526]">
                    <Link to={`/blog/${post.slug}`} className="hover:text-[#082B78]">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#082B78] hover:underline"
                  >
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
