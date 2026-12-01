import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

type FaqSectionProps = {
  locale: Locale;
};

export default function FaqSection({ locale }: FaqSectionProps) {
  const dict = getDictionary(locale);

  return (
    <section
      id="faq"
      className="section-pad bg-off-white"
      aria-labelledby="faq-heading"
    >
      <div className="container-narrow">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-green-natural uppercase">
            {dict.faq.eyebrow}
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl font-semibold text-green-deep sm:text-4xl md:text-[2.6rem]"
          >
            {dict.faq.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {dict.faq.intro}
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl divide-y divide-green-deep/10 border-y border-green-deep/10">
          {dict.faq.items.map((item) => (
            <details
              key={item.question}
              className="group py-5 open:pb-6"
            >
              <summary className="cursor-pointer list-none font-display text-lg font-semibold text-green-deep marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {item.question}
                  <span
                    className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-green-deep/20 text-sm text-green-deep transition group-open:rotate-45"
                    aria-hidden
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
