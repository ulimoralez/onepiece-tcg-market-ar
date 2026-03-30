# 🚀 Quick Start - OnePieceMarket AR

Get running in **15 minutes**.

## Prerequisites
- Node.js 18+
- Supabase account (free: supabase.com)

## Step 1: Supabase Setup (5 min)

1. Create project at supabase.com
2. Copy to `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxx...
   SUPABASE_SERVICE_ROLE_KEY=eyJxx...
   ```

3. Go to SQL Editor → Create new query
4. Paste from `scripts/schema.sql`
5. Execute

6. Go to Storage → New bucket:
   - Name: `card-images`
   - Make public

Done! ✅

## Step 2: Run Locally (2 min)

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Step 3: Test (5 min)

1. Register at `/auth/register`
2. Login to `/dashboard`
3. Create a card → `/dashboard/new`
4. Upload image
5. See on home page `/`

Done! 🎉

## Troubleshooting

| Error | Fix |
|-------|-----|
| "NEXT_PUBLIC_SUPABASE_URL undefined" | Copy values to .env.local, restart server |
| Image upload fails | Check bucket is public, RLS policies set |
| Can't access /dashboard | Check Supabase Auth is enabled |

## Next: Deploy

```bash
npm run build
git push origin main
# Deploy on vercel.com
```

---

**Full setup guide**: See `SETUP.md`  
**Architecture**: See `../ARCHITECTURE.md`  
**Code standards**: See `../CODE_REVIEW.md`
