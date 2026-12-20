<section align="center">
  <img src="./images/logo.svg" alt="degan-check logo" width=200/>
   
   <h1>Degan Check</h1>

  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"/>
  <img src="https://img.shields.io/badge/Clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white" alt="Clerk"/>
  <img src="https://img.shields.io/badge/Sanity-F03E2F?style=for-the-badge&logo=sanity&logoColor=white" alt="Sanity"/>
  <img src="https://img.shields.io/badge/Zustand-453F39?style=for-the-badge&logo=react&logoColor=white" alt="Zustand"/>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Meta-0467DF?style=for-the-badge&logo=meta&logoColor=white" alt="Meta" />
  
</section>

<p align="justify">
   Degan Check is an e-commerce platform specializing in fresh coconut products, developed over a six-month period. Built with Next.js and React, the platform leverages Clerk for secure customer authentication and Sanity as a headless CMS to manage product information and editorial content. It aims to deliver a seamless shopping experience through a modern, scalable, and user-friendly interface.
</p>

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
