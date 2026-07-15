import { howItWorks } from "@/content/site";

export function Steps() {
  return (
    <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
      {howItWorks.map((s) => (
        <li key={s.step} className="relative rounded-2xl border border-brand-100 bg-white p-6">
          <span className="inline-grid h-10 w-10 place-items-center rounded-full bg-brand-600 font-display text-lg font-bold text-white">
            {s.step}
          </span>
          <h3 className="mt-4 text-base font-semibold text-ink">{s.title}</h3>
          <p className="mt-2 text-sm text-ink-soft">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
