import { SITE_URL } from "@/lib/seo";

const LINKS = [["Work", "/work"], ["Services", "/services"], ["Packages", "/packages"], ["Videos", "/videos"], ["Notes", "/notes"], ["About", "/about"]];

/** Shared frame for every public page. */
export function PageShell({ crumbs = [], children, lang, home = false }: { crumbs?: [string, string][]; children: React.ReactNode; lang?: string; home?: boolean }) {
  const here = crumbs[0]?.[1];
  const links = LINKS.map(([l, h]) => <a key={h} href={h} aria-current={here === h ? "page" : undefined}>{l}</a>);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav" lang="en-IN"><div className="wrap"><div className="nav-in">
        <a className="brand" href="/"><i aria-hidden />graphikardia</a>
        <nav className="nav-links" aria-label="Main">{links}</nav>
        <a className="btn" href="/contact">Get a free check</a>
        <details className="menu"><summary>Menu</summary><nav aria-label="Main menu">{links}<a href="/contact">Get a free check</a></nav></details>
      </div></div></header>
      <main id="main" lang={lang} className={home ? "" : "inner wrap"}>
        {crumbs.length > 1 && <nav className="crumbs" aria-label="Breadcrumb"><a href={crumbs[0][1]}>{crumbs[0][0]}</a> / <span>{crumbs[1][0]}</span></nav>}
        {children}
      </main>
      {here !== "/contact" && <a className="btn stick" href="/contact" lang="en-IN">Get a free check</a>}
      <footer lang="en-IN"><div className="wrap">
        <span>© 2026 Graphikardia, Bangalore</span>
        <a href="mailto:hello@graphikardia.com">hello@graphikardia.com</a><a href="https://www.instagram.com/graphikardia">Instagram</a>
        <a href="/clinics">For clinics</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/kn" hrefLang="kn">ಕನ್ನಡ</a><a href="/hi" hrefLang="hi">हिन्दी</a>
      </div></footer>
    </>
  );
}

export const CallToAction = ({ title = "Get a free check of your website", imgs = ["/work/raksha-m.webp", "/work/vruksho-m.webp"] }: { title?: string; imgs?: string[] }) => (
  <section className="cta"><div><h2>{title}</h2><p>We look at your website, your Google visibility and your social media, and reply within one working day.</p><a className="btn" href="/contact">Get a free check</a></div>
    <div className="phones" aria-hidden>{imgs.map((src) => <img key={src} src={src} alt="" loading="lazy" />)}</div></section>
);

export function breadcrumbLd(crumbs: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Graphikardia", "/"], ...crumbs].map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${href === "/" ? "" : href}` })),
  };
}

export const Ld = ({ data }: { data: unknown }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);
