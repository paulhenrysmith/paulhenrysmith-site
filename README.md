# Paul Smith’s portfolio

This Astro site has ten pages. Work links to six projects and the Music + AI research page. A separate page on the Kartel project explains the first release. About includes the design approach and selected experience. The build produces static files in `dist/` and uses no database, API credentials or remote assets. Prototype, App Store, video and social links open external services.

## Run locally

Use Node.js 24 and npm. The project was built with Node.js 24.22.3 and npm 11.19.1.

```sh
npm ci
npm run dev
```

To check the production build, run these commands from the repository root.

```sh
npm run build
npm run preview
```

Use the address printed by Astro. Serve `dist/` from the root of a web server. The single-file HTML review is a separate export with the same content.

## Bolt hosting

Import `paulhenrysmith/paulhenrysmith-site` on `main` as its own project. Build from the repository root with `npm run build` and publish `dist/`. Use the new project's Bolt address for review. The build uses `SITE_URL` or the host-provided `URL`, when available, to point social preview images at that deployment.

## Edit

- `src/work.ts` sets the order, URLs, copy and supporting material for the six projects. The first three appear as features on the homepage. The `model` sections on Google and Wanderby contain the Model UX examples.
- `src/pages/` contains Work, About, Music + AI, the Kartel process article and the shared project template. Only the six projects in `work` participate in the Next project links.
- `src/components/` and `src/site.css` define navigation, typography, layouts and product imagery.
- The shared header uses the original transparent wordmark at `public/assets/paul-smith-logo-transparent.png`. The tab icon and Apple touch icon both use `public/P-favicon.png`.
- `src/components/ShoppingStory.astro` contains the illustrative coffee story. The project and homepage share the generated editorial image in `public/assets/morning-coffee.webp`.
- `public/image-viewer.js` enhances the image links with a native dialog and zoom. The site also works with scripts disabled.
- `public/assets/` includes the portfolio imagery, original résumé, the locally hosted Inter font and its license.

## Review

Check the Work index and open Quick View. The prototype link goes to the live psychology textbook. Check that the original reader image opens with a keyboard or tap and that Escape returns focus to it. Check About, the résumé and the next project links at desktop and phone sizes.

## Existing links

The six project paths and résumé address follow the current portfolio. Music + AI and the Kartel process article keep their original addresses. Astro generates static redirects for these other paths.

| Incoming path | Destination |
| --- | --- |
| `/projects` | `/` |
| `/wanderby` | `/projects/wanderby/` |
| `/methods` | `/about/#approach` |
| `/model-ux` | `/about/#model-ux`, with links to the Google and Wanderby examples |

The previous `/patterns` page is intentionally outside the portfolio. It has no equivalent page or redirect in this build.

The current site also serves older URLs outside the main navigation. Check for inbound links to `/roles`, `/tools`, `/gpts`, `/prototypes`, `/collection` and individual prototype and collection pages before switching hosts. Shared collections may require functionality beyond a static page.
