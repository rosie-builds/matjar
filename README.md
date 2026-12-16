# MATJAR — متجر

An app store for Mohamed Ghannem's own apps, built to the Play Store visual language: white canvas, `#01875F` accent, Roboto, and a Games / Apps / Books / Kids tab bar.

It is a working app, not a mockup: installable PWA, offline after first load, a real Android project through Capacitor, and a GitHub Actions job that produces a debug APK.

<p>
  <img src="docs/screens/home.png" width="200" alt="Home" />
  <img src="docs/screens/app-detail.png" width="200" alt="App detail" />
  <img src="docs/screens/top-charts.png" width="200" alt="Top charts" />
  <img src="docs/screens/categories.png" width="200" alt="Categories" />
</p>

Arabic and dark mode:

<p>
  <img src="docs/screens/home-ar.png" width="200" alt="Arabic, right to left" />
  <img src="docs/screens/home-dark.png" width="200" alt="Dark theme" />
  <img src="docs/screens/installed.png" width="200" alt="Installed state" />
  <img src="docs/screens/settings.png" width="200" alt="Settings sheet" />
</p>

## What is in it

- **19 apps, all real.** Quran, Lecture AI, Masrofi, Cashier Pro, Screen Recorder, EduCenter, CareClinic, MallPOS, MediPlus, ServiceCenter, HR Desk, SecureShop, QuickEats, HomeTools, QUTN, BAHR, ONI DROP, Tentacle Brawl, Knife Party. Each has its own icon, rating, download count, size, version, release date, screenshots, description, data-safety block and similar apps.
- **Feed.** Promo banner carousel, Recommended for you, Top charts with rank numbers, New & updated, Suggested for you.
- **Top charts** with Top free / Top paid / Top grossing.
- **Categories**: nine categories, a filtered list per category, and an All apps view.
- **Search**: live results as you type, related searches, You might also like, and a browse state before you type.
- **App detail**: hero, install button, info strip (downloads, size, version, rated for), screenshot gallery, about, data safety, rating breakdown, similar apps.
- **Kids** tab: only the kid-safe apps.
- **Install flow**: button goes to a progress fill and lands on Open.
- **English and Arabic** with full right-to-left layout, plus System / Light / Dark theme, both switchable from the avatar menu.
- **Offline**: service worker precaches the app shell and assets.

## Stack

React 18 + Vite 5, `vite-plugin-pwa` for the manifest and service worker, Capacitor 6 for the Android shell. No backend: the catalogue lives in `src/data.js`.

```
src/
  data.js      19 apps, 9 categories, promo banners (bilingual copy)
  i18n.js      every string in English and Arabic
  icons.jsx    stroke glyph set, stars, generated app icons
  styles.css   design tokens, light and dark
  App.jsx      feed, charts, categories, search, detail, kids, settings
public/icons/  PWA icons, maskable icon, favicon
android/       Capacitor Android project (icons already generated)
.github/workflows/
  deploy-pages.yml  builds and publishes dist/ to the gh-pages branch
  android.yml       builds a debug APK and uploads it as an artifact
```

## Run it

```bash
npm install
npm run dev       # http://localhost:5273
npm run build     # dist/
npm run preview
```

## Deploy the PWA

Push to `main`. `deploy-pages.yml` builds `dist/` and publishes it to the `gh-pages` branch, so the site is served at `https://<owner>.github.io/<repo>/`. Vite is configured with a relative base, so it works from any path.

## Build the APK

Push to `main`, or run the `android-apk` workflow by hand. The debug APK is attached to the run as the `matjar-debug-apk` artifact.

Locally, with JDK 17 and the Android SDK installed:

```bash
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug
# android/app/build/outputs/apk/debug/app-debug.apk
```

The app id is `com.rosiebuilds.matjar`. Launcher icons (legacy, round and adaptive foreground) are generated into `android/app/src/main/res/mipmap-*` by `tools/make-android-icons.py`; the adaptive background is `#01875F`.

## Adding an app

Add an object to `APPS` in `src/data.js` with `id`, `name`, `nameAr`, `cat`, `rating`, `downloads`, `size`, `version`, `updated`, `age`, `glyph`, `c` (icon gradient), `tag`, `about` and `shots`. The feed, charts, category lists, search and related-app rows pick it up automatically. App icons are drawn from the glyph and gradient, so no image files are needed.
