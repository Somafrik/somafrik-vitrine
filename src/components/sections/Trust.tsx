import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { trustPoints } from "@/content/site";

export function Trust() {
  return (
    <section className="bg-brand-950 py-16 text-brand-50 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent-300">
              Securite et separation des donnees
            </p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Concu pour plusieurs pays, plusieurs établissements et plusieurs roles.
            </h2>
          </div>
          <ul className="space-y-4">
            {trustPoints.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-0.5 inline-grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/10 text-accent-300">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <span className="text-brand-100/90">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
