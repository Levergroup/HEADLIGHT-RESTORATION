"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/data/faqs";

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <Accordion.Root type="single" collapsible className="w-full space-y-3">
      {faqs.map((faq, index) => (
        <Accordion.Item
          key={faq.question}
          value={`item-${index}`}
          className="overflow-hidden rounded-xl border border-navy/10 bg-white"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full min-h-[44px] items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-navy">
              {faq.question}
              <ChevronDown
                className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden px-5 text-sm leading-relaxed text-ink/70 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="pb-5">{faq.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
