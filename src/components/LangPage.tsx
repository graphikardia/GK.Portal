import type { LangPage as L } from "@/data/extra";
import { SITE_URL } from "@/lib/seo";
import { Ld } from "./Page";
import { ThemeToggle } from "./ThemeToggle";

export function LangPage({ d }: { d: L }) {
  return (
    <main className="svc lang-page" lang={d.lang}>
      <Ld data={{ "@context": "https://schema.org", "@type": "WebPage", name: d.title, description: d.description, inLanguage: d.lang, url: `${SITE_URL}/${d.lang.slice(0, 2)}`, about: { "@id": `${SITE_URL}/#org` },
        mainEntity: { "@type": "FAQPage", mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) } }} />
      <header className="svc-nav">
        <a href="/" className="nav-mark"><span className="nav-heart" aria-hidden />graphikardia</a>
        <nav className="mono lang-switch" aria-label="Language">
          <a href="/" hrefLang="en">English</a> · <a href="/kn" hrefLang="kn">ಕನ್ನಡ</a> · <a href="/hi" hrefLang="hi">हिन्दी</a>
        </nav>
        <div className="nav-right"><ThemeToggle /><a href="#contact" className="nav-cta">{d.emailLabel}</a></div>
      </header>
      <h1 className="svc-title">{d.headline}</h1>
      <p className="svc-lede">{d.lede}</p>
      <section>
        <h2 className="mono lang-h">{d.servicesTitle}</h2>
        <ul className="lang-services">{d.services.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}</ul>
      </section>
      <section>
        <h2 className="mono lang-h">{d.faqTitle}</h2>
        <div className="faq-list">
          {d.faq.map((f) => (
            <details key={f.q} className="faq-item" open>
              <summary><span className="mono">?</span><h3>{f.q}</h3><i aria-hidden /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="svc-cta" id="contact">
        <h2 className="lang-cta">{d.ctaTitle}</h2>
        <p>{d.ctaText}</p>
        <a className="ct-mail" href="mailto:hello@graphikardia.com">hello@graphikardia.com</a>
        <p><a href="/#contact" className="mono">{d.englishLink} →</a></p>
      </section>
      <footer className="svc-foot mono"><span>© Graphikardia · Bengaluru</span><a href="/privacy">Privacy</a><a href="/terms">Terms</a></footer>
    </main>
  );
}
