# Aelichor Workshop documentation

Docusaurus home for Aelichor Workshop products on Fab. Requires Node.js 20 or later.

```sh
npm ci
npm start
```

Open the Local URL printed by Docusaurus (normally http://localhost:3000).

```sh
npm run typecheck
npm run build
npm run serve
```

`build/` is the deployable static site. Broken page links, Markdown links, and anchors fail the build.

## Production configuration

Set `SITE_URL` to the final origin and, if deploying under a subdirectory, `BASE_URL` to its path with leading and trailing slashes. Local builds default to `http://localhost:3000/` and omit the sitemap. No production host is configured yet.

PowerShell example (replace the example domain before running):

```powershell
$env:SITE_URL = 'https://docs.example.com'
$env:BASE_URL = '/'
npm run build
```

## Content

- `docs/products.md`: product index.
- `docs/world-navigation-toolkit/`: 21 source-checked guides covering installation, maps, markers, compass, fog, proxies, pings, multiplayer, API, packaging, and support.
- `static/downloads/world-navigation-toolkit/`: searchable offline manual, documentation ZIP, original asset notice, and demo dependency mapping.
- `docs/aelichor-cheat-toolkit/`: 15 migrated release pages plus menu, settings, troubleshooting, downloads, and notices.
- `static/downloads/aelichor-cheat-toolkit/`: searchable offline HTML manual, original Markdown ZIP, and notices.
- `docs/stylized-liquid-toolkit/`: 28 migrated manual pages plus a downloads page.
- `static/downloads/stylized-liquid-toolkit/`: offline manual, original Markdown ZIP, material inventory, manifest, and texture provenance.
- `sidebars.ts`: product groups and chapter order.

To add a product, create its own directory under `docs/`, add a category in `sidebars.ts`, add it to `docs/products.md` and the homepage, and add its navbar entry in `docusaurus.config.ts`.

## Migration provenance

The Stylized Liquid Toolkit 1.0.1 documentation was copied from the existing ChatGPT Site's local source at `sites/stylized-liquid-toolkit-docs/dist` in the StylizedLiquidUI workspace. That working copy contains the November 21, 2026 reviewed updates, including Niagara bubbles, beyond the last published Site snapshot. All 28 Markdown pages were retained. Navigation links were adapted to Docusaurus; technical tables, API identifiers, defaults, product links, and notices were preserved.

Original downloadable files and the source ZIP remain byte-for-byte copies of that reviewed source. `migration/stylized-liquid-toolkit.json` records source hashes and destination paths. The ChatGPT Site remains available during the transition.


The Aelichor Cheat Toolkit 1.0.0 manual was migrated from the local release source at `fab-plugin-release/source/AelichorCheatToolkit` in the Cheat Tool workspace. All 15 Markdown files and the original third-party notice are retained in the offline ZIP. Online links were adapted to Docusaurus; publisher workflows and historical verification reports are labeled with their scope. The homepage, product index, sidebar, navbar, and downloads now support both products.

No existing Cheat Toolkit ChatGPT Site was identified. The user approved creating documentation from the local release source for aelichor-workshop. New menu, settings, and troubleshooting guides were checked against the release configuration, public settings header, and runtime implementation. `migration/aelichor-cheat-toolkit.json` records source hashes and destination paths. No production host or redirect has been configured.

Cheat Toolkit documentation lists **K** as the menu hotkey, including configuration examples and offline downloads. Original source hashes are retained in the migration manifest; `archive_sha256` records the current documentation ZIP contents after this correction.

World Navigation Toolkit 1.0.0 documentation was created from the source selected by `C:\RockUnreal\MapToolkit\ProductSubmission\LATEST-SUBMISSION.json`: archive revision 3 / content revision 2, tested on UE 5.8.4 and Win64. The 21 website chapters expand the release text guides and were checked against the public headers and relevant runtime implementations. They distinguish generic HUD setup from showcase setup, local exploration from replication, and the source plugin from the separate companion application.

The original release text documentation remains byte-for-byte in the documentation ZIP. The searchable manual is generated from the website chapters and embeds the included lab image for offline use. `migration/world-navigation-toolkit.json` records source and destination hashes, revisions, and provenance. The homepage, product index, navbar, footer, and sidebar include the product. No production host or Fab listing URL was supplied for this product.
