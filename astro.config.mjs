// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Static output: `npm run build` writes plain files to dist/, ready for Vercel.
// The landing pages live in src/pages. Docs live in src/content/docs/docs/,
// so they are served under /docs/.
export default defineConfig({
  // TODO(task 8): set the real domain once Obed picks one.
  site: 'https://seggo.example',
  output: 'static',
  integrations: [
    starlight({
      title: 'Seggo docs',
      logo: { src: './src/assets/logo.svg', replacesTitle: false },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/tokens.css', './src/styles/starlight.css'],
      sidebar: [
        { label: 'Get started', items: [{ autogenerate: { directory: 'docs/start' } }] },
        { label: 'Connect your tools', items: [{ autogenerate: { directory: 'docs/tools' } }] },
        { label: 'Work in parallel', items: [{ autogenerate: { directory: 'docs/parallel' } }] },
      ],
    }),
  ],
});
