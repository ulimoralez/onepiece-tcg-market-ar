# Deployment Guide

Deploy OnePieceMarket to production.

## Option 1: Vercel (Recommended)

### Prerequisites
- GitHub repository with code
- Vercel account (free: vercel.com)
- `.env.local` configured locally

### Step 1: Prepare Code
```bash
# Build locally
npm run build

# Test build
npm start

# Verify no errors
npm run lint
```

### Step 2: Push to GitHub
```bash
git init
git add .
git commit -m "feat: Deploy OnePieceMarket V1"
git push origin main
```

### Step 3: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import GitHub repository
4. Select: `OnePieceMarketplace`
5. Keep defaults (framework = Next.js auto-detected)
6. Click "Deploy"
7. Wait ~3 minutes ✅

### Step 4: Add Environment Variables
1. In Vercel dashboard → Settings → Environment Variables
2. Add:
   ```
   NEXT_PUBLIC_SUPABASE_URL=xxx (make public)
   NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx (make public)
   SUPABASE_SERVICE_ROLE_KEY=xxx (private)
   ```
3. Redeploy via Git push

### Step 5: Update Supabase
In Supabase dashboard:
1. Auth → URL Configuration
2. Add: `https://your-app.vercel.app`
3. Add OAuth callback: `https://your-app.vercel.app/auth/callback`

### Step 6: Test Production
- Visit `https://your-app.vercel.app`
- Register new account
- Create a card
- Upload image
- Verify all works ✅

### Custom Domain (Optional)
1. Vercel → Domains
2. Add your domain
3. Follow DNS config
4. Update Supabase callback URLs

---

## Option 2: Self-Hosted (Advanced)

### Prerequisites
- VPS (DigitalOcean, Linode, AWS)
- Node.js 18+
- PostgreSQL
- Nginx or Apache
- SSL certificate (Let's Encrypt)

### Setup
Not recommended for V1. Use Vercel for simplicity.

---

## Option 3: Railway/Render (Alternative)

Similar to Vercel but different UI. Process:
1. Connect GitHub
2. Auto-detect Next.js
3. Add environment variables
4. Deploy ✅

---

## Post-Deployment Checklist

- [ ] Test signup/login
- [ ] Create test card with image
- [ ] Verify Google OAuth works
- [ ] Check mobile responsive
- [ ] View logs in Vercel dashboard
- [ ] Monitor performance (Vercel Analytics)
- [ ] Setup logging/errors (Sentry optional)
- [ ] Enable auto-deployments on git push

## Environment Variables Checklist

| Variable | Location | Public? |
|----------|----------|---------|
| NEXT_PUBLIC_SUPABASE_URL | Vercel | ✅ Yes |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Vercel | ✅ Yes |
| SUPABASE_SERVICE_ROLE_KEY | Vercel | ❌ Private |

## Performance Monitoring

### Built-in (Vercel)
- Go to Vercel dashboard
- Analytics tab
- See: response times, edge locations, errors

### Manual Test
```bash
# Desktop
curl -I https://your-app.vercel.app

# Mobile
Open DevTools → Performance tab
```

## Rollback Procedure

If something breaks:

```bash
# Create fix branch
git checkout -b fix/issue
# Fix code
git push origin fix/issue
# Create PR
# Merge to main
# Vercel auto-redeploys
```

Or revert in Vercel dashboard:
1. Deployments tab
2. Select previous working deployment
3. Click "Promote to Production"

## Scaling (When Needed)

When hitting limits:
1. **Database**: Upgrade Supabase plan
2. **Storage**: Supabase auto-scales
3. **Bandwidth**: Vercel auto-scales
4. **Functions**: Optimize images, cache

No code changes needed! ✅

## Costs (Monthly Estimate)

| Service | Free Tier | Production |
|---------|-----------|------------|
| Vercel | ✅ | ~$20 |
| Supabase | ✅ (500MB) | ~$25 |
| Domain | - | ~$12/yr |
| **Total** | **Free** | **~$45** |

---

## Troubleshooting

### Build fails on Vercel
```
Check:
1. npm run build passes locally
2. .env.local complete
3. No leftover .next/ folder locally
4. All dependencies installed
5. Check build logs in Vercel dashboard
```

### Images not loading
```
Check:
1. Supabase Storage bucket is PUBLIC
2. URLs are https://
3. NEXT_PUBLIC_SUPABASE_URL correct
4. Reload browser cache (Ctrl+Shift+R)
```

### Auth not working
```
Check:
1. SUPABASE_SERVICE_ROLE_KEY in Vercel (not .env.example)
2. Supabase Auth enabled
3. Callback URL added in Supabase
4. Check browser cookies (F12 → Application)
```

---

**Deployment Time**: ~15 minutes  
**Difficulty**: Easy  
**Recommended**: Vercel 100%
