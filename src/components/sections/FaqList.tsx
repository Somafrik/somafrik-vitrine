type FaqItem = { question: string; answer: string };

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="mt-10 divide-y divide-brand-100 rounded-2xl border border-brand-100 bg-white">
      {items.map((item) => (
        <details key={item.question} className="group px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-semibold text-ink marker:content-['']">
            {item.question}
            <span className="shrink-0 text-brand-600 transition-transform group-open:rotate-45">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="pb-5 text-ink-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
