import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { appUrls } from "@/content/site";

export function CtaBanner({
  title = "Prêt à moderniser la gestion de votre établissement ?",
  description = "Rejoignez Somafrik et pilotez les utilisateurs, la scolarité, les finances et la communication depuis une seule plateforme.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-6 py-14 text-center text-white sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent-400/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold sm:text-4xl">
              {title}
            </h2>

            <p className="mt-4 text-lg text-brand-50/90">
              {description}
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <LinkButton
                href={appUrls.register}
                variant="secondary"
                size="lg"
                className="!bg-white !text-brand-700 hover:!bg-brand-50"
              >
                Créer un compte
                <Icon name="arrow" className="h-4 w-4" />
              </LinkButton>

              <LinkButton
                href="/contact"
                variant="ghost"
                size="lg"
                className="!text-white ring-1 ring-inset ring-white/40 hover:!bg-white/10"
              >
                Demander une démonstration
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}