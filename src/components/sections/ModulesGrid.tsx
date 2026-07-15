import { Icon } from "@/components/ui/Icon";
import { modules } from "@/content/site";

export function ModulesGrid() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {modules.map((m) => (
        <article
          key={m.title}
          className="group rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
        >
          <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
            <Icon name={m.icon as never} className="h-6 w-6" />
          </span>
          <h3 className="mt-5 text-lg font-semibold text-ink">{m.title}</h3>
          <p className="mt-2 text-sm text-ink-soft">{m.description}</p>
        </article>
      ))}
    </div>
  );
}
