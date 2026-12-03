import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { VisualPlaceholder } from "@/components/VisualPlaceholder";
import { BLOG_POSTS, getPostBySlug } from "@/lib/blog";
import { buildWhatsAppUrl, COMPANY_CONFIG } from "@/lib/config";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | ${COMPANY_CONFIG.name}`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const shareWhatsApp = buildWhatsAppUrl(
    `${post.title} — Read this guide from ${COMPANY_CONFIG.name}`
  );

  return (
    <div className="min-h-screen bg-warm text-ink">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
        <Link
          href="/blog"
          className="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink underline underline-offset-4"
        >
          ← Back to all articles
        </Link>

        <header className="mt-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="rounded-full bg-mint px-3 py-1 font-medium text-ink">
              {post.category}
            </span>
            <span>{post.publishedAt}</span>
            <span>·</span>
            <span>{post.readingTime}</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            {post.excerpt}
          </p>
        </header>

        <div className="mt-8">
          <VisualPlaceholder kind="produce" caption={post.imageLabel} />
        </div>

        <article className="mt-8 space-y-6 text-base leading-relaxed text-ink/90">
          {post.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              {section.heading && (
                <h2 className="pt-2 font-serif text-2xl font-bold text-ink">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-5">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {post.temperatureTable && (
            <div className="overflow-hidden rounded-2xl border border-ink/15">
              <table className="w-full text-left text-sm sm:text-base">
                <thead className="bg-mint font-semibold text-ink">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Typical Range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10 bg-warm">
                  {post.temperatureTable.map((row) => (
                    <tr key={row.product}>
                      <td className="px-4 py-3 font-medium text-ink">
                        {row.product}
                      </td>
                      <td className="px-4 py-3 text-muted">{row.range}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Key takeaway */}
          <div className="rounded-2xl border border-ink/15 bg-mint p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Key Takeaway
            </p>
            <p className="mt-1 font-medium text-ink">{post.takeaway}</p>
          </div>
        </article>

        {/* Share + Quote CTA */}
        <div className="mt-10 flex flex-col justify-between gap-4 rounded-3xl border border-ink/15 bg-mint/60 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-serif text-xl font-bold text-ink">
              Need solar cold storage or cooling logistics?
            </h3>
            <p className="mt-1 text-sm text-muted">
              Tell us what you are storing or moving and get a clear quote.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a
              href={shareWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-ink/25 bg-warm px-4 text-sm font-medium text-ink"
            >
              Share on WhatsApp
            </a>
            <Link
              href="/#quote"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-leaf px-5 text-sm font-semibold text-ink"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
