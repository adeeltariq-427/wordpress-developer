import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applySeoToHtml,
  buildJsonLdGraph,
  buildRobotsTxt,
  buildSitemapXml,
  normalizeSiteUrl,
  resolveSeoConfig,
  resolveSiteUrl,
} from './seo';

test('normalizeSiteUrl handles protocol, trailing slashes, and rejects placeholders', () => {
  assert.equal(normalizeSiteUrl(''), '');
  assert.equal(normalizeSiteUrl('MY_APP_URL'), '');
  assert.equal(normalizeSiteUrl('adeeltarique.vercel.app/'), 'https://adeeltarique.vercel.app');
  assert.equal(normalizeSiteUrl('https://adeeltarique.com///'), 'https://adeeltarique.com');
  assert.equal(normalizeSiteUrl('javascript:alert(1)'), '');
});

test('resolveSiteUrl prefers explicit VITE_SITE_URL over Vercel or APP_URL fallbacks', () => {
  assert.equal(
    resolveSiteUrl({
      VITE_SITE_URL: 'https://adeeltarique.com',
      VERCEL_PROJECT_PRODUCTION_URL: 'adeel.vercel.app',
      APP_URL: 'https://ais.example.com',
    }),
    'https://adeeltarique.com',
  );
  assert.equal(
    resolveSiteUrl({
      VERCEL_PROJECT_PRODUCTION_URL: 'adeel.vercel.app',
    }),
    'https://adeel.vercel.app',
  );
});

test('buildJsonLdGraph includes Person, ProfilePage, and WebSite nodes with proper linking', () => {
  const resolved = resolveSeoConfig({
    VITE_SITE_URL: 'https://adeeltarique.com',
    VITE_GOOGLE_SITE_VERIFICATION: 'abc123token',
  });
  const graph = buildJsonLdGraph(resolved);
  assert.equal(graph['@context'], 'https://schema.org');
  const types = graph['@graph'].map((node) => node['@type']);
  assert.deepEqual(types, ['Person', 'ProfilePage', 'WebSite']);

  const person = graph['@graph'][0];
  const profilePage = graph['@graph'][1];
  assert.equal(person.name, 'Adeel Tarique');
  assert.equal(person.url, 'https://adeeltarique.com/');
  assert.deepEqual(profilePage.mainEntity, {'@id': 'https://adeeltarique.com/#person'});
});

test('buildRobotsTxt and buildSitemapXml output valid indexing directives', () => {
  const robots = buildRobotsTxt('https://adeeltarique.com');
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/adeeltarique\.com\/sitemap\.xml/);

  const sitemap = buildSitemapXml('https://adeeltarique.com', '2026-12-19');
  assert.match(sitemap, /<loc>https:\/\/adeeltarique\.com\/<\/loc>/);
  assert.match(sitemap, /<lastmod>2026-12-19<\/lastmod>/);
});

test('applySeoToHtml injects canonical, Open Graph image, verification tag, and escaped JSON-LD', () => {
  const template = '<html><head><!-- SEO_DYNAMIC_START -->old<!-- SEO_DYNAMIC_END --></head><body></body></html>';
  const resolved = resolveSeoConfig({
    VITE_SITE_URL: 'https://adeeltarique.com',
    VITE_GOOGLE_SITE_VERIFICATION: 'verify-"quote"',
  });
  const output = applySeoToHtml(template, resolved);
  assert.ok(output.includes('<link rel="canonical" href="https://adeeltarique.com/" />'));
  assert.ok(output.includes('<meta property="og:url" content="https://adeeltarique.com/" />'));
  assert.ok(output.includes('<meta property="og:image" content="https://adeeltarique.com/src/assets/images/'));
  assert.ok(output.includes('content="verify-&quot;quote&quot;"'));
  assert.ok(output.includes('"@type": "ProfilePage"'));
  assert.ok(!output.includes('>old<'));
});
