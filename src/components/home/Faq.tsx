import { ChevronDown } from "lucide-react";

import { faqs } from "../../data/faqs";

const Faq = () => (
  <section className="border-t border-line">
    <div className="wrap grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.8fr]">
      <h2 className="section-title">Pertanyaan yang sering muncul</h2>
      <div className="border-t border-line">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="faq-item group border-b border-line">
            <summary className="flex list-none items-center justify-between gap-4 py-5 text-lg font-medium">
              {question}
              <ChevronDown aria-hidden className="shrink-0 text-blue transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="max-w-2xl pb-6 text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
