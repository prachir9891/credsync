import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import BlogIllustration from '../components/ui/BlogIllustration';
import { blogPosts, blogCategories } from '../data/blogsData';
import { BRAND_NAME } from '../config/brand';

const POSTS_PER_PAGE = 4;

export default function BlogsPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Articles');
  const [page, setPage] = useState(1);

  const featuredPosts = blogPosts.filter((p) => p.featured);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCat =
        activeCategory === 'All Articles' || post.category === activeCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  return (
    <>
      <SEO
        title="Blogs & Resources"
        description={`Read original guides on Mobile Device Management, EMI Locker App workflows, distributor operations, and responsible smartphone financing from ${BRAND_NAME}.`}
        path="/resources"
      />

      <PageHero
        eyebrow="Knowledge & Guides"
        title="Insights for Smartphone Financing Businesses"
        subtitle="Practical articles on EMI management software, distributor coordination, automated payment reminders, and responsible device controls."
        breadcrumbs={[{ label: 'Blogs & Resources' }]}
      />

      {/* Featured Articles */}
      <section className="py-12 bg-white border-b border-brand-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-heading font-extrabold text-brand-deep mb-6">
            Featured Guides
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/resources/${post.slug}`}
                className="group rounded-3xl border border-brand-border bg-brand-surface/50 hover:bg-white p-6 shadow-sm hover:shadow-card-hover transition-all duration-300 grid sm:grid-cols-12 gap-5 items-center"
              >
                <div className="sm:col-span-5">
                  <BlogIllustration accent={post.accent} alt={post.imageAlt} />
                </div>
                <div className="sm:col-span-7">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-emeraldSoft text-brand-emerald mb-2">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-heading font-extrabold text-brand-deep group-hover:text-brand-emerald transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-body line-clamp-2">{post.excerpt}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-emerald">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Search, Filter & Listing */}
      <section className="py-14 sm:py-20 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {blogCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setPage(1);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    activeCategory === cat
                      ? 'bg-brand-deep text-white'
                      : 'bg-white text-brand-body border border-brand-border hover:border-brand-emerald'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full rounded-xl border border-brand-border bg-white pl-10 pr-4 py-2.5 text-sm text-brand-deep focus:outline-none focus:border-brand-emerald"
              />
            </div>
          </div>

          {paginated.length === 0 ? (
            <div className="rounded-2xl bg-white border border-brand-border p-10 text-center">
              <p className="font-heading font-bold text-lg text-brand-deep">
                No matching articles found
              </p>
              <p className="text-sm text-brand-muted mt-1">
                Try clearing your search filter or choosing another category.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {paginated.map((post) => (
                <Link
                  key={post.slug}
                  to={`/resources/${post.slug}`}
                  className="group rounded-3xl bg-white border border-brand-border p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <BlogIllustration accent={post.accent} alt={post.imageAlt} />
                  <div className="mt-5 flex items-center justify-between text-xs font-semibold">
                    <span className="text-brand-emerald">{post.category}</span>
                    <span className="text-brand-muted">{post.readTime}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-heading font-extrabold text-brand-deep group-hover:text-brand-emerald transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-body leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-emerald">
                    Read Full Article
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`w-10 h-10 rounded-xl text-sm font-bold transition-colors ${
                    safePage === num
                      ? 'bg-brand-emerald text-white'
                      : 'bg-white border border-brand-border text-brand-deep hover:border-brand-emerald'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
