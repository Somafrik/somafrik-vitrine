import { roles } from "@/content/site";

export function RolesGrid() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {roles.map((r) => (
        <article
          key={r.title}
          className="rounded-2xl border border-brand-100 bg-brand-50/50 p-6"
        >
          <h3 className="text-base font-semibold text-brand-800">{r.title}</h3>
          <p className="mt-2 text-sm text-ink-soft">{r.text}</p>
        </article>
      ))}
    </div>
  );
}
