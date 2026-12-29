# Body Mass Index Calculator

A responsive solution to the Frontend Mentor BMI Calculator challenge, built with React, TypeScript and Vite using the supplied Figma design and local assets.

## Features

- Metric (centimeters and kilograms) and imperial (feet, inches, stones and pounds) measurements.
- Instant BMI results, adult BMI classifications and reference weight ranges.
- Independent inputs retained when switching measurement systems.
- Responsive layouts for mobile, tablet and desktop.
- Accessible native radio buttons, programmatically associated field labels, live results and validation messages.
- Keyboard navigation, visible focus styles and forced-colors support.
- No backend, external requests or storage of measurement data.

BMI is an adult screening measure and not a diagnosis or personal weight goal.

## Getting started

Requires Node.js 24 (or another version supported by Vite 8) and npm.

```sh
npm ci
npm run dev
```

## Testing and building

```sh
npm test                 # Vitest unit and component tests
npm run test:watch       # Watch mode
npm run typecheck        # TypeScript checks
npm run build            # Production build in dist/
npm run preview          # Preview the production build
```

Browser tests use Playwright and axe-core:

```sh
npx playwright install chromium
npm run test:browser
```

These cover Figma reference geometry, responsive overflow and assets, keyboard navigation, forced colors and automated WCAG A/AA checks. Automated checks supplement, but do not replace, testing with real screen readers.

## Deployment

The GitHub Actions workflow tests and builds the project and publishes the `dist/` directory to GitHub Pages on pushes to `main`.

Before the first deployment, open the repository's **Settings → Pages**, and choose **GitHub Actions** as the publishing source. The workflow can also be run manually from the Actions tab.

Expected URL: https://yehudahason.github.io/Body-Mass-Index-calculator/

## Structure

- `src/bmi.ts` — pure calculation, classification, validation and formatting functions.
- `src/components/Calculator.tsx` — accessible calculator and measurement controls.
- `src/content.ts` — educational content and limitations.
- `src/styles.css` — responsive layout and design tokens.
- `public/assets/` — provided images, icons and local Inter typeface.

Original challenge instructions: [README-challenge.md](README-challenge.md). The private Figma file is excluded from Git.

## Credits

- Design and challenge: [Frontend Mentor](https://www.frontendmentor.io).
- Coded by [Yehuda Hason](https://github.com/yehudahason).
