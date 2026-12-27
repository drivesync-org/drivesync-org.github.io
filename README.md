# DriveSync website

Public website for DriveSync, an independent cloud file synchronization client for Linux. It supports multiple storage providers; the published release connects Google Drive and Dropbox accounts, with OneDrive coming soon.
This repository contains the website; application development remains in the DriveSync application repository.

## Development

Requires Node.js 22.12+ (or a supported newer LTS) and npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Open the printed local URL at `/`. Vite builds the application,
download, development, donations, privacy and terms pages as separate HTML entry points. Each URL
can be opened directly on GitHub Pages.

## Components and appearance

React, TypeScript, Vite and Tailwind CSS. The shadcn/ui components use Base UI
and the `base-luma` style, following RSCFlow's component approach. Theme tokens in
`src/index.css` define neutral surfaces and GNOME-inspired blue accents. Cantarell
fonts (Latin regular and bold, via Fontsource) and screenshots are served locally; no external font service is used.

## Publication

The GitHub Actions workflow validates and builds pushes to `main`, then deploys
`dist/` to GitHub Pages. Repository Settings → Pages must use GitHub Actions as
the publishing source. The expected organization website URL is
https://drivesync-org.github.io/.

## Content

Application claims should track the current [application README](https://github.com/drivesync-org/drivesync) and verified behavior. Desktop integrations are maintained in the [DriveSync organization](https://github.com/drivesync-org). The gallery uses nine current application screenshots with fictional accounts and simulated states, including synchronization, history, conflicts and deletion confirmation. These captures do not validate live provider operations. The integrations page adds captures of the GNOME Shell, Nautilus and Dolphin extensions and a short recording of an on-demand file in Dolphin, also with fictional accounts.
Donation channels are configured on the donations page using the established links from ZapZap (GitHub Sponsors, Ko-fi, PayPal, Wise and Pix). Payments are handled externally. Update the privacy policy when data practices change.
Storage providers are listed once in `src/providers.ts`, used by the home page cards and the FAQ. When a published application release supports a provider, set its `available` to `true` and update the getting started, privacy and terms pages, which describe the connection to each available provider.
No analytics, contact form, tracking cookies or payment processing are included.
Theme and explicit language preferences are saved in the browser's local storage.

## Languages

Portuguese (Brazil) and English use the same React Context approach as the ZapZap website. A valid saved selection takes priority; otherwise a Portuguese browser language selects Portuguese and all other browser languages select English. The header selector stores only explicit language choices in local storage. Pages, gallery captions, accessibility labels, document language, titles and descriptions update together. Screenshot pixels retain the language of the captured application UI. Translation entries live in `src/i18n/translations.ts`.

Run `npm test` for locale selection and translation coverage checks.

## Terms of service

The bilingual terms of service are published at `/termos/` and reuse the existing language selector and translation dictionary. The site's legal text describes the application and links to the GPL-3.0-only license in the `main` branch.

## Download page

The `/download/` page prioritizes public GitHub Releases downloads, with development x86_64 Flatpak artifacts on GitHub Actions as a secondary option, and links to the installation guide and the optional GNOME Shell, Nautilus and Dolphin repositories. Workflow downloads require GitHub sign-in and expire after 30 days. Release identifiers and package filenames come from GitHub; do not hardcode release maturity or version numbers in site copy. The latest version and the direct link to its Flatpak file are read from the GitHub API by `src/latest-release.ts`, which matches the release file name. It asks on every page load and shows the last answer seen in the tab meanwhile. When the API is unavailable and the tab has no earlier answer, the version is hidden and the link opens the latest release page. Personal OAuth setup instructions track the application user guide.
