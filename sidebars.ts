import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const product = (page: string) => `stylized-liquid-toolkit/${page}`;
const cheats = (page: string) => `aelichor-cheat-toolkit/${page}`;
const navigation = (page: string) => `world-navigation-toolkit/${page}`;

const sidebars: SidebarsConfig = {
  productsSidebar: [
    'products',
    {
      type: 'category', label: 'World Navigation Toolkit', collapsed: true,
      link: {type: 'doc', id: navigation('overview')},
      items: [
        navigation('quick-start'), navigation('project-setup'), navigation('showcase'),
        {type: 'category', label: 'Build and customize', collapsed: false, items: [
          navigation('maps-and-captures'), navigation('markers-and-profiles'),
          navigation('compass'), navigation('fog-and-discovery'), navigation('map-proxies'),
        ]},
        {type: 'category', label: 'Gameplay integration', items: [
          navigation('pings'), navigation('multiplayer'), navigation('packaging'),
        ]},
        navigation('settings'), navigation('api-reference'),
        {type: 'category', label: 'Help and release information', items: [
          navigation('troubleshooting'), navigation('faq'), navigation('known-limitations'),
          navigation('release-verification'), navigation('changelog'),
          navigation('downloads'), navigation('asset-notices'),
        ]},
      ],
    },
    {
      type: 'category', label: 'Aelichor Cheat Toolkit', collapsed: true,
      link: {type: 'doc', id: cheats('overview')},
      items: [
        cheats('quick-start'), cheats('using-the-toolkit'), cheats('settings'),
        cheats('console-commands'),
        cheats('provider-integration'), cheats('multiplayer-and-security'),
        cheats('api-reference'), cheats('changelog'),
        {type: 'category', label: 'Release verification', items: [
          cheats('verification/packaging'), cheats('verification/console-gameplay'),
          cheats('verification/multiplayer-console'), cheats('verification/max-health'),
          cheats('verification/ai-pause'), cheats('verification/menu-input'),
        ]},
        {type: 'category', label: 'Publisher reference', items: [
          cheats('publisher/packaging'), cheats('publisher/release-test-plan'),
        ]},
        cheats('troubleshooting'), cheats('downloads'), cheats('third-party-notices'),
      ],
    },
    {
      type: 'category', label: 'Stylized Liquid Toolkit', collapsed: false,
      link: {type: 'doc', id: product('overview')},
      items: [
        product('quick-start'), product('demo-examples'),
        {type: 'category', label: 'Build and customize', collapsed: false, items: [
          product('ui-integration'), product('world-space-containers'),
          product('container-profiles'), product('appearance-recipes'),
          product('translucent-flasks'), product('niagara-bubbles'),
          product('physics-responsive-slosh'),
        ]},
        {type: 'category', label: 'Gameplay integration', items: [
          product('value-sources'), product('gas-integration'), product('multiplayer'),
        ]},
        {type: 'category', label: 'Materials and variables',
          link: {type: 'doc', id: product('material-parameters')}, items: [
            product('materials/asset-catalog'), product('materials/ui'),
            product('materials/ui-legacy'), product('materials/body'),
            product('materials/surface'), product('materials/glass'),
            product('materials/translucent-body'), product('materials/translucent-surface'),
            product('materials/niagara'),
          ],
        },
        product('profile-catalog'), product('api-reference'),
        {type: 'category', label: 'Help and downloads', items: [
          product('troubleshooting'), product('known-limitations'),
          product('downloads'), product('third-party-notices'),
        ]},
      ],
    },
  ],
};

export default sidebars;
