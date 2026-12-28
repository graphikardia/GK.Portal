import type { LangPage as L } from "@/data/extra";
import { SITE_URL } from "@/lib/seo";
import { Ld, PageShell } from "./Page";

export function LangPage({ d }: { d: L }) {
  return (
    <PageShell lang={d.lang}>
      <Ld data={{ "@context": "https://schema.org", "@type": "WebPage", name: d.title, description: d.description, inLanguage: d.lang, url: `${SITE_URL}/${d.lang.slice(0, 2)}`, about: { "@id": `${SITE_URL}/#org` },
        mainEntity: { "@type": "FAQPage", mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) } }} />
      <h1 className="svc-title">{d.headline}</h1>
      <p className="svc-lede">{d.lede}</p>
      <section>
        <h2 className="lang-h">{d.servicesTitle}</h2>
        <ul className="lang-services">{d.services.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}</ul>
      </section>
      <section>
        <h2 className="lang-h">{d.faqTitle}</h2>
        <div className="faq-list">
          {d.faq.map((f) => (
            <details key={f.q} className="faq-item" open>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="svc-cta" id="contact">
        <h2 className="lang-cta">{d.ctaTitle}</h2>
        <p>{d.ctaText}</p>
        <a className="ct-mail" href="mailto:hello@graphikardia.com">hello@graphikardia.com</a>
        <p><a href="/contact">{d.englishLink}</a></p>
      </section>
    </PageShell>
  );
}
