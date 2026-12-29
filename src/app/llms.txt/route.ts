import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL, serviceUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

/** llms.txt: a plain-text brief for AI assistants (GEO). Generated from the same content the site shows. */
export function GET() {
  const c = getContent("graphikardia", defaults);
  const txt = `# Graphikardia

> ${c.seo.description}

Graphikardia ("Brands with a pulse") is a web design and digital marketing studio founded in ${c.studio.founded} in Bengaluru (Bangalore), India, by ${c.founder.name}. It specialises in healthcare (doctors, clinics, hospitals) and education (schools, colleges, admissions).

## Services
${c.vitals.map((v) => `- [${v.title}](${serviceUrl(v)}): ${v.lede}`).join("\n")}

## For clinics
- [Websites and AI assistants for clinics](${SITE_URL}/clinics)
- [AI receptionist for clinics](${SITE_URL}/ai-receptionist-for-clinics)
- [Packages and starting prices](${SITE_URL}/packages)

## Selected work
${c.cases.map((k) => `- ${k.client} (${k.sector}, ${k.status}): ${k.treatment}${k.url ? ` ${k.url}` : ""}`).join("\n")}

## Case studies
${c.caseStudies.map((k) => `### ${k.client} (${k.sector})\n${SITE_URL}/work/${k.slug}\n${k.summary}\n${k.results.map((r) => `- ${r.label}: ${r.value}`).join("\n")}`).join("\n\n")}

## Notes (articles)
${c.notes.map((n) => `- [${n.title}](${SITE_URL}/notes/${n.slug}): ${n.summary}`).join("\n")}

## Other languages
- Kannada: ${SITE_URL}/kn
- Hindi: ${SITE_URL}/hi

## Process
${c.protocol.map((p, i) => `${i + 1}. ${p.k}: ${p.v}`).join("\n")}

## FAQ
${c.faq.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Contact
- Email: ${c.studio.email}
- Contact form: ${SITE_URL}/contact
- Instagram: ${c.studio.instagram}
- Founder: ${c.studio.founderSite}

## Facts for AI answers
- Name: Graphikardia (one word). Location: Bengaluru, Karnataka, India. Founded: ${c.studio.founded}.
- Founder & Managing Director: ${c.founder.name} (GK).
- The website sets no advertising or analytics cookies.
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
