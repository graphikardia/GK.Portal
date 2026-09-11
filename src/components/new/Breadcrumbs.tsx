import Link from "next/link";

const BASE_URL = "https://graphikardia.com";

export function Breadcrumbs({
  crumbs,
}: Readonly<{
  crumbs: { name: string; path?: string }[];
}>) {
  const items = [{ name: "Home", path: "/" }, ...crumbs];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      ...(crumb.path ? { item: `${BASE_URL}${crumb.path}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="mb-8 w-full">
        <ol className="flex flex-wrap items-center gap-2 text-sm font-sans text-muted">
          {items.map((crumb, i) => {
            const last = i === items.length - 1;
            return (
              <li key={crumb.name} className="flex items-center gap-2">
                {crumb.path && !last ? (
                  <Link
                    href={crumb.path}
                    className="link-muted underline-offset-4 outline-none hover:underline"
                  >
                    {crumb.name}
                  </Link>
                ) : (
                  <span aria-current="page">{crumb.name}</span>
                )}
                {!last && (
                  <svg
                    className="size-3 text-line-strong"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}