# Frontend Mentor - Body Mass Index Calculator solution

This is a solution to the [Body Mass Index Calculator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/body-mass-index-calculator-brrBkfSz1T). The application is built with React, TypeScript, and Vite, following the supplied Figma design.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Accessibility](#accessibility)
  - [What I learned](#what-i-learned)
  - [AI collaboration](#ai-collaboration)
- [Getting started](#getting-started)
- [Testing](#testing)
- [Deployment](#deployment)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Select metric or imperial units.
- Enter their height and weight.
- See their BMI, adult classification, and BMI reference weight range instantly.
- Switch measurement systems without losing their previous inputs.
- View the optimal layout on mobile, tablet, and desktop.
- See hover and focus states and receive accessible validation feedback.

BMI is a screening measure for adults, not a medical diagnosis or a personal weight goal. All calculations run locally in the browser; measurement data is not sent to a server or saved.

### Screenshot

![Screenshot of the Body Mass Index Calculator application](./screenshot.png)

### Links

- [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/body-mass-index-calculator-brrBkfSz1T)
- [Source code](https://github.com/yehudahason/Body-Mass-Index-calculator)
- [Live site](https://yehudahason.github.io/Body-Mass-Index-calculator/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties, Flexbox, and CSS Grid
- Mobile-first responsive design
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- Locally hosted Inter variable font
- [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright](https://playwright.dev/) and [axe-core](https://github.com/dequelabs/axe-core)
- GitHub Actions and GitHub Pages

### Accessibility

- Native radio buttons with keyboard arrow-key navigation.
- Semantic fieldsets and properly associated input labels.
- Polite live-region announcements for BMI results.
- Accessible validation messages and invalid-field states.
- Visible keyboard focus indicators and support for forced-colors mode.
- Decorative images hidden from assistive technologies.
- Responsive layouts designed to prevent horizontal overflow.

### What I learned

This project explores separating calculation and validation logic from React components, converting between measurement systems, handling numeric edge cases, and implementing real-time feedback.

It also demonstrates how Figma measurements can be translated into responsive CSS layouts and how unit, component, and browser tests can protect both functionality and accessibility.

### AI collaboration

ChatGPT was used to help interpret the Figma design, implement the application, identify accessibility improvements, write tests, and configure GitHub Pages deployment. Browser test feedback was used to refine the mobile layout.

## Getting started

Requires Node.js 24 (or another version supported by Vite 8) and npm.

```bash
npm ci
npm run dev
```

## Testing

```bash
npm test
npm run test:watch
npm run typecheck
npm run build
```

The Vitest suite covers BMI calculations, classifications, input validation, reference range formatting, unit switching, and accessible component behavior.

To run the browser tests:

```bash
npx playwright install chromium
npm run test:browser
```

Browser tests cover Figma reference geometry, responsive layouts, keyboard navigation, forced colors, and automated WCAG A/AA accessibility checks. Automated checks complement, rather than replace, manual testing with real screen readers.

## Deployment

The GitHub Actions workflow runs the Vitest suite and builds the application on pushes to `main`, then publishes the production `dist/` directory to GitHub Pages.

To publish a fork, choose **GitHub Actions** under **Settings → Pages**. The workflow can also be triggered manually from the Actions tab.

## Acknowledgments

- Challenge and design by [Frontend Mentor](https://www.frontendmentor.io/)

## Author

Coded by [Yehuda Hason](https://github.com/yehudahason).
