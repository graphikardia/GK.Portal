// Extra detail for the service pages clinics search for most. Prices must match src/app/packages/page.tsx.
export type ServiceDetail = { price: string; example: { name: string; href: string; text: string }; faq: [string, string][]; more: [string, string] };

export const serviceDetails: Record<string, ServiceDetail> = {
  "website-development": {
    price: "A 5-page website starts from ₹35,000, a 10-page website you can edit yourself from ₹55,000, and one with a blog and advanced SEO setup from ₹75,000. A WordPress website starts from ₹20,000.",
    example: { name: "Vruksho Health Care", href: "/work/vruksho-health-care", text: "A clinic website in English, Kannada, Hindi and Telugu, where patients find the right doctor, check timings and book." },
    faq: [
      ["How long does a website take?", "A 5-page website takes 10 to 15 days. A 10-page website takes 25 to 40 days."],
      ["What do I pay for separately?", "Domain, hosting, content writing and stock photos are paid separately, at cost."],
      ["What happens after the website goes live?", "Every website comes with 3 months of support. After that, maintenance is usually billed every 3 months, and the amount depends on your package and how much you change or add."],
    ],
    more: ["Websites for clinics and doctors", "/clinics"],
  },
  "ai-integration": {
    price: "An AI assistant starts from ₹20,000 for up to 100 questions a month, and from ₹50,000 for up to 500. AI and WhatsApp usage fees are paid separately, at cost.",
    example: { name: "Koshys admissions", href: "/work/koshys-admissions", text: "Two college websites that save each enquiry to a CRM and send a follow-up email automatically, so no student waits for a reply." },
    faq: [
      ["How long does it take?", "7 to 14 days, or 14 to 30 days if it connects to your CRM."],
      ["Where does the assistant get its answers?", "From the information you give us, such as your services, timings and common questions. We test it with you before it goes live."],
      ["Can it hand the chat to a person?", "Yes, at the Growth level. It can pass the chat to your staff when needed."],
    ],
    more: ["AI receptionist for clinics", "/ai-receptionist-for-clinics"],
  },
  "search-engine-optimization": {
    price: "SEO starts from ₹10,000 a month, and from ₹25,000 a month at the Growth level.",
    example: { name: "Dr. Raksha Madhu", href: "/work/dr-raksha-madhu", text: "A website with separate pages for each area of treatment, plus structured data, questions and answers, and a sitemap for search engines." },
    faq: [
      ["How long does SEO take?", "Changes can take weeks or months to show in Google. A new website usually takes longer than an established one."],
      ["Can you guarantee the first position on Google?", "No, and nobody can. We report what we changed and what happened to your searches, clicks and enquiries."],
      ["Do I need a Google Business Profile?", "If patients or customers visit you, yes. It is free, and it is how a business appears on Google Maps."],
    ],
    more: ["Google Business Profile for doctors", "/notes/google-business-profile-for-doctors"],
  },
};
