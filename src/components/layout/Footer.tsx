import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig, nav } from "@/content/site";

const legalLinks = [
  { label: "Mentions legales", href: "/mentions-legales" },
  { label: "Politique de confidentialite", href: "/politique-confidentialite" },
  { label: "Politique de cookies", href: "/politique-cookies" },
  { label: "Conditions d'utilisation", href: "/conditions-utilisation" },
];

export function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-brand-950 text-brand-50">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="text-white">
              <Logo className="text-white [&_span]:text-white" />
            </div>
            <p className="mt-4 max-w-xs text-sm text-brand-100/80">
              {siteConfig.shortDescription}
            </p>
          </div>

          <nav aria-label="Pages du site">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-100/70">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-brand-100/90 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Pages legales">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-100/70">
              Legal
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-brand-100/90 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-100/70">
              Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="text-brand-100/90 hover:text-white"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
              {siteConfig.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-100/90 hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-brand-100/70 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. Tous droits reserves.
          </p>
          <p>Plateforme SaaS de gestion des etablissements scolaires.</p>
        </div>
      </Container>
    </footer>
  );
}
