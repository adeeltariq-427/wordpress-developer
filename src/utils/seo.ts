import {portfolioConfig} from '../config/portfolio';
import {isValidExternalUrl} from './portfolioHelpers';

export interface ResolvedSeoConfig {
  siteUrl: string;
  canonicalUrl: string;
  title: string;
  description: string;
  ogImageUrl: string;
  ogImageAlt: string;
  googleSiteVerification: string;
  locale: string;
  lastModified: string;
}

export function normalizeSiteUrl(raw: string | undefined): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'MY_APP_URL') return '';
  const withProtocol =
    trimmed.startsWith('http://') || trimmed.startsWith('https://')
      ? trimmed
      : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, '');
  } catch {
    return '';
  }
}

export function resolveSiteUrl(env: Record<string, string | undefined> = {}): string {
  const candidates = [
    portfolioConfig.seo.siteUrl,
    env.VITE_SITE_URL,
    env.VERCEL_PROJECT_PRODUCTION_URL,
    env.VERCEL_URL,
    env.APP_URL,
  ];
  for (const candidate of candidates) {
    const normalized = normalizeSiteUrl(candidate);
    if (normalized) return normalized;
  }
  return '';
}

export function resolveSeoConfig(
  env: Record<string, string | undefined> = {},
): ResolvedSeoConfig {
  const siteUrl = resolveSiteUrl(env);
  const canonicalUrl = siteUrl ? `${siteUrl}/` : '';
  const ogImagePath = portfolioConfig.seo.ogImage.startsWith('/')
    ? portfolioConfig.seo.ogImage
    : `/${portfolioConfig.seo.ogImage}`;
  const ogImageUrl = siteUrl ? `${siteUrl}${ogImagePath}` : ogImagePath;
  const googleSiteVerification = (
    portfolioConfig.seo.googleSiteVerification ||
    env.VITE_GOOGLE_SITE_VERIFICATION ||
    ''
  ).trim();

  return {
    siteUrl,
    canonicalUrl,
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
    ogImageUrl,
    ogImageAlt: portfolioConfig.seo.ogImageAlt,
    googleSiteVerification,
    locale: portfolioConfig.seo.locale,
    lastModified: portfolioConfig.seo.lastModified,
  };
}

export function escapeHtmlAttribute(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildJsonLdGraph(resolved: ResolvedSeoConfig) {
  const {personal, education, social, seo} = portfolioConfig;
  const sameAs = [social.linkedin, social.github].filter((url) =>
    isValidExternalUrl(url),
  );
  const personId = resolved.canonicalUrl
    ? `${resolved.canonicalUrl}#person`
    : '#person';
  const websiteId = resolved.canonicalUrl
    ? `${resolved.canonicalUrl}#website`
    : '#website';
  const profilePageId = resolved.canonicalUrl
    ? `${resolved.canonicalUrl}#profilepage`
    : '#profilepage';

  const personNode: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: personal.fullName,
    alternateName: 'Adeel Tariq',
    jobTitle: 'CMS & WordPress Developer',
    description: seo.description,
    email: `mailto:${personal.email}`,
    telephone: personal.phoneDisplay.replace(/\s+/g, ''),
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'PK',
      addressLocality: 'Shaheed Benazirabad',
    },
    homeLocation: {
      '@type': 'Country',
      name: 'Pakistan',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: education.institution,
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: education.degree,
    },
    knowsAbout: [
      'WordPress Development',
      'CMS Development',
      'Elementor Pro',
      'WooCommerce',
      'Shopify Store Customization',
      'Frontend Development',
      'React.js',
      'Tailwind CSS',
      'Responsive Web Design',
      'Technical SEO',
      'Website Performance Optimization',
    ],
  };

  if (resolved.canonicalUrl) {
    personNode.url = resolved.canonicalUrl;
    personNode.image = `${resolved.siteUrl}${personal.profileImage}`;
  }
  if (sameAs.length > 0) {
    personNode.sameAs = sameAs;
  }

  const profilePageNode: Record<string, unknown> = {
    '@type': 'ProfilePage',
    '@id': profilePageId,
    name: seo.title,
    description: seo.description,
    inLanguage: 'en',
    dateCreated: '2026-01-01',
    dateModified: resolved.lastModified,
    mainEntity: {'@id': personId},
    isPartOf: {'@id': websiteId},
  };
  if (resolved.canonicalUrl) {
    profilePageNode.url = resolved.canonicalUrl;
    profilePageNode.primaryImageOfPage = {
      '@type': 'ImageObject',
      url: resolved.ogImageUrl,
    };
  }

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: personal.fullName,
    description: seo.description,
    inLanguage: 'en',
    author: {'@id': personId},
  };
  if (resolved.canonicalUrl) {
    websiteNode.url = resolved.canonicalUrl;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [personNode, profilePageNode, websiteNode],
  };
}

export function buildRobotsTxt(siteUrl: string): string {
  const lines = ['User-agent: *', 'Allow: /'];
  if (siteUrl) {
    lines.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
  }
  return `${lines.join('\n')}\n`;
}

export function buildSitemapXml(siteUrl: string, lastModified: string): string {
  const loc = siteUrl ? `${siteUrl}/` : '/';
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${escapeXml(lastModified)}</lastmod>`,
    '    <changefreq>monthly</changefreq>',
    '    <priority>1.0</priority>',
    '  </url>',
    '</urlset>',
    '',
  ].join('\n');
}

export function applySeoToHtml(
  html: string,
  resolved: ResolvedSeoConfig,
): string {
  const dynamicTags: string[] = [];

  if (resolved.canonicalUrl) {
    const safeCanonical = escapeHtmlAttribute(resolved.canonicalUrl);
    dynamicTags.push(`    <link rel="canonical" href="${safeCanonical}" />`);
    dynamicTags.push(`    <meta property="og:url" content="${safeCanonical}" />`);
  }

  if (resolved.ogImageUrl) {
    const safeOgImage = escapeHtmlAttribute(resolved.ogImageUrl);
    const safeOgAlt = escapeHtmlAttribute(resolved.ogImageAlt);
    dynamicTags.push(`    <meta property="og:image" content="${safeOgImage}" />`);
    dynamicTags.push(`    <meta property="og:image:alt" content="${safeOgAlt}" />`);
    dynamicTags.push(`    <meta name="twitter:image" content="${safeOgImage}" />`);
    dynamicTags.push(`    <meta name="twitter:image:alt" content="${safeOgAlt}" />`);
  }

  if (resolved.googleSiteVerification) {
    const safeToken = escapeHtmlAttribute(resolved.googleSiteVerification);
    dynamicTags.push(
      `    <meta name="google-site-verification" content="${safeToken}" />`,
    );
  }

  const jsonLd = JSON.stringify(buildJsonLdGraph(resolved), null, 2).replace(
    /</g,
    '\\u003c',
  );
  const seoInjection = [
    dynamicTags.join('\n'),
    `    <script type="application/ld+json">\n${jsonLd}\n    </script>`,
  ]
    .filter(Boolean)
    .join('\n');

  const withoutPlaceholder = html.replace(
    /<!--\s*SEO_DYNAMIC_START\s*-->[\s\S]*?<!--\s*SEO_DYNAMIC_END\s*-->/,
    `<!-- SEO_DYNAMIC_START -->\n${seoInjection}\n    <!-- SEO_DYNAMIC_END -->`,
  );

  return withoutPlaceholder;
}
