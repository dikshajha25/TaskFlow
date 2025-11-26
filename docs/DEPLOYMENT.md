# TaskFlow Deployment Guide

## Prerequisites

- Vercel account
- Neon or Supabase PostgreSQL database
- Stripe account
- Cloudinary account (optional)

## Step 1: Database Setup (Neon)

1. **Create Neon Account**
   - Go to [neon.tech](https://neon.tech)
   - Sign up for free account

2. **Create Database**
   - Create new project
   - Choose region closest to users
   - Copy connection string

3. **Configure Database**
   ```bash
   # Set DATABASE_URL in .env
   DATABASE_URL="postgresql://username:password@host/database?sslmode=require"
   
   # Push schema to database
   npx prisma db push
   ```

## Step 2: Stripe Configuration

1. **Create Stripe Account**
   - Go to [stripe.com](https://stripe.com)
   - Complete account setup

2. **Create Products**
   - Dashboard → Products → Add Product
   - Create "TaskFlow Pro" product
   - Add monthly pricing ($29/month)
   - Copy price ID

3. **Get API Keys**
   - Dashboard → Developers → API Keys
   - Copy publishable and secret keys

4. **Setup Webhooks**
   - Dashboard → Developers → Webhooks
   - Add endpoint: `https://yourdomain.com/api/webhooks`
   - Select events:
     - `checkout.session.completed`
     - `invoice.payment_succeeded`
   - Copy webhook secret

## Step 3: Vercel Deployment

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy to Vercel**
   ```bash
   vercel
   ```

3. **Set Environment Variables**
   - Go to Vercel Dashboard
   - Project Settings → Environment Variables
   - Add all variables from `.env.example`

4. **Deploy Production**
   ```bash
   vercel --prod
   ```

## Step 4: Environment Variables

### Required Variables
```env
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_URL="https://yourdomain.vercel.app"
NEXTAUTH_SECRET="generate-random-secret"

# Stripe
STRIPE_PUBLISHABLE_KEY="pk_live_..."
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRICE_ID_PRO="price_..."

# Cloudinary (optional)
CLOUDINARY_CLOUD_NAME="your-cloud"
CLOUDINARY_API_KEY="your-key"
CLOUDINARY_API_SECRET="your-secret"
```

### Generate NextAuth Secret
```bash
openssl rand -base64 32
```

## Step 5: Post-Deployment

1. **Update Stripe Webhook URL**
   - Change webhook URL to production domain
   - Test webhook delivery

2. **Test Payments**
   - Use Stripe test cards
   - Verify subscription flow
   - Check webhook events

3. **Verify Database**
   - Check Prisma connection
   - Test user registration
   - Verify data persistence

## Step 6: Custom Domain (Optional)

1. **Add Domain in Vercel**
   - Project Settings → Domains
   - Add your custom domain

2. **Update DNS**
   - Add CNAME record pointing to Vercel

3. **Update Environment Variables**
   - Change `NEXTAUTH_URL` to custom domain
   - Update Stripe webhook URL

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Verify DATABASE_URL format
   - Check SSL requirements
   - Ensure database is accessible

2. **NextAuth Errors**
   - Verify NEXTAUTH_URL matches domain
   - Check NEXTAUTH_SECRET is set
   - Ensure callbacks are configured

3. **Stripe Webhook Failures**
   - Verify webhook URL is correct
   - Check webhook secret matches
   - Ensure endpoint returns 200 status

4. **Build Errors**
   - Check TypeScript errors
   - Verify all dependencies installed
   - Ensure environment variables set

### Performance Optimization

1. **Database Optimization**
   - Add indexes for common queries
   - Use connection pooling
   - Monitor query performance

2. **Caching**
   - Enable Vercel Edge Caching
   - Use SWR for client-side caching
   - Cache static assets

3. **Monitoring**
   - Set up Vercel Analytics
   - Monitor Stripe webhooks
   - Track database performance

## Security Checklist

- [ ] Environment variables secured
- [ ] Database access restricted
- [ ] HTTPS enforced
- [ ] Stripe webhooks verified
- [ ] User data isolated
- [ ] Input validation enabled
- [ ] Rate limiting configured
- [ ] Error handling implemented

## Backup Strategy

1. **Database Backups**
   - Neon automatic backups
   - Export schema regularly
   - Test restore procedures

2. **Code Backups**
   - Git repository
   - Vercel deployment history
   - Environment variable backup

## Monitoring & Maintenance

1. **Health Checks**
   - Database connectivity
   - Stripe webhook status
   - Application performance

2. **Updates**
   - Regular dependency updates
   - Security patches
   - Feature deployments

3. **Scaling**
   - Monitor user growth
   - Database performance
   - Vercel function limits