# GTM & GA Practice Website

A simple Next.js website to practice Google Tag Manager (GTM) and Google Analytics 4 (GA4) implementation.

## Features

- GTM container setup with `dataLayer` integration
- Sample GA4 event tracking (sign_up, add_to_cart, purchase, virtual_pageview)
- E-commerce event examples
- Ready to deploy on Vercel

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Setup GTM & GA

1. Create a GTM container at [https://tagmanager.google.com/](https://tagmanager.google.com/)
2. Note your GTM ID (GTM-XXXXX)
3. Create a GA4 property (optional) and copy your Measurement ID (G-XXXXX)
4. Copy `.env.local.example` to `.env.local` and update with your IDs:
   ```
   NEXT_PUBLIC_GTM_ID=GTM-XXXXX
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXX
   ```

## Using GTM Preview Mode

- In GTM, click "Preview" to enter Preview Mode
- Visit your site at http://localhost:3000
- Click buttons to push events and see them in the GTM debugger

## Vercel Deployment

1. Push this repo to GitHub
2. Connect your repo to Vercel
3. Add environment variables in Project Settings:
   - `NEXT_PUBLIC_GTM_ID`
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
4. Deploy!

## Testing Events

**Home Page:**
- Sign Up button
- Add to Cart button
- Purchase button
- Link to Product page (virtual pageview)

**Product Page:**
- Virtual pageview event
- Add to Cart button

Check GTM Preview Mode and GA4 DebugView to verify events fire correctly.
