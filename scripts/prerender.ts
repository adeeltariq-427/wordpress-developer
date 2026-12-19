import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import dotenv from 'dotenv';
import {
  applySeoToHtml,
  buildRobotsTxt,
  buildSitemapXml,
  resolveSeoConfig,
} from '../src/utils/seo';

dotenv.config();

async function prerender() {
  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, 'dist');
  const distSsrDir = path.resolve(rootDir, 'dist-ssr');
  const templatePath = path.join(distDir, 'index.html');
  const ssrEntryPath = path.join(distSsrDir, 'entry-server.js');

  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run "vite build" first.');
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error('dist-ssr/entry-server.js not found. Run SSR build first.');
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const ssrModule = (await import(pathToFileURL(ssrEntryPath).href)) as {
    render: () => string;
  };
  const appHtml = ssrModule.render();

  const resolvedSeo = resolveSeoConfig(process.env);
  const withAppHtml = templateHtml.replace('<!--app-html-->', appHtml);
  const finalHtml = applySeoToHtml(withAppHtml, resolvedSeo);

  fs.writeFileSync(templatePath, finalHtml, 'utf-8');
  fs.writeFileSync(
    path.join(distDir, 'robots.txt'),
    buildRobotsTxt(resolvedSeo.siteUrl),
    'utf-8',
  );
  fs.writeFileSync(
    path.join(distDir, 'sitemap.xml'),
    buildSitemapXml(resolvedSeo.siteUrl, resolvedSeo.lastModified),
    'utf-8',
  );

  // Clean up temporary SSR bundle so only static output ships to Vercel
  fs.rmSync(distSsrDir, {recursive: true, force: true});

  console.log(
    `[prerender] Pre-rendered dist/index.html (${appHtml.length} chars), robots.txt, and sitemap.xml`,
  );
}

prerender().catch((error) => {
  console.error('[prerender] Failed:', error);
  process.exit(1);
});
