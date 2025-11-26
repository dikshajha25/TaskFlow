# TaskFlow Deployment Guide

## Quick Deploy to Vercel

1. **Install Vercel CLI:**
```bash
npm i -g vercel
```

2. **Deploy:**
```bash
vercel
```

3. **Set Environment Variables in Vercel Dashboard:**
- `DATABASE_URL` (your Neon connection string)
- `NEXTAUTH_URL` (your Vercel domain)
- `NEXTAUTH_SECRET` (already generated)
- `STRIPE_PUBLISHABLE_KEY` (optional)
- `STRIPE_SECRET_KEY` (optional)
- `STRIPE_WEBHOOK_SECRET` (optional)
- `STRIPE_PRICE_ID_PRO` (optional)

4. **Deploy Production:**
```bash
vercel --prod
```

## Stripe Setup (Optional)

1. Create Stripe account at stripe.com
2. Get API keys from Dashboard → Developers → API Keys
3. Create product and price for Pro plan
4. Add webhook endpoint: `https://yourdomain.com/api/webhooks`
5. Add environment variables to Vercel

Your TaskFlow SaaS is now complete and ready for production!