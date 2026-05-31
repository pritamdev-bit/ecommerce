# E-Commerce Listing

A modern, responsive e-commerce product listing application built with React, Vite, and Tailwind CSS.

## Overview

This project displays a dynamic grid of products fetched from an external API. The application features a clean, responsive design that adapts seamlessly across all device sizes (mobile, tablet, and desktop).

## Features

- **Dynamic Product Grid**: Responsive layout that adapts to different screen sizes
  - Desktop (XL): 4 columns
  - Laptop (LG): 3 columns
  - Tablet (SM): 2 columns
  - Mobile: 1 column

- **Product Information Display**: Each product card shows:
  - Product image (thumbnail)
  - Product title
  - Brand name
  - Description
  - Price
  - Rating (out of 5)
  - Category badge
  - Stock quantity

- **Real-time Data Fetching**: Products are fetched from the FreeAPI endpoint at app load
- **Responsive Design**: Fully responsive UI with Tailwind CSS
- **Fast Development**: Powered by Vite for instant hot module replacement (HMR)

## Tech Stack

- **React** (v19.2.6) - UI library
- **Vite** (v8.0.12) - Build tool and dev server
- **Tailwind CSS** (v4.3.0) - Utility-first CSS framework
- **ESLint** - Code linting and quality

## Project Structure

```
e-commerce-listing/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # App styles
│   ├── main.jsx         # React DOM entry point
│   ├── index.css        # Global styles
│   └── assets/          # Static assets (images, logos)
├── public/              # Public static files
├── index.html           # HTML entry point
├── package.json         # Project dependencies
├── vite.config.js       # Vite configuration
├── eslint.config.js     # ESLint configuration
└── README.md            # This file
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Bun (recommended package manager) or npm/yarn

### Installation

1. Clone or navigate to the project directory:
   ```bash
   cd e-commerce-listing
   ```

2. Install dependencies:
   ```bash
   bun install
   # or
   npm install
   ```

### Development

Start the development server with hot module replacement:

```bash
bun run dev
# or
npm run dev
```

The application will be available at `http://localhost:5173` (or the port Vite assigns).

### Building

Create an optimized production build:

```bash
bun run build
# or
npm run build
```

The build output will be in the `dist/` directory.

### Preview

Preview the production build locally:

```bash
bun run preview
# or
npm run preview
```

### Linting

Check code quality with ESLint:

```bash
bun run lint
# or
npm run lint
```

## API Integration

The application fetches product data from:

**Endpoint**: `https://api.freeapi.app/api/v1/public/randomproducts`

**Data Structure**: Each product object contains:
- `id` - Unique product identifier
- `title` - Product name
- `brand` - Brand name
- `description` - Product description
- `thumbnail` - Product image URL
- `price` - Product price (in USD)
- `rating` - Product rating (0-5)
- `category` - Product category
- `stock` - Available quantity

## Component Details

### App Component (`src/App.jsx`)

The main component that:
- Fetches products on component mount using `useEffect`
- Manages product state with `useState`
- Renders a responsive grid of product cards
- Displays product information in styled cards using Tailwind CSS classes

## Styling

The application uses Tailwind CSS for all styling. Key styling features:
- Responsive grid layout with Tailwind's grid system
- Smooth shadows and rounded corners for product cards
- Responsive padding and gap adjustments
- Color scheme: Light background with white cards and gray text
- Mobile-first responsive design

## Browser Compatibility

The application works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- Add product detail view/modal
- Implement product search and filtering
- Add sorting options (by price, rating, etc.)
- Implement shopping cart functionality
- Add user authentication
- Pagination or infinite scroll
- Product wishlist feature
- Local storage for user preferences
- Error handling and loading states

## License

This project is part of the Cohort 2026 curriculum.
