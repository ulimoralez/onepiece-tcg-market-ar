# Complete Setup Guide

## Phase 1: Supabase Configuration (10 min)

### Create Project
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Note: Project URL, Anon Key, Service Role Key

### Configure Database
1. Dashboard → SQL Editor
2. Create new query
3. Copy `scripts/schema.sql` completely
4. Paste and run
5. Wait for success ✅

### Setup Storage
1. Storage → New bucket
2. Name: `card-images`
3. Make public
4. Done ✅

## Phase 2: Environment Setup (2 min)

Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## Phase 3: Run Application (5 min)

```bash
npm install
npm run dev
```

Visit http://localhost:3000 ✅

## Phase 4: Testing

| Test | Steps | Expected |
|------|-------|----------|
| Register | `/auth/register` | Redirects to login |
| Login | `/auth/login` | Go to dashboard |
| Create Card | Dashboard → "Publicar Nueva" | Upload image, see on home |
| View Cards | Home `/` | Your card in grid |
| Logout | Navbar button | Return to login |

## Phase 5: Optional - Google OAuth

1. [Google Cloud Console](https://console.cloud.google.com)
2. Create OAuth 2.0 credentials
3. Add redirects:
   - `http://localhost:3000/auth/callback`
   - `https://production-url.com/auth/callback`
4. In Supabase: Auth → Google → Enable + paste credentials
5. Add to `.env.local`:
   ```env
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-secret
   ```

## Troubleshooting

### "Variables not found"
```bash
# Check .env.local exists and has values
# Restart: Ctrl+C then npm run dev
```

### "Table doesn't exist"
```
Check Supabase SQL Editor:
- Refresh page
- Run schema.sql again
- Check errors in Logs
```

### "Image upload fails"
```
Verify:
1. bucket "card-images" exists
2. bucket is PUBLIC
3. RLS policies created (in schema.sql)
4. Browser console for errors (F12)
```

### "Can't access /dashboard"
```
Check:
1. Logged in? (session cookie)
2. Auth enabled in Supabase?
3. User created in Supabase Auth table
4. Check middleware.ts working
```

## Next Steps

- **Deploy**: See DEPLOYMENT.md
- **Learn code**: See ../.devtools/claude.md
- **Add features**: See ROADMAP.md

---

**Total Time**: ~30 minutes  
**Difficulty**: Easy  
**No coding needed**: ✅
