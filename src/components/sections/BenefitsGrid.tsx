import { Icon } from "@/components/ui/Icon";
import { benefits } from "@/content/site";

export function BenefitsGrid() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2">
      {benefits.map((b) => (
        <article key={b.title} className="flex gap-4 rounded-2xl border border-brand-100 bg-white p-6">
          <span className="mt-0.5 inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-100 text-accent-700">
            <Icon name="check" className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-base font-semibold text-ink">{b.title}</h3>
            <p className="mt-1 text-sm text-ink-soft">{b.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
