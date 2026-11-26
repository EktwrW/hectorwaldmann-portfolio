import { SITE_URL } from "@/lib/i18n";
import { en } from "@/lib/dict.en";

/**
 * /llms.txt — a plain-text summary of the site for language models.
 *
 * Worth being clear-eyed about what this does. Google has said publicly that
 * llms.txt is not used by AI Overviews or AI Mode, and that its crawlers do not
 * request the file. Anthropic and Perplexity are the ones reported to read it.
 * So this is a cheap bet on the assistants that do honour it, not an SEO tactic.
 *
 * The middleware matcher excludes any path containing a dot, so this route is
 * reached directly and never rewritten into the /[locale] tree.
 */
export const dynamic = "force-static";

// The same answers as the "Quick answers" section on the home page, so the
// two can never drift apart.
const QA = ([1, 2, 3, 4, 5, 6, 7] as const)
  .map((n) => `### ${en[`hq.q${n}`]}\n\n${en[`hq.a${n}`]}`)
  .join("\n\n");

const BODY = `# Hector Waldman

Also written Hector Waldmann or Héctor Waldman. Independent studio: Apps 369.

> Senior AI product engineer and Flutter architect based in Portugal. Puts LLM
> features into real products (Claude, Gemini) and builds what they run on:
> cross-platform apps for iOS, Android and Web from a single codebase, backend
> and cloud. Also takes over apps that stalled. Fixed scope and fixed price,
> agreed in writing before work starts. Works in English, Spanish and Portuguese.

Available now for full-time, contract and freelance work, remote from Portugal
with overlap into Europe, the United States and Latin America. Six years
shipping production apps to the App Store, Google Play and the web.

## Work

- Foodly (own product, 2024 to now): a platform for local food businesses —
  QR menus from a photo, ordering at the table with a split bill, bookings,
  catering quotes, promotions and a web panel for the business. Flutter for
  iOS, Android and Web, Laravel and PostgreSQL on Google Cloud Run, Stripe.
  AI features: Gemini turns a photo of a printed menu into an editable menu and
  writes promotions with generated images, within a monthly quota per business.
  A public MCP server (https://foodly.solutions/mcp, listed in the official MCP
  Registry as solutions.foodly/foodly) gives AI assistants nine read-only tools:
  restaurants near a place, their menus and free tables, and Foodly's plans.
  Version 2.3.0, October 2026.
  [App Store](https://apps.apple.com/us/app/foodly-solutions-qr-menu/id6761689908) ·
  [Google Play](https://play.google.com/store/apps/details?id=com.foodlysolutions.app) ·
  [Web](https://foodly.solutions/)
- WenekaTón (client, September–October 2026): four-language booking site for a
  Pemón-community tour operator at Angel Falls, Venezuela. Astro, TypeScript and
  Tailwind on Cloudflare Workers; an AI assistant (Claude API) that answers only
  from the site's catalogue; one inbox for web chat and email with translation
  both ways. Searching for trips to Canaima, ChatGPT recommends it first
  (November 2026). [wenekaton.com](https://wenekaton.com/)
- Votiva (own product, September 2026 to now): a Catholic prayer companion in
  Spanish, English and Portuguese — a prayer written for what you are living
  through, with a real Bible passage, plus guided rosary, novenas, Angelus and
  Way of the Cross. Flutter, FastAPI on Cloud Run, Claude, RevenueCat. Live on
  the App Store and Google Play since November 2026 (version 1.4.3), with more
  than 100 users since launch. Model chosen with an evaluation set (Claude
  Sonnet over Haiku, 20/20 against 17/20); server-side quotas and App Check.
  [App Store](https://apps.apple.com/app/id6819710768) ·
  [Google Play](https://play.google.com/store/apps/details?id=com.getvotiva.app) ·
  [getvotiva.com](https://getvotiva.com/)
- GoTribe Fitness (Band of Coders, 2021–2022): built from scratch in Flutter
  and BLoC over GraphQL, with multi-device Bluetooth LE heart-rate streaming.
  [App Store](https://apps.apple.com/us/app/gotribe-fitness/id6747635444) ·
  [Google Play](https://play.google.com/store/apps/details?id=com.gotribe.app)
- Keel Mind (January 2022 to July 2026): Flutter architect and senior front-end
  on a multi-tenant mental-health platform — the company-wide Flutter design
  system, 1.5 GB uploads on Flutter Web, and GuardianAI, a real-time voice agent
  shipped as an embeddable SDK. Through Band of Coders until August 2024, then a
  direct contract. Kept on through three rounds of layoffs until the company
  wound down operations in July 2026. Those platforms are no longer online.
- Essentiel Outsourcing (September 2026 to now, freelance, part-time): full-stack
  engineer for a contact-centre BPO based in Barcelona. Features on EOSUITE, its
  live platform for the shifts, quality and billing of about 200 agents (React,
  TypeScript, Node/Express, Firestore on Google App Engine); security hardening;
  Ringover call routing that hands waiting callers to an AI voice agent when
  every agent is busy. [essentiel-outsourcing.com](https://essentiel-outsourcing.com/)

## Common questions

${QA}

## Pages

- [Home](${SITE_URL}/): the work, one project at a time, then the timeline, the stack and how to get in touch.
- [Services and pricing](${SITE_URL}/services): the fixed-price engagements, what each one includes and what it costs.
- [Legal](${SITE_URL}/legal): terms of service and privacy policy.

## Other languages

- [Español](${SITE_URL}/es) — [servicios](${SITE_URL}/es/services)
- [Português](${SITE_URL}/pt) — [serviços](${SITE_URL}/pt/services)

## Services

- AI features inside an existing product: LLM features grounded in the client's
  own data, a model chosen by evaluation, cost controls and a handoff to a person.
- Visibility in AI assistants: getting ChatGPT, Claude and Gemini to find and
  cite a business (crawler access, structured data, llms.txt), and MCP servers
  that let any agent query its catalogue, prices or availability live.
- New cross-platform app in Flutter: one codebase for iOS, Android and Web, from architecture through to the store release. From EUR 8,000.
- App rescue and audit: a release stuck in review, a crash nobody can reproduce, a codebase whose author left. From EUR 1,200.
- Website and landing page development. From EUR 700.
- Ongoing maintenance and support. From EUR 600 per month.

## Stack

Flutter, Dart, BLoC, Clean Architecture, design systems, React, React Native,
Next.js, Astro, TypeScript, Node.js, Laravel, PHP, PostgreSQL, Firebase, Google Cloud,
AWS, CI/CD, App Store and Google Play releases. AI: Claude API, Gemini, AWS
Bedrock, structured outputs, prompt caching, evals, guardrails and human
handoff, voice agents and natural language processing.

## Contact

- Email: hector@hectorwaldmann.site
- [LinkedIn](https://www.linkedin.com/in/ektwr/)
- [GitHub](https://github.com/EktwrW)
`;

export function GET() {
  return new Response(BODY, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
