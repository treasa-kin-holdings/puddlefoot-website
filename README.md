# Puddlefoot Marketing Website

This is the informational marketing website for Puddlefoot, developed with Next.js 14 (App Router) and Tailwind CSS.

## Features
- **Multilingual Support**: Route-based i18n (`/en`, `/fr`, `/es`).
- **Design System**: "British Cozy" aesthetic.
- **Static Optimization**: Ready for static export or Node.js hosting.

## Project Structure
- `src/app/[lang]/`: All pages are localized under a `[lang]` dynamic route.
- `src/dictionaries/`: JSON files containing text content for each language.
- `src/middleware.ts`: Handles locale detection and redirection.
- `tailwind.config.ts`: Defines the design tokens (colors, fonts).

## How to Add a New Language

1. **Update Configuration**
   Open `src/i18n-config.ts` and add the new locale code to the `locales` array.
   ```typescript
   export const i18n = {
     defaultLocale: 'en',
     locales: ['en', 'fr', 'es', 'de'], // Added 'de'
   } as const;
   ```

2. **Add Dictionary**
   Create a new JSON file in `src/dictionaries/` (e.g., `de.json`). Copy the structure from `en.json` and translate the values.
   **Important**: Do not change the keys, only the values.

3. **Register Dictionary**
   Open `src/lib/dictionary.ts` and add the importer for the new language.
   ```typescript
   const dictionaries = {
     en: () => import('@/dictionaries/en.json').then((module) => module.default),
     // ...
     de: () => import('@/dictionaries/de.json').then((module) => module.default),
   };
   ```

4. **Verify**
   Run the development server and navigate to `localhost:3000/de`.

## Development

First, run the development server:
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
