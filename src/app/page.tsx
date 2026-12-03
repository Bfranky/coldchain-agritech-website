import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { VisualPlaceholder } from "@/components/VisualPlaceholder";
import { BLOG_POSTS } from "@/lib/blog";

const PROBLEM_STATS = [
  {
    figure: "30–40M tonnes",
    detail:
      "Estimated food lost in Nigeria in 2025, valued at ₦3.5 trillion to ₦5 trillion.",
    source: "OTACCWA (Nairametrics, Feb 2026)",
  },
  {
    figure: "17% to 45%",
    detail:
      "Estimated share of fresh tomatoes lost along the chain depending on the study and year.",
    source: "GAIN (2018) & PwC Nigeria",
  },
  {
    figure: "~5% access",
    detail:
      "Estimated share of Nigerians with cold chain access, due to power gaps and diesel costs.",
    source: "Lagos Cold Chain Roundtable (The Guardian)",
  },
];

const HOW_IT_WORKS = [
  { step: "1", title: "Request", text: "Pick a service and send your enquiry in under two minutes." },
  { step: "2", title: "Assess", text: "Our team confirms quantity, product type, location and timing." },
  { step: "3", title: "Quote", text: "Receive a clear price for storage, logistics or a custom build." },
  { step: "4", title: "Pick-up or drop-off", text: "A cooling van collects from your farm, or you drop crates at our hub." },
  { step: "5", title: "Store", text: "Produce stays at the right temperature inside a solar cold room." },
  { step: "6", title: "Deliver or sell", text: "Stock goes to your buyer, market, or our bulk-buying network." },
];

const DETAILED_SERVICES = [
  {
    title: "Cold storage (pay as you store)",
    description:
      "Store perishables in our solar-powered cold rooms and pay only for the crates, space or duration you use. No upfront equipment cost.",
  },
  {
    title: "Cooling logistics (our vans or custom-built)",
    description:
      "Move produce safely in refrigerated vans from farm to cold room to buyer. Hire our fleet, or have us build a cold van for your business.",
  },
  {
    title: "Solar cold room building",
    description:
      "We design and install off-grid solar-powered cold rooms directly at your farm, market hub or processing facility, with maintenance support.",
  },
  {
    title: "Bulk buying and distribution",
    description:
      "Restaurants, hotels, supermarkets and processors buy in bulk from our farmer network, and we handle cold storage and delivery.",
  },
  {
    title: "Storage quota for businesses",
    description:
      "Businesses without their own cold room can reserve a guaranteed monthly quota inside our solar cold rooms.",
  },
];

