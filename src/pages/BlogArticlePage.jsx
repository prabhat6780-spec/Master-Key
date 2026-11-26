import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ProductCard from '../components/common/ProductCard';
import NotFoundPage from './NotFoundPage';
import { BLOG_MAP, BLOG_POSTS } from '../data/blogs';
import { getProductBySlug } from '../services/productService';
import { buildArticleSchema, buildBreadcrumbSchema } from '../utils/seoSchemas';

export default function BlogArticlePage() {
  const { slug } = useParams();
  const post = BLOG_MAP[slug];

  if (!post) {
    return <NotFoundPage />;
  }

  const relatedProducts = post.relatedProductSlugs.map((s) => getProductBySlug(s)).filter(Boolean);
  const relatedArticles = BLOG_POSTS.filter((b) => b.slug !== post.slug).slice(0, 3);

  return (
    <>
      <SeoHead
        title={post.seoTitle}
        description={post.seoDescription}
        keywords={post.keywords}
        canonicalPath={`/blog/${post.slug}`}
        type="article"
        schemas={[
          buildArticleSchema(post),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <article className="bg-white py-10 sm:py-14">
        <Container size="narrow">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
              { name: post.title },
            ]}
          />

          <header className="border-b border-slate-200 pb-8">
            <span className="inline-block rounded-full bg-[#EAF7FF] px-3 py-1 text-xs font-semibold text-[#082B78]">
              {post.category}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071526] sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              {post.excerpt}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                Published {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>
          </header>

          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold text-[#071526] sm:text-2xl">{section.heading}</h2>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-700">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082B78] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Cooling Guides
            </Link>
          </div>
        </Container>
      </article>

      {relatedProducts.length > 0 && (
        <section className="border-t border-slate-200 bg-[#F5F7FA] py-12 sm:py-16">
          <Container>
            <h2 className="text-2xl font-bold text-[#071526]">Featured Models Mentioned</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {relatedProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-slate-200 bg-white py-12">
        <Container>
          <h2 className="text-xl font-bold text-[#071526]">More Cooling Articles</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="rounded-2xl border border-slate-200 bg-[#F5F7FA]/70 p-5 transition hover:border-[#082B78]"
              >
                <span className="text-[11px] font-semibold text-[#082B78] uppercase">
                  {item.category}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-[#071526]">{item.title}</h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#082B78]">
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
