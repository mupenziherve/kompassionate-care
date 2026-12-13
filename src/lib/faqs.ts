// Shared by the FAQ section (client) and the FAQPage JSON-LD (server).
export interface FAQItem {
  readonly question: string;
  readonly answer: string;
}

export const FAQS_DATA: readonly FAQItem[] = [
  {
    question: "What makes Kompassionate Care different?",
    answer:
      "We combine professional nursing oversight with a warm family-centered home environment where residents receive personalized attention, dignity, and deep structural respect tailored to their lifestyle history.",
  },
  {
    question: "Is care available 24 hours a day?",
    answer:
      "Yes, absolutely. Our residents receive continuous around-the-clock support, supervision, and active clinical monitoring based strictly on their customized personal care plans.",
  },
  {
    question: "Do you support memory-related conditions?",
    answer:
      "Yes, memory care is one of our primary core disciplines. We provide compassionate, safe memory care support specifically optimized for individuals living with Alzheimer's and dementia.",
  },
  {
    question: "Can families visit before choosing care?",
    answer:
      "We warmly encourage it. Choosing care is a significant emotional transition, which is why we offer comprehensive personal tours and deep-dive family consultations to help you feel completely confident.",
  },
];
