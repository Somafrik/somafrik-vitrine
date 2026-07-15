import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { hero } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-200/40 blur-3xl"
      />
      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-brand-700 ring-1 ring-inset ring-brand-200">
              <span className="h-2 w-2 rounded-full bg-accent-500" aria-hidden="true" />
              {hero.eyebrow}
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-soft">{hero.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href={hero.primaryCta.href} size="lg">
                {hero.primaryCta.label}
                <Icon name="arrow" className="h-4 w-4" />
              </LinkButton>
              <LinkButton href={hero.secondaryCta.href} variant="secondary" size="lg">
                {hero.secondaryCta.label}
              </LinkButton>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-1">
            {hero.highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm"
              >
                <h2 className="text-base font-semibold text-ink">{h.title}</h2>
                <p className="mt-1 text-sm text-ink-soft">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