export default function HomePage() {
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-warm text-ink">
      <Navbar />

      <main>
        {/* 2. Hero */}
        <section className="bg-mint/55 py-12 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <span className="inline-block rounded-full bg-frost px-3.5 py-1 text-xs font-semibold text-ink">
                100% Solar-Powered Cold Chain
              </span>
              <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-ink sm:text-5xl">
                Keep your harvest fresh. Keep your profit.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Solar-powered cold rooms and cooling logistics that stop
                post-harvest loss for farmers, businesses and health providers.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#quote"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-leaf px-7 text-base font-semibold text-ink transition-opacity hover:opacity-90"
                >
                  Get a Quote
                </Link>
                <Link
                  href="#services"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-ink/25 bg-warm px-7 text-base font-medium text-ink transition-colors hover:bg-mint"
                >
                  Store Your Produce
                </Link>
              </div>
            </div>

            <VisualPlaceholder
              kind="hero"
              caption="Solar cold room and fresh produce crates (replace with real farm/cold room photo)"
            />
          </div>
        </section>

        {/* 3. Problem Statement */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
              Up to half of Nigeria&apos;s fresh produce is lost before it reaches
              the buyer.
            </h2>
            <p className="mt-3 text-base text-muted sm:text-lg">
              Heat, long unrefrigerated journeys and unreliable power force
              farmers and traders to sell at a loss or watch good food spoil.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {PROBLEM_STATS.map((stat) => (
              <div
                key={stat.figure}
                className="rounded-2xl border border-ink/10 bg-mint/55 p-6"
              >
                <p className="font-serif text-2xl font-bold text-ink sm:text-3xl">
                  {stat.figure}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">
                  {stat.detail}
                </p>
                <p className="mt-3 text-xs font-medium text-muted">
                  Source: {stat.source}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Our Solution (3 columns) */}
        <section className="bg-mint/45 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
              Our solution
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-ink/10 bg-warm p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-ink">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
                  </svg>
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-ink">
                  Solar Cold Storage
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Pay-as-you-store cold rooms and business quotas powered 100%
                  by solar energy.
                </p>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-warm p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-ink">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="1" y="3" width="15" height="13" rx="2" />
                    <path d="M16 8h4l3 3v5h-7V8z" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-ink">
                  Cooling Logistics
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Refrigerated vans that move produce safely, or custom-built
                  cold vans for your fleet.
                </p>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-warm p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-ink">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-ink">
                  Cold Room Building
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Custom solar-powered cold rooms built right at your farm,
                  market or warehouse.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Who We Serve */}
        <section
          id="who-we-serve"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
        >
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
              Who we serve
            </h2>
            <p className="mt-2 text-base text-muted">
              Built for anyone in Nigeria whose goods cannot afford heat.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="space-y-4 rounded-2xl border border-ink/10 bg-warm p-5">
              <VisualPlaceholder
                kind="produce"
                caption="Farmers growing tomatoes, peppers, fruits, fish & poultry"
              />
              <h3 className="font-serif text-xl font-bold text-ink">Farmers</h3>
              <p className="text-sm leading-relaxed text-muted">
                Keep fruits, vegetables, fish, poultry and dairy fresh after
                harvest so you sell at better prices without rush dumping.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-ink/10 bg-warm p-5">
              <VisualPlaceholder
                kind="van"
                caption="Restaurants, hotels, supermarkets, caterers & wholesalers"
              />
              <h3 className="font-serif text-xl font-bold text-ink">
                Businesses
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Reserve a monthly cold storage quota, hire cooling vans, or buy
                bulk farm produce with steady quality and less kitchen waste.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-ink/10 bg-warm p-5">
              <VisualPlaceholder
                kind="cold-room"
                caption="Clean temperature-controlled storage for health supplies"
              />
              <h3 className="font-serif text-xl font-bold text-ink">
                Health &amp; Pharma
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Temperature-controlled storage and transport for medicines,
                vaccines, lab samples and blood products.
              </p>
            </div>
          </div>

          <p className="mt-6 rounded-2xl bg-mint/60 px-5 py-3.5 text-center text-sm text-ink">
            <strong>Other industries we support:</strong> frozen foods, meat and
            fish processors, dairy, peanut butter, florists, bakeries and event
            caterers.
          </p>
        </section>

        {/* 6. How It Works */}
        <section id="how-it-works" className="bg-mint/45 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
                How it works
              </h2>
              <p className="mt-2 text-base text-muted">
                Six simple steps from enquiry to fresh delivery.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {HOW_IT_WORKS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-ink/10 bg-warm p-5"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-sm font-semibold text-ink">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-center text-sm text-muted">
              Custom solar cold room and van builds follow a dedicated path:
              site visit, engineering design, quote, installation and ongoing
              maintenance.
            </p>
          </div>
        </section>

        {/* 7. Services in Detail */}
        <section
          id="services"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
        >
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
                Services built for real Nigerian supply chains
              </h2>
              <p className="mt-3 text-base text-muted">
                Whether you need five crates cooled for a week or a custom solar
                cold room on your farm, pick what fits.
              </p>

              <div className="mt-8 space-y-4">
                {DETAILED_SERVICES.map((svc) => (
                  <div
                    key={svc.title}
                    className="rounded-2xl border border-ink/10 bg-mint/45 p-5"
                  >
                    <h3 className="font-serif text-lg font-bold text-ink">
                      {svc.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {svc.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <VisualPlaceholder
                kind="solar"
                caption="Solar panels powering off-grid cold rooms"
              />

              {/* 8. Why Solar */}
              <div className="rounded-3xl border border-ink/10 bg-mint p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-bold text-ink">
                  Why solar power?
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/90 sm:text-base">
                  <li>
                    <strong>Lower running costs:</strong> No daily diesel bills
                    eating into your profit.
                  </li>
                  <li>
                    <strong>Works off-grid:</strong> Reliable cooling in farm
                    clusters and rural markets where electricity is unstable.
                  </li>
                  <li>
                    <strong>Cleaner &amp; quieter:</strong> Zero generator fumes
                    around food or health supplies.
                  </li>
                </ul>
              </div>

              {/* 9. Case Study Preview (demo layout) */}
              <div className="rounded-3xl border border-ink/15 bg-warm p-6">
                <span className="inline-block rounded-full bg-frost px-3 py-1 text-xs font-semibold text-ink">
                  Case Study Format (Demo Preview)
                </span>
                <h3 className="mt-3 font-serif text-xl font-bold text-ink">
                  Tomato Aggregation &amp; Cooling Pilot
                </h3>
                <div className="mt-3 space-y-2 text-sm text-muted">
                  <p>
                    <strong className="text-ink">Challenge:</strong> Peak-season
                    harvest losses during hot transport.
                  </p>
                  <p>
                    <strong className="text-ink">Solution:</strong> Crate
                    pre-cooling in a solar cold room plus scheduled cold van
                    dispatch.
                  </p>
                  <p>
                    <strong className="text-ink">Target outcome:</strong>{" "}
                    Longer shelf life and stronger farm-gate prices (client
                    pilot metrics will appear here).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-mint/45 py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-center font-serif text-3xl font-bold text-ink sm:text-4xl">
              Frequently asked questions
            </h2>
            <div className="mt-8">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* 10. From the Blog */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
                From the agro-education blog
              </h2>
              <p className="mt-2 text-base text-muted">
                Practical guides on reducing post-harvest loss and storing
                produce safely.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-ink/20 px-4 text-sm font-semibold text-ink hover:bg-mint"
            >
              View all articles →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-warm p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="rounded-full bg-mint px-2.5 py-1 font-medium text-ink">
                      {post.category}
                    </span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-ink">
                    <Link href={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex min-h-[44px] items-center text-sm font-semibold text-ink underline underline-offset-4"
                >
                  Read article →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* 11. Adaptive Enquiry Form */}
        <section id="quote" className="border-t border-ink/10 bg-warm py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="mb-8 text-center">
              <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
                Get a quote for your produce, business or build
              </h2>
              <p className="mt-2 text-base text-muted">
                Choose who you are below and we will show only the questions
                that fit your need.
              </p>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
