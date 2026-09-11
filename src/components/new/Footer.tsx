import Link from "next/link";
import { FooterLogo } from "@/components/new/FooterLogo";

export function Footer() {
  return (
    <footer className="border-t border-footer-line bg-footer-bg font-sans text-footer-muted">
      <div className="container-page py-16">
        <div className="mb-8 grid grid-cols-1 gap-12 border-b border-footer-line pb-16 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="mb-5 inline-block" aria-label="Graphikardia — home">
              <FooterLogo />
            </Link>
            <p className="mb-1 font-serif text-2xl font-black tracking-tighter text-footer-fg">
              Graphikardia<span className="text-footer-accent">.</span>
            </p>
            <p className="mb-6 text-sm text-footer-muted">
              The Branding &amp; Digital Marketing Agency
            </p>
            <p className="mb-6 max-w-sm text-sm leading-relaxed">
              A web design and digital marketing studio in Bangalore, India. We build websites, improve
              search visibility, and run performance marketing — reporting clearly on results.
            </p>
            <p className="text-xs uppercase tracking-widest">
              © {new Date().getFullYear()} Graphikardia Branding &amp; Digital Marketing Agency. All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-widest text-footer-accent">
              Headquarters
            </h4>
            <address className="flex flex-col gap-2 text-sm not-italic leading-relaxed">
              <span className="text-footer-fg">Graphikardia Operations</span>
              <span>Bangalore, Karnataka</span>
              <span>India</span>
              <a
                href="mailto:hello@graphikardia.com"
                className="mt-2 w-fit text-inherit outline-none transition-colors hover:text-footer-fg"
              >
                hello@graphikardia.com
              </a>
              <a
                href="tel:+917975594203"
                className="w-fit text-inherit outline-none transition-colors hover:text-footer-fg"
              >
                +91 7975594203
              </a>
            </address>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-widest text-footer-accent">
              Studio
            </h4>
            <nav aria-label="Studio pages" className="flex flex-col gap-3 text-sm">
              {[
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Work", href: "/work" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "Contact", href: "/contact" },
              ].map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="w-fit text-inherit outline-none transition-colors hover:text-footer-fg"
                >
                  {page.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-widest text-footer-accent">
              Network
            </h4>
            <nav aria-label="Social network profiles" className="flex flex-col gap-3 text-sm">
              {[
                { label: "Instagram", href: "https://instagram.com/graphikardia" },
                { label: "LinkedIn", href: "https://linkedin.com/company/graphikardia" },
                { label: "Facebook", href: "https://facebook.com/graphikardia" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-footer-accent outline-none transition-colors hover:text-footer-accent-strong"
                >
                  {social.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 text-xs md:flex-row">
          <nav aria-label="Legal pages" className="flex flex-wrap gap-4 md:gap-8">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms & Conditions", href: "/terms" },
              { label: "Cookie Policy", href: "/cookies" },
              { label: "Refund Policy", href: "/refund" },
            ].map((legal) => (
              <Link
                key={legal.href}
                href={legal.href}
                className="text-inherit outline-none transition-colors hover:text-footer-fg"
              >
                {legal.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}