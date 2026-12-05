import { SITE_URL } from "@/lib/seo";
import { ThemeToggle } from "./ThemeToggle";

/** Shared frame for the inner pages: services, case studies, notes, legal, language pages. */
export function PageShell({ crumbs, children, lang }: { crumbs: [string, string][]; children: React.ReactNode; lang?: string }) {
  return (
    <main className="svc" lang={lang}>
      <header className="svc-nav">
        <a href="/" className="nav-mark"><span className="nav-heart" aria-hidden />graphikardia</a>
        <nav className="mono" aria-label="Breadcrumb">
          <a href="/">Home</a>
          {crumbs.map(([label, href], i) => (
            <span key={href}> / {i === crumbs.length - 1 ? <span>{label}</span> : <a href={href}>{label}</a>}</span>
          ))}
        </nav>
        <div className="nav-right"><ThemeToggle /><a href="/#contact" className="nav-cta">Book a check-up</a></div>
      </header>
      {children}
      <footer className="svc-foot mono">
        <span>© Graphikardia · Bengaluru</span>
        <a href="/#vitals">Services</a>
        <a href="/work/dr-darshana-reddy">Case studies</a>
        <a href="/notes">Notes</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="/kn" hrefLang="kn">ಕನ್ನಡ</a>
        <a href="/hi" hrefLang="hi">हिन्दी</a>
      </footer>
    </main>
  );
}

export function breadcrumbLd(crumbs: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Graphikardia", "/"], ...crumbs].map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${href === "/" ? "" : href}` })),
  };
}

export const Ld = ({ data }: { data: unknown }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);
