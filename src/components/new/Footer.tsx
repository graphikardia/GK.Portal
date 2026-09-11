import Link from "next/link";
import { FooterLogo } from "@/components/new/FooterLogo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg font-sans text-muted">
      <div className="container-page py-16">
        <div className="mb-8 grid grid-cols-1 gap-12 border-b border-line pb-16 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="mb-4 inline-block" aria-label="Graphikardia — home">
              <FooterLogo />
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed">
              A web design and digital marketing studio in Bangalore, India. We build websites, improve
              search visibility, and run performance marketing — reporting clearly on results.
            </p>
            <p className="text-xs uppercase tracking-widest">
              © {new Date().getFullYear()} Graphikardia Branding &amp; Digital Marketing Agency. All rights reserved.
            </p>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-widest text-fg">
              Headquarters
            </h4>
            <address className="flex flex-col gap-2 text-sm not-italic leading-relaxed">
              <span className="text-fg">Graphikardia Operations</span>
              <span>Bangalore, Karnataka</span>
              <span>India</span>
              <a href="mailto:hello@graphikardia.com" className="link-muted mt-2 outline-none">
                hello@graphikardia.com
              </a>
              <a href="tel:+917975594203" className="link-muted w-fit outline-none">
                +91 7975594203
              </a>
            </address>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-widest text-fg">Studio</h4>
            <nav aria-label="Studio pages" className="flex flex-col gap-3 text-sm">
              {[
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Work", href: "/work" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "Contact", href: "/contact" },
              ].map((page) => (
                <Link key={page.href} href={page.href} className="link-muted w-fit outline-none">
                  {page.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="mb-6 text-xs font-semibold uppercase tracking-widest text-fg">Network</h4>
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
                  className="link-accent w-fit outline-none"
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
              <Link key={legal.href} href={legal.href} className="link-muted outline-none">
                {legal.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}