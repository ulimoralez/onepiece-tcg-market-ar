# Architecture & Tech Decisions

## Why These Choices?

### Next.js 15 (App Router)
- **Why**: Server Components by default = less JS sent to client
- **Trade-off**: Steeper learning curve vs Pages Router
- **Alternative Rejected**: Remix (overkill for V1)

### TypeScript Strict
- **Why**: Catch bugs at compile-time, not production
- **Trade-off**: More typing, faster development later
- **Alternative Rejected**: No TypeScript (risky)

### Supabase (not Firebase)
- **Why**: Open-source, self-hosted option, PostgreSQL (relational), RLS is native
- **Trade-off**: Less hand-holding than Firebase
- **Alternative Rejected**: Firebase (vendor lock-in, no self-host)

### Tailwind (not styled-components)
- **Why**: Single file, no CSS-in-JS overhead, fast build
- **Trade-off**: Longer classNames
- **Alternative Rejected**: CSS Modules (extra files)

### Server Actions (not API routes)
- **Why**: Type-safety end-to-end, no JSON serialization needed
- **Trade-off**: Can't be called from external services
- **Alternative Rejected**: tRPC (adds complexity for simple CRUD)

### Row Level Security (RLS)
- **Why**: Security enforced at database level, not code
- **Trade-off**: Supabase-specific (not portable)
- **Alternative Rejected**: Auth middleware only (less secure)

## Data Flow

```
User Input → Component
     ↓
Server Action (validated, typed)
     ↓
Supabase (RLS enforced)
     ↓
Revalidate cache
     ↓
Component re-renders
```

## Why Server Actions Instead of API Routes?

### Comparison

| Aspect | Server Actions | API Routes |
|--------|---|---|
| Type Safety | ✅ End-to-end | ❌ JSON parsing |
| Serialization | ✅ Auto | ❌ Manual JSON |
| Origin | ✅ Same-origin | ✅ Any origin |
| Complexity | ✅ Simple | ❌ More code |
| External calls | ❌ No | ✅ Yes |

**Decision**: Server Actions for internal logic, API routes only if needed for webhooks

## State Management

### Why NOT Redux/Zustand/Jotai?
- Most state lives on server (Supabase)
- Use React hooks + Server Actions
- Minimal client state (form loading, UI state)

### Pattern:
```typescript
// ❌ Complex
const [cards, setCards] = useStore() // syncs with server?

// ✅ Simple
const cards = await getUserCards() // Server renders
const [loading, setLoading] = useState(false) // UI only
```

## Image Strategy

### Approach: Next/Image + Supabase Storage

```
User picks file → Upload to Storage → Get public URL → Store URL in DB
│
On render → <Image src={publicUrl} /> → CDN serves
```

**Why not base64?** Too large, no caching  
**Why not upload to next/public?** Not scalable, ties to specific server  
**Why not private Storage?** Would need token refresh

## Authentication Flow

### Why Email + OAuth?

```
User wants quick signup → OAuth (Google)
User wants privacy → Email/password
App doesn't store passwords → Delegated to Supabase Auth
```

### Why not Django/Express auth?
- Self-hosted complexity
- We need social auth
- Supabase handles token rotation

## Scaling Decisions (V2+)

### When to add caching layer?
- If > 10k DAU
- Add Redis for card listings cache

### When to split database?
- If card table > 1M rows
- Partition by region or date

### When to move to Edge Functions?
- If heavy image processing
- Current: rely on client-side optimization

### When to add real-time?
- Implement Supabase RealtimeSubscriptions
- For chat/notifications (V2)

## Cost Analysis (Current)

| Service | Cost | Notes |
|---------|------|-------|
| Supabase | Free tier | 500MB storage, 100k reqs |
| Vercel | ~$20/mo | 2TB bandwidth |
| Domain | ~$12/yr | .ar domain |
| **Total** | ~$20/mo | Scales with users |

**Upgrade at**: 1k DAU or 100k requests/month

## Security Checklist

- [x] No client-side auth tokens in localStorage (cookies only)
- [x] RLS policies enforced
- [x] Environment variables protected
- [x] Server Actions validate input
- [x] HTTPS only
- [x] CORS not needed (same-origin)
- [x] No SQL injection (Supabase typed queries)
- [x] Rate limiting (add at V2)

## Performance Targets

| Metric | Target | Status |
|--------|--------|--------|
| FCP | < 2s | ✅ |
| LCP | < 2.5s | ✅ |
| CLS | < 0.1 | ✅ |
| Build time | < 60s | ✅ |
| Bundle size | < 200kb | ✅ |

---

**Philosophy**: Simple, scalable, secure.  
**Rule**: Every feature must justify its complexity.  
**Goal**: Elite code that doesn't need maintenance.
