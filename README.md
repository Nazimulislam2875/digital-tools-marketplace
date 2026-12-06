# DigiTools

DigiTools is a responsive digital tools storefront concept built with React and Vite. Visitors can browse a curated set of creative and productivity resources, compare one-time and subscription pricing, and manage a simple in-page cart.

## Features

- Responsive landing page with navigation, hero, stats, how-it-works, pricing, and footer sections.
- Eight digital tool cards with descriptions, tags, feature lists, local icons, and billing periods.
- Product and cart views with duplicate prevention, item removal, period-aware totals, and checkout that clears the demo cart.
- React Toastify feedback for adding, duplicate attempts, removing items, and checkout actions.

The cart and checkout are client-side demonstrations. The project does not process payments or store cart data on a server.

## Technologies

- React 19
- Vite
- Tailwind CSS 4
- DaisyUI 5
- React Toastify

## Requirements

- Node.js (LTS recommended)
- npm

## Installation

Clone or download this repository, open a terminal in the project directory, and install the dependencies:

```bash
npm install
```

## Local development

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser. To create and preview a production build, run:

```bash
npm run build
npm run preview
```

Run the configured linter with:

```bash
npm run lint
```
