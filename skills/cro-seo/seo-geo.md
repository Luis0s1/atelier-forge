# SKILL: SEO CHECKLIST, GEO (`/llms.txt`), AND LOCAL BUSINESS

Load before any deploy of a public site, and for any SEO, GEO, or local business request.

## 1. Pre-Deploy SEO Checklist

- [ ] Unique `<title>` per page (`Service + Brand`, about 50 to 60 characters) and a persuasive `<meta name="description">` (about 150 to 160 characters).
- [ ] One `<h1>` per page, logical heading order, descriptive link text.
- [ ] `<html lang="...">` set correctly; `hreflang` alternates for multilingual sites.
- [ ] `robots.txt` allows crawling of public pages and points to the sitemap.
- [ ] `sitemap.xml` is current and lists canonical URLs only.
- [ ] `<link rel="canonical">` on every page.
- [ ] `favicon.svg` plus fallback icons, and `apple-touch-icon`.
- [ ] Open Graph and Twitter tags: `og:title`, `og:description`, `og:image` (1200x630), `og:url`.
- [ ] Custom `404` and "Thank you" pages; the `404` returns a real 404 status.
- [ ] Breadcrumbs (with `BreadcrumbList` JSON-LD) on deep pages.
- [ ] Sticky mobile CTA where the page has one primary action.
- [ ] FAQ section with 5 real questions (with `FAQPage` JSON-LD only when the visible content matches).
- [ ] Core Web Vitals pass (see `.skills/core/perf.md`). Images have `alt`, `width`, `height`.
- [ ] Pages that must stay private use `noindex` and also require authentication (see `.skills/security-legal/lgpd-compliance.md`).

## 2. GEO: Generative Engine Optimization (`/llms.txt`)

Always create a `/llms.txt` file at the domain root, in clean Markdown. It is an emerging convention (not a formal standard) that helps language-model tools understand a site. Include:

- A one-paragraph, objective summary of what the site or product is.
- A list of key pages with **canonical URLs** and one-line descriptions.
- Frequently asked questions and structured facts (pricing model, supported regions, contact).
- Optional: a link to a longer `/llms-full.txt` with expanded content.

```markdown
# Brand Name

> One-sentence factual summary of what the product does and for whom.

## Key pages
- [Pricing](https://example.com/pricing): Plans, limits, and billing terms.
- [Docs](https://example.com/docs): Setup guide and API reference.
- [Contact](https://example.com/contact): Support channels and hours.

## FAQ
- **Is there a free plan?** Yes, with limits described on the pricing page.
```

Do not promise ranking or citation outcomes. Write accurate, specific, verifiable content, because that is what retrieval systems can use.

## 3. Local Businesses and Google Business Profile

For a physical or local business, inject JSON-LD `Schema.org/LocalBusiness` (use the most specific subtype available, for example `Dentist` or `Restaurant`) and guide the owner through **Google Business Profile** setup. Keep **NAP** consistent everywhere (Name, Address, Phone), plus opening hours and a link to collect reviews.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Business Name",
  "url": "https://example.com",
  "telephone": "+55-00-0000-0000",
  "image": "https://example.com/assets/img/storefront.jpg",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Street and number",
    "addressLocality": "City",
    "addressRegion": "ST",
    "postalCode": "00000-000",
    "addressCountry": "BR"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 0.0, "longitude": 0.0 },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "09:00",
    "closes": "18:00"
  }],
  "sameAs": ["https://www.instagram.com/handle"]
}
</script>
```

The values above are format examples. Replace every value with the business's real data supplied by the owner, and validate the result with Google's Rich Results Test before launch. Never publish invented addresses, ratings, or review counts.
