import { JsonLd } from "./JsonLd";

interface Props {
  faqs: readonly { question: string; answer: string }[];
}

/** Use only where the same questions and answers are visible on the page. */
export function FaqJsonLd({ faqs }: Props) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }}
    />
  );
}
