import type { Metadata } from "next";
import { BlogListClient } from "@/components/BlogListClient";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { BLOG_POSTS } from "@/lib/blog";
import { COMPANY_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: `Agro-Education Blog | ${COMPANY_CONFIG.name}`,
  description:
    "Practical guides on reducing post-harvest loss, solar cold storage, and temperature care for produce and health goods in Nigeria.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-warm text-ink">
      <Navbar />

      <main>
        <section className="bg-mint/55 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h1 className="font-serif text-4xl font-bold text-ink sm:text-5xl">
              Agro-Education Blog
            </h1>
            <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">
              Plain-English guides for Nigerian farmers, food businesses and
              health providers on stopping spoilage and using solar cooling.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <BlogListClient posts={BLOG_POSTS} />
        </section>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
