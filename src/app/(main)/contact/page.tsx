import type { Metadata } from "next";
import { Header } from "@/components/new/Header";
import { Footer } from "@/components/new/Footer";
import { Breadcrumbs } from "@/components/new/Breadcrumbs";
import { ContactForm } from "@/components/new/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Graphikardia. Reach us at hello@graphikardia.com or +91 7975594203.",
  alternates: {
    canonical: "https://graphikardia.com/contact",
  },
};

const contactInfo = {
  email: "hello@graphikardia.com",
  phone: "+917975594203",
  phoneDisplay: "+91 7975594203",
  location: "Bangalore, Karnataka, India",
  availability: "Mon - Sat: 9:00 AM - 7:00 PM",
};

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Project timelines vary based on scope. A typical website takes 2-4 weeks, while comprehensive digital campaigns run 1-3 months.",
  },
  {
    q: "Do you offer retainer packages?",
    a: "Yes — we offer monthly retainer packages for ongoing digital marketing, social media management, and maintenance services.",
  },
  {
    q: "What industries do you work with?",
    a: "We have worked with healthcare, education, e-commerce, real estate, and service-based businesses across India.",
  },
  {
    q: "How do you measure success?",
    a: "We track KPIs like reach, engagement, conversions, ROI, and search rankings. Monthly reports keep you updated.",
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-8 flex items-center gap-4 border-b border-line pb-4 font-sans text-sm uppercase tracking-widest text-muted">
      <span className="size-2 bg-accent" aria-hidden="true" />
      {children}
    </h2>
  );
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="container-page flex flex-1 flex-col items-center pt-32 pb-24 outline-none"
      >
        <Breadcrumbs crumbs={[{ name: "Contact", path: "/contact" }]} />
        <section className="mb-16 w-full md:mb-24" aria-labelledby="contact-title">
          <p className="mb-8 flex items-center gap-4 text-sm font-sans uppercase tracking-widest text-muted">
            <span className="size-2 bg-accent" aria-hidden="true" />
            Get in touch
          </p>
          <h1
            id="contact-title"
            className="mb-8 font-serif text-[clamp(2.5rem,6vw,5rem)] font-black leading-[1.05] tracking-tighter text-fg"
          >
            Contact<span className="text-accent-fg">.</span>
          </h1>
          <p className="max-w-2xl font-sans text-lg leading-relaxed text-muted md:text-xl">
            Have a project in mind? We&apos;d love to hear about it — your goals, your timeline, and
            what success looks like.
          </p>
        </section>

        <section className="mb-24 grid w-full grid-cols-1 gap-14 lg:grid-cols-2" aria-label="Contact details and form">
          <div>
            <SectionTitle>Contact details</SectionTitle>
            <div className="mb-12 flex flex-col gap-4">
              <a href={`mailto:${contactInfo.email}`} className="group card block p-6 outline-none transition-shadow hover:shadow-accent">
                <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted">
                  Email
                </div>
                <div className="font-serif text-2xl text-fg transition-colors group-hover:text-accent-fg">
                  {contactInfo.email}
                </div>
              </a>
              <a href={`tel:${contactInfo.phone}`} className="group card block p-6 outline-none transition-shadow hover:shadow-accent">
                <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted">
                  Phone
                </div>
                <div className="font-serif text-2xl text-fg transition-colors group-hover:text-accent-fg">
                  {contactInfo.phoneDisplay}
                </div>
              </a>
              <div className="glass card-premium rounded-3xl p-6">
                <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted">
                  Location
                </div>
                <div className="font-sans text-lg text-fg">{contactInfo.location}</div>
              </div>
              <div className="glass card-premium rounded-3xl p-6">
                <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted">
                  Availability
                </div>
                <div className="font-sans text-lg text-fg">{contactInfo.availability}</div>
              </div>
            </div>

            <SectionTitle>Quick answers</SectionTitle>
            <div className="flex flex-col gap-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="group card p-6">
                  <summary className="cursor-pointer list-none font-serif text-lg text-fg outline-none group-open:mb-3">
                    {faq.q}
                  </summary>
                  <p className="font-sans text-sm leading-relaxed text-muted">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div>
            <SectionTitle>Send a message</SectionTitle>
            <div className="glass card-premium rounded-3xl p-6 md:p-10">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}