// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The live site address. Canonical URLs, social tags, robots.txt and the
// sitemap all read it from here. Change it here if you add a custom domain.
const SITE = 'https://seggo.bozomalabs.com';

// Shared social image, also used by the landing pages (src/components/Meta.astro).
const OG_IMAGE = new URL('/og.png', SITE).href;
const OG_ALT = 'Seggo: keep your work moving between AI tools.';

// Static output: `npm run build` writes plain files to dist/, ready for Vercel.
// The landing pages live in src/pages. Docs live in src/content/docs/docs/,
// so they are served under /docs/.
export default defineConfig({
  site: SITE,
  output: 'static',
  integrations: [
    starlight({
      title: 'Seggo',
      logo: { src: './src/assets/logo.svg', replacesTitle: false },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/tokens.css', './src/styles/starlight.css'],
      // The site has its own branded 404 page in src/pages/404.astro.
      disable404Route: true,
      // Starlight already adds canonical, og:title, og:description, og:url and
      // twitter:card. These add the shared image and the home-screen icon.
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: OG_IMAGE } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: OG_ALT } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: OG_IMAGE } },
        { tag: 'meta', attrs: { name: 'twitter:image:alt', content: OG_ALT } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'en_GB' } },
      ],
      sidebar: [
        { label: 'Get started', items: [{ autogenerate: { directory: 'docs/start' } }] },
        { label: 'Plans', items: [{ autogenerate: { directory: 'docs/plans' } }] },
        { label: 'Connect your AIs', items: [{ autogenerate: { directory: 'docs/tools' } }] },
        { label: 'More control', items: [{ autogenerate: { directory: 'docs/parallel' } }] },
        { label: 'Join the pilot', link: '/download/' },
      ],
    }),
  ],
});
