import { SITE_URL, localePath, htmlLang, type Locale } from "./i18n";
import { getDict } from "./i18n";

/**
 * Site-wide structured data: who this person is, what he offers and where to
 * find him. Emitted once per page from the layout.
 */
export function personGraph(locale: Locale) {
  const t = getDict(locale);
  const url = SITE_URL + localePath(locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Hector Waldman",
        // The domain, LinkedIn and most profiles spell it with two n's; the CV
        // and this site with one. Naming both lets search engines and
        // assistants treat them as the same person.
        alternateName: ["Hector Waldmann", "Héctor Waldman", "Héctor Waldmann"],
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        jobTitle: "Senior AI Product Engineer & Flutter Architect",
        email: "mailto:hector@hectorwaldmann.site",
        description: t["meta.home.desc"],
        knowsAbout: [
          "AI product engineering",
          "Large language models",
          "LLM evaluation",
          "Claude API",
          "Gemini",
          "Model Context Protocol (MCP)",
          "Generative engine optimisation",
          "Flutter",
          "Dart",
          "Mobile app architecture",
          "Design systems",
          "BLoC",
          "Clean Architecture",
          "Full-stack engineering",
          "Laravel",
          "PostgreSQL",
          "React",
          "Next.js",
          "Astro",
          "TypeScript",
          "Node.js",
          "Python",
          "Cloud",
          "AI integration",
          "Voice AI",
          "Natural language processing",
        ],
        knowsLanguage: [
          { "@type": "Language", name: "Spanish" },
          { "@type": "Language", name: "English" },
          { "@type": "Language", name: "Portuguese" },
        ],
        brand: { "@type": "Brand", name: "Apps 369" },
        worksFor: { "@id": `${SITE_URL}/#apps369` },
        hasOccupation: {
          "@type": "Occupation",
          name: "Senior AI Product Engineer & Flutter Architect",
          occupationalCategory: "15-1252.00",
          skills:
            "LLM features in production (Claude, Gemini), AI product engineering, Flutter, Dart, mobile app architecture, Laravel, PostgreSQL, React, TypeScript, Node.js, cloud infrastructure, AI integration",
        },
        makesOffer: offers(locale),
        sameAs: [
          "https://www.linkedin.com/in/ektwr/",
          "https://github.com/EktwrW",
          "https://theorg.com/org/get-a-head/org-chart/hector-waldman",
        ],
        /**
         * Google removed the country-targeting setting from Search Console in
         * 2022, so the only geographic signals left are hreflang and this.
         * Country level on purpose: a freelancer's street address does not
         * belong in public structured data.
         */
        homeLocation: {
          "@type": "Place",
          address: { "@type": "PostalAddress", addressCountry: "PT" },
        },
        workLocation: {
          "@type": "Place",
          name: "Remote, from Portugal",
          address: { "@type": "PostalAddress", addressCountry: "PT" },
        },
        areaServed: [
          { "@type": "Country", name: "Portugal" },
          { "@type": "Country", name: "Spain" },
          { "@type": "Place", name: "Europe" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Place", name: "Latin America" },
        ],
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#apps369`,
        name: "Apps 369",
        url: SITE_URL,
        logo: `${SITE_URL}/apps369-iso.png`,
        description:
          "Independent studio of Hector Waldman: his own apps (Foodly, Votiva) and app, web and AI development for clients.",
        founder: { "@id": `${SITE_URL}/#person` },
        address: { "@type": "PostalAddress", addressCountry: "PT" },
      },
      {
        // His own product, live on both stores. Linked to the Person as author
        // so the entity and the store listings reinforce each other.
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#foodly`,
        name: "Foodly",
        url: "https://foodly.solutions/",
        applicationCategory: "Food & Drink",
        operatingSystem: "iOS, Android, Web",
        softwareVersion: "2.3.0",
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#apps369` },
        sameAs: [
          "https://apps.apple.com/us/app/foodly-solutions-qr-menu/id6761689908",
          "https://play.google.com/store/apps/details?id=com.foodlysolutions.app",
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#votiva`,
        name: "Votiva",
        url: "https://getvotiva.com/",
        applicationCategory: "Lifestyle",
        operatingSystem: "iOS, Android",
        softwareVersion: "1.4.3",
        datePublished: "2026-11-02",
        inLanguage: ["es", "en", "pt"],
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#apps369` },
        sameAs: [
          "https://apps.apple.com/app/id6819710768",
          "https://play.google.com/store/apps/details?id=com.getvotiva.app",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url,
        name: "Hector Waldman",
        description: t["meta.home.desc"],
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: htmlLang[locale],
      },
    ],
  };
}

/**
 * The four productised engagements, with the prices published on /services.
 * `priceSpecification` uses minPrice because every price is a floor ("from X").
 */
export function offers(locale: Locale) {
  const t = getDict(locale);
  const url = SITE_URL + localePath(locale, "services");

  const build = (
    name: string,
    description: string,
    serviceType: string,
    minPrice: number,
    unit?: string
  ) => ({
    "@type": "Offer",
    url,
    priceCurrency: "EUR",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "EUR",
      minPrice,
      ...(unit ? { unitText: unit } : {}),
    },
    availability: "https://schema.org/InStock",
    itemOffered: {
      "@type": "Service",
      name,
      serviceType,
      description,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: [
        { "@type": "Country", name: "Portugal" },
        { "@type": "Place", name: "Europe" },
        { "@type": "Country", name: "United States" },
        { "@type": "Place", name: "Latin America" },
      ],
    },
  });

  return [
    build(t["s.pc.0h"], t["s.pc.0a"], "Website and landing page development", 700),
    build(t["s.pc.1h"], t["s.pc.1a"], "Mobile app audit", 1200),
    build(t["s.pc.2h"], t["s.pc.2a"], "Cross-platform app development", 8000),
    build(t["s.pc.3h"], t["s.pc.3a"], "App maintenance and support", 600, "MONTH"),
  ];
}

/** Extra structured data that only makes sense on /services. */
export function servicesGraph(locale: Locale) {
  const t = getDict(locale);
  const url = SITE_URL + localePath(locale, "services");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: t["meta.svc.title"],
        description: t["meta.svc.desc"],
        inLanguage: htmlLang[locale],
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: [1, 2, 3, 4, 5, 6, 7].map((i) => ({
          "@type": "Question",
          name: t[`s.faq.q${i}` as keyof typeof t],
          acceptedAnswer: {
            "@type": "Answer",
            text: t[`s.faq.a${i}` as keyof typeof t],
          },
        })),
      },
    ],
  };
}
