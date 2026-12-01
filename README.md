# Degan Check

Degan Check is an online shop for fresh coconut products. It is built with Next.js and React, uses Clerk for customer authentication, and stores product and editorial content in Sanity.

## Features

- Home page with featured products, categories, and customer service information
- Product catalog with category browsing and product detail pages
- Shopping cart and persistent wishlist
- Clerk sign-in protection for cart and wishlist pages
- Delivery address creation from the cart
- Product reviews submitted by signed-in customers
- Embedded Sanity Studio at `/studio` for managing site content

Payment processing is not configured yet. The cart currently displays a message when a customer tries to proceed to checkout.

## Tech Stack

- Next.js 16 App Router and React 19
- TypeScript
- Clerk for authentication
- Sanity for the content management system and data API
- Zustand for cart and wishlist state, persisted in the browser
- Tailwind CSS and Radix UI components

## Requirements

- Node.js and npm
- A Clerk application
- A Sanity project and dataset

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root and add the environment variables below.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Yes | Clerk publishable key used by the authentication UI. |
| `CLERK_SECRET_KEY` | Yes | Server-side Clerk secret key. Keep it private. |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes | Sanity project ID. |
| `NEXT_PUBLIC_SANITY_DATASET` | Yes | Sanity dataset used by the application and Studio. |
| `SANITY_API_READ_TOKEN` | Yes | Sanity token used by the live content queries. Give it read-only access; the live client may use it in the browser. |
| `SANITY_API_WRITE_TOKEN` | Yes | Server-side Sanity token with permission to create address and review documents. |
| `NEXT_PUBLIC_SANITY_API_VERSION` | No | Sanity API version; defaults to `2026-07-27` in `sanity/env.ts`. |

Keep `CLERK_SECRET_KEY` and `SANITY_API_WRITE_TOKEN` private and never prefix them with `NEXT_PUBLIC_`. The read token should have only the access needed to read published content.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Start the production server
npm run lint     # Run ESLint
npm run typegen  # Extract the Sanity schema and generate TypeScript types
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Store home page |
| `/shop` | Product catalog |
| `/category/[slug]` | Products in a category |
| `/product/[slug]` | Product details and reviews |
| `/cart` | Shopping cart and delivery address selection |
| `/wishlist` | Saved products |
| `/studio` | Sanity Studio |

## Project Structure

```text
app/
  (client)/             Store pages and customer actions
  studio/               Embedded Sanity Studio route
components/             Shared UI and store components
sanity/
  lib/                  Sanity client, image, and live query setup
  queries/              GROQ queries and data helpers
  schemaTypes/          Sanity document schemas
```

## Content Management

Open `/studio` while the application is running to use the embedded Sanity Studio. The schemas in `sanity/schemaTypes/` define the content types, including products, categories, reviews, and addresses.

The Sanity client permits remote images from `cdn.sanity.io`. Product images should be stored in Sanity so they can be rendered by Next.js.

## Deployment

Deploy the application to a platform that supports Next.js. Configure the environment variables listed above in the deployment environment, then use `npm run build` to build and `npm run start` to start the production server. Ensure the Sanity write token has only the permissions required by the application.
