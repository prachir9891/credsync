import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Tag } from 'lucide-react';
import SEO from '../components/ui/SEO';
import Button from '../components/ui/Button';
import BlogIllustration from '../components/ui/BlogIllustration';
import { blogPosts } from '../data/blogsData';
import { BRAND_NAME } from '../config/brand';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="py-24 text-center max-w-2xl mx-auto px-4">
        <SEO title="Article Not Found" path={`/resources/${slug || ''}`} />
        <h1 className="text-3xl font-heading font-extrabold text-brand-deep">
          Article Not Found
        </h1>
        <p className="mt-3 text-brand-body">
          The guide you requested could not be located. Browse all available resources below.
        </p>
        <div className="mt-6">
          <Button to="/resources" variant="primary">
            Back to Resources
          </Button>
        </div>
      </section>
    );
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <SEO title={post.title} description={post.excerpt} path={`/resources/${post.slug}`} />

      <article className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-emerald hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-brand-muted mb-4">
            <span className="px-3 py-1 rounded-full bg-brand-emeraldSoft text-brand-emerald">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span>{post.publishedLabel}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-brand-deep leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-brand-body leading-relaxed">{post.excerpt}</p>

          <div className="my-8">
            <BlogIllustration accent={post.accent} alt={post.imageAlt} />
          </div>

          <div className="space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-2xl font-heading font-extrabold text-brand-deep">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para) => (
                  <p key={para} className="text-base text-brand-body leading-relaxed">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-brand-border flex flex-wrap items-center gap-2">
            <Tag className="w-4 h-4 text-brand-muted" />
            {post.keywords.map((kw) => (
              <span
                key={kw}
                className="px-3 py-1 rounded-full text-xs font-medium bg-brand-surfaceAlt text-brand-deep"
              >
                {kw}
              </span>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-12 rounded-3xl bg-brand-deep text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-heading font-extrabold text-white">
                See {BRAND_NAME} in Action
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                Schedule a personalized walkthrough for your mobile retail or lending team.
              </p>
            </div>
            <Button to="/contact" variant="coral" className="shrink-0">
              Schedule Demo
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Related Articles */}
          <div className="mt-14">
            <h3 className="text-xl font-heading font-extrabold text-brand-deep mb-5">
              Continue Reading
            </h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/resources/${item.slug}`}
                  className="rounded-2xl border border-brand-border bg-brand-surface/60 p-5 hover:bg-white hover:shadow-card transition-all"
                >
                  <span className="text-xs font-semibold text-brand-emerald">{item.category}</span>
                  <h4 className="mt-1.5 font-heading font-bold text-brand-deep">{item.title}</h4>
                  <p className="mt-1.5 text-xs text-brand-muted line-clamp-2">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
