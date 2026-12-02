import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Aelichor Workshop',
  tagline: 'Documentation for Aelichor Workshop products on Fab.',
  favicon: 'img/workshop-mark.svg',
  future: {v4: true},
  // Set SITE_URL to the real origin before a production deployment.
  url: process.env.SITE_URL || 'https://BoeckmannLee.github.io',
  baseUrl: process.env.BASE_URL || '/aelichor-workshop/',
  organizationName: 'BoeckmannLee', // Usually your GitHub org/user name
  projectName: 'Aelichor-Workshop', // Usually your repo name
  trailingSlash: false, // Prevents duplicate URL issues on GitHub Pages
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    format: 'detect',
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },
  i18n: {defaultLocale: 'en', locales: ['en']},
  presets: [
    ['classic', {
      docs: {sidebarPath: './sidebars.ts'},
      blog: false,
      // Local builds have no production canonical domain or sitemap.
      sitemap: process.env.SITE_URL ? {} : false,
      theme: {customCss: './src/css/custom.css'},
    } satisfies Preset.Options],
  ],
  themeConfig: {
    colorMode: {defaultMode: 'dark', respectPrefersColorScheme: true},
    navbar: {
      title: 'Aelichor Workshop',
      logo: {alt: 'Aelichor Workshop', src: 'img/workshop-mark.svg', width: 32, height: 32},
      items: [
        {to: '/docs/products', label: 'Documentation', position: 'left'},
        {label: 'Products', position: 'left', items: [
          {label: 'World Navigation Toolkit', to: '/docs/world-navigation-toolkit'},
          {label: 'Aelichor Cheat Toolkit', to: '/docs/aelichor-cheat-toolkit'},
          {label: 'Stylized Liquid Toolkit', to: '/docs/stylized-liquid-toolkit'},
        ]},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {title: 'Documentation', items: [
          {label: 'All products', to: '/docs/products'},
          {label: 'World Navigation Toolkit', to: '/docs/world-navigation-toolkit'},
          {label: 'Aelichor Cheat Toolkit', to: '/docs/aelichor-cheat-toolkit'},
          {label: 'Stylized Liquid Toolkit', to: '/docs/stylized-liquid-toolkit'},
          {label: 'Quick start', to: '/docs/stylized-liquid-toolkit/quick-start'},
        ]},
        {title: 'Resources', items: [
          {label: 'Navigation Toolkit downloads', to: '/docs/world-navigation-toolkit/downloads'},
          {label: 'Cheat Toolkit downloads', to: '/docs/aelichor-cheat-toolkit/downloads'},
          {label: 'Liquid Toolkit downloads', to: '/docs/stylized-liquid-toolkit/downloads'},
          {label: 'Liquid Toolkit notices', to: '/docs/stylized-liquid-toolkit/third-party-notices'},
        ]},
      ],
      copyright: `© ${new Date().getFullYear()} Aelichor Workshop. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['cpp', 'ini'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
