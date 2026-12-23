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

## Web Application Flow

```mermaid
flowchart LR
    Visitor[Customer] --> Home[Home page]
    Home --> Catalog[Shop and category pages]
    Catalog --> Product[Product details]
    Product --> Cart[Cart]
    Cart --> Auth{Signed in?}
    Auth -- No --> SignIn[Sign in with Clerk]
    SignIn --> Cart
    Auth -- Yes --> Address[Select delivery address]
    Address --> Checkout[Create pending order in Sanity]
    Checkout --> QRIS[Show QRIS image and payment total]
    QRIS --> Pay[Customer pays with banking or wallet app]
    Pay --> Receipt[Customer uploads payment receipt]
    Receipt --> Cloudinary[Store receipt image in Cloudinary]
    Cloudinary --> UpdateOrder[Save receipt URL and pending verification status in Sanity]
    UpdateOrder --> WhatsApp[Send approved WhatsApp template to admin]
    WhatsApp --> Review[Admin reviews order and payment receipt]

    Catalog -. product and category data .-> Sanity[Sanity CMS]
    Product -. product images .-> Sanity
```

## Features

- Home page with featured products, categories, and customer service information
- Product catalog with category browsing and product detail pages
- Shopping cart and persistent wishlist
- Clerk sign-in protection for cart and wishlist pages
- Delivery address creation from the cart
- Product reviews submitted by signed-in customers
- QRIS checkout with payment receipt upload
- Payment receipts stored in Cloudinary and order status updates in Sanity
- WhatsApp admin notification after a customer submits a payment receipt
- Embedded Sanity Studio at `/studio` for managing site content

QRIS payment is not automatically verified by a payment gateway. Customers scan the QRIS shown at checkout and upload their payment receipt. The receipt is stored in Cloudinary, the order is marked as awaiting verification in Sanity, and the app sends an order notification to the configured WhatsApp admin number.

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
- A Cloudinary account for payment receipt uploads
- A Meta WhatsApp Business Platform app and WhatsApp Business Account for admin notifications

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
| `SANITY_API_WRITE_TOKEN` | Yes | Server-side Sanity token with permission to create addresses and orders, update payment status and proof URLs, and create reviews. |
| `NEXT_PUBLIC_SANITY_API_VERSION` | No | Sanity API version; defaults to `2026-07-27` in `sanity/env.ts`. |
| `NEXT_PUBLIC_QRIS_IMAGE_URL` | Yes | Public HTTPS URL of the QRIS image. For Google Drive, share the image as Viewer with anyone who has the link and use its share URL. |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name used to upload payment receipts. |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key. Keep it private. |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret. Keep it private. |
| `WHATSAPP_ACCESS_TOKEN` | Yes | Meta access token with WhatsApp message-sending permission. Keep it private. |
| `WHATSAPP_PHONE_NUMBER_ID` | Yes | Meta WhatsApp Business phone number ID used by the Cloud API. |
| `WHATSAPP_ADMIN_NUMBER` | Yes | Admin recipient number in international format, such as `628...`, without `+`, spaces, or dashes. |
| `WHATSAPP_API_VERSION` | Yes | Graph API version enabled for the Meta app, in `vNN.0` format. |

Keep `CLERK_SECRET_KEY`, Sanity write token, Cloudinary credentials, and WhatsApp access token private. Never prefix secrets with `NEXT_PUBLIC_`. The read token should have only the access needed to read published content.

## QRIS and WhatsApp Payment Notifications

1. During checkout, the server validates the cart against Sanity product prices, creates a pending QRIS order, and displays the image from `NEXT_PUBLIC_QRIS_IMAGE_URL`. Google Drive share links are converted to a direct image URL by the server.
2. After paying, the customer uploads a PNG, JPG, or WebP receipt up to 5 MB in the checkout dialog.
3. The app uploads the receipt to Cloudinary, saves its URL to the Sanity order, and changes `paymentStatus` to `pending_verification`.
4. After the receipt and order update succeed, the app sends a WhatsApp template message to `WHATSAPP_ADMIN_NUMBER`.

Create and get Meta approval for a WhatsApp message template named exactly `new_order_admin`, with language code `id` and six body placeholders in this order:

1. Order number
2. Customer name
3. Customer phone number
4. Total amount
5. Payment method
6. Payment status, item summary, and Cloudinary receipt URL

The template must be active/approved in the WhatsApp Business Account used by the configured phone number ID. Meta setup alone does not trigger a notification: the customer must submit the payment receipt, and the Cloudinary upload plus Sanity update must succeed first. The app does not automatically detect whether QRIS funds arrived; an admin still needs to review the submitted receipt.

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
