import Link from "next/link";
import { COMPANY_CONFIG } from "@/lib/config";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-ink/10 bg-mint/60 pb-24 pt-14 text-ink sm:pb-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-xl font-bold text-ink">
              {COMPANY_CONFIG.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Solar-powered cold rooms and cooling logistics helping farmers,
              businesses and health providers preserve value across Nigeria.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink/70">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm font-medium">
              <li>
                <Link href="/#services" className="hover:underline">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:underline">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#who-we-serve" className="hover:underline">
                  Who We Serve
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:underline">
                  Agro-Education Blog
                </Link>
              </li>
              <li>
                <Link href="/#quote" className="hover:underline">
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink/70">
              Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href={COMPANY_CONFIG.phoneHref}
                  className="font-medium text-ink hover:underline"
                >
                  {COMPANY_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_CONFIG.email}`}
                  className="font-medium text-ink hover:underline"
                >
                  {COMPANY_CONFIG.email}
                </a>
              </li>
              <li>{COMPANY_CONFIG.city}</li>
              <li>{COMPANY_CONFIG.workingHours}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink/70">
              Follow
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm font-medium">
              <li>
                <a
                  href={COMPANY_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ink/10 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_CONFIG.name}. All rights
            reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/#quote" className="hover:underline">
              Privacy Policy
            </Link>
            <Link href="/#quote" className="hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
