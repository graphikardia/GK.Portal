import { Metadata } from "next";
import { LegalPageLayout } from "@/components/new/LegalPageLayout";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Graphikardia's refund and cancellation policy for web development projects and recurring marketing retainers.",
  alternates: {
    canonical: "https://graphikardia.com/refund",
  },
};

export default function RefundPolicy() {
  return (
    <LegalPageLayout pageTitle="Refund Policy" path="/refund" lastUpdated="September 10, 2026">
      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">1. Web development projects</h2>
      <p className="leading-relaxed mb-6">
        Web development work is usually billed in milestones (for example, 50% on kickoff, 25% on design
        approval, and 25% on launch). Payments for completed milestones are non-refundable because the
        work has been performed and delivered. If the project is cancelled before completion, you keep
        the work delivered to date and pay for any completed milestones not yet paid; if paid work
        exceeds what was delivered at cancellation, we will refund the difference for the unperformed
        portion.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">2. Deposits</h2>
      <p className="leading-relaxed mb-6">
        Where a proposal requires an advance deposit to reserve a mutually agreed start date, the deposit
        becomes non-refundable once project work begins. If you cancel before the booked start date and
        no work has begun, the deposit may be refunded or, with your agreement, applied to a future
        engagement.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">3. Recurring retainers</h2>
      <p className="leading-relaxed mb-6">
        SEO and performance marketing retainers are billed monthly. To cancel a retainer, provide 30
        days&apos; written notice before the next billing date; the service continues and you pay for the
        notice period only if it was already billed. No partial refunds are given for a mid-cycle
        cancellation.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">4. Your statutory rights</h2>
      <p className="leading-relaxed mb-6">
        Nothing in this policy limits any rights you cannot lawfully waive under applicable Indian
        consumer protection law.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">5. Disputes</h2>
      <p className="leading-relaxed mb-6">
        If you believe you have been charged incorrectly, contact us first at hello@graphikardia.com
        before initiating a chargeback. We will review the matter and respond promptly. We do not send
        or refer valid disputes to collections while they are being reviewed by us.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">6. How to request a refund</h2>
      <p className="leading-relaxed mb-6">
        Email hello@graphikardia.com with your name, the service purchased, the amount paid, and what
        was delivered. We respond within 7 business days.
      </p>
    </LegalPageLayout>
  );
}