# OnePieceMarket AR - Dev Instructions

**Project**: OnePieceMarket AR - Marketplace One Piece TCG (Argentina)  
**Stack**: Next.js 15 + TypeScript + Tailwind + Supabase + React 19  
**Version**: 1.0.0  
**Status**: Production Ready

## 🎯 Core Principles

- **Elite Code**: Type-safe, optimized, production-ready
- **Token Efficiency**: Minimal comments, semantic naming, DRY
- **Speed**: Fast iteration, zero bugs first try
- **Ownership**: I handle tech decisions autonomously

## 🏗️ Architecture

### Layers

```
UI Layer          (components/, app/pages)
│
State/Server      (lib/actions.ts - Server Actions)
│
Data Layer        (Supabase: Auth + DB + Storage)
```

### File Organization

```
src/
  ├── app/              # Next.js App Router
  ├── components/       # React components
  ├── lib/
  │   ├── actions.ts    # Server Actions (CRUD)
  │   ├── types.ts      # Interfaces
  │   ├── supabase-*.ts # DB clients
  │   └── utils.ts      # Helpers
  └── types/            # Shared types
```

## 📋 Development Rules

### Code Style
- **TypeScript**: Strict mode, no `any`
- **Components**: Functional, proper use of client/server
- **Naming**: Semantic (e.g., `handleCreateCard` not `handleClick`)
- **Comments**: Only for complex logic or WHY, not WHAT
- **Exports**: Named > Default

### Performance
- Server-side rendering where possible
- Minimize client state
- Image optimization (Next/Image)
- Form validation on server + client

### Error Handling
- Try-catch in async operations
- Return union types `{ success: T } | { error: string }`
- Log errors to console (dev only)
- User-friendly error messages in Spanish

### Testing
- Manual testing in dev (`npm run dev`)
- Production build check (`npm run build`)
- No unit tests (V1), but structure allows it later

## 🚀 Key Endpoints

### Public Routes
- `GET /` - Home (card grid)
- `GET /auth/login` - Login page
- `GET /auth/register` - Register page

### Protected Routes (middleware intercept)
- `GET /dashboard` - User's listings
- `GET /dashboard/new` - Create card form

### Server Actions (lib/actions.ts)
- `getAllCards()` - Fetch all cards
- `getUserCards()` - Fetch user's cards
- `createCard()` - Create listing
- `uploadCardImage()` - Upload to Storage
- `deleteCard()` - Delete listing

## 💾 Database Schema

### Table: cards
```sql
id (UUID PK) | user_id (FK) | name | set | condition | price | 
description | images (TEXT[]) | created_at | updated_at
```

**RLS**: Users can CRUD only their own cards

### Storage: card-images
- Public bucket
- Organized by `user_id/`
- Image URLs returned directly

## 🔐 Auth Flow

1. User signs up/in → Supabase Auth
2. Session stored in cookies
3. Middleware checks `/dashboard/*` access
4. Server Actions validate `auth.uid()`
5. RLS policies enforce on DB

## 🎨 UI Components (7 total)

| Component | Type | Purpose |
|-----------|------|---------|
| `Navbar` | Client | Navigation + Auth state |
| `Footer` | Static | Footer |
| `CardItem` | Client | Single card display |
| `CardGrid` | Client | Grid layout |
| `NewCardForm` | Client | Create listing form |
| `ImageUpload` | Client | Drag-drop upload |
| `SearchBar` | Client | (Base for search V1.1) |

## 📦 Dependencies

**Core**: react, react-dom, next, typescript  
**DB**: @supabase/supabase-js, @supabase/auth-helpers-nextjs  
**UI**: tailwindcss, lucide-react (icons)  
**Util**: uuid, clsx, class-variance-authority

## 🔧 Development Workflow

```bash
# Start dev server
npm run dev

# Build for prod
npm run build
npm start

# Lint
npm run lint
```

## 📂 What NOT to Do

- ❌ No complex global state (use Server Actions)
- ❌ No CSS-in-JS (use Tailwind)
- ❌ No unnecessary abstractions
- ❌ No console logs in production
- ❌ No hardcoded URLs (use env vars)

## 🎯 V1 Status: COMPLETE ✅

- [x] Auth (email + Google OAuth)
- [x] Public marketplace
- [x] Protected dashboard
- [x] Card creation + upload
- [x] Card listing + deletion
- [x] Mobile responsive
- [x] All Spanish
- [x] Type-safe throughout
- [x] Supabase integration

## 🚀 V1.1 Features (Next Sprint)

- [ ] Search cards (name/set filter)
- [ ] Price/condition filters
- [ ] User profiles
- [ ] Favorites/wishlist
- [ ] Pagination

---

**Configuration**: See projectInfo/ for setup guides  
**Code**: Elite, type-safe, optimized  
**Token Budget**: Minimal docs, maximum code
