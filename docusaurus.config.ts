// docusaurus.config.ts
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Step-to-Sign',
  tagline: 'La Billetera Cyborg para la era Sui. Tu firma cripto, a un paso de distancia.',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://step-to-sign.vercel.app', // Asumimos que lo desplegaremos en Vercel
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  organizationName: 'TeamCyborgSui', // Tu usuario/organización de GitHub
  projectName: 'step-to-sign-docs', // El nombre de tu repo

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },

  presets: [
    [
      'classic',
      // ======================= SECCIÓN CORREGIDA =======================
      // El "satisfies Preset.Options" ahora se aplica directamente al objeto
      // de configuración, no al array que lo contiene.
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/TeamCyborgSui/step-to-sign-docs/tree/main/',
        },
        blog: {
          showReadingTime: true,
          editUrl:
            'https://github.com/TeamCyborgSui/step-to-sign-docs/tree/main/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
      // ===================== FIN DE LA SECCIÓN CORREGIDA =====================
    ],
  ],

  themeConfig: {
    // Reemplaza con el logo de tu proyecto
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'Step-to-Sign',
      logo: {
        alt: 'Step-to-Sign Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentación',
        },
        {to: '/blog', label: 'Blog / Diario', position: 'left'},
        {
          href: 'https://github.com/TeamCyborgSui/step-to-sign-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introducción',
              to: '/docs/intro',
            },
            {
              label: 'Arquitectura',
              to: '/docs/architecture',
            },
          ],
        },
        {
          title: 'Comunidad',
          items: [
            {
              label: 'Sui',
              href: 'https://sui.io',
            },
            {
              label: 'Discord (Sui)',
              href: 'https://discord.com/invite/sui',
            },
            {
              label: 'Twitter',
              href: 'https://twitter.com/sui_foundation',
            },
          ],
        },
        {
          title: 'Más',
          items: [
            {
              label: 'Blog / Diario',
              to: '/blog',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/TeamCyborgSui/step-to-sign-docs',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Team Cyborg Sui. Construido con Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;