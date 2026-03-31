# Project Manifest

## 🎯 Source of Truth

This document declares the current state and organization of OnePieceMarket AR.

**Last Updated**: March 2026  
**Version**: 1.0.0  
**Status**: Production Ready

---

## 📂 Directory Structure (Canonical)

```
OnePieceMarketplace/
│
├── 🎨 FRONTEND CODE (Edit freely)
│   ├── src/app/                 ← Pages + layout
│   ├── src/components/          ← React components
│   └── src/lib/                 ← Server logic
│
├── ⚙️ CONFIGURATION (Be careful)
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── next.config.js
│   ├── middleware.ts            ← Auth routing
│   └── postcss.config.js
│
├── 🛠️ DEVELOPMENT TOOLS (Read-only)
│   └── .devtools/               ← My configuration
│       ├── claude.md            ← AI instructions
│       ├── SKILLS.md            ← Dev patterns
│       ├── ARCHITECTURE.md      ← Tech decisions
│       ├── CODE_REVIEW.md       ← Quality rules
│       └── MANIFEST.md          ← This file
│
├── 📚 PROJECT INFO (Reference)
│   └── projectInfo/             ← Setup docs
│       ├── QUICKSTART.md
│       ├── SETUP.md
│       ├── DEPLOYMENT.md
│       ├── V1_FEATURES.md
│       ├── ROADMAP.md
│       └── README.md
│
├── 📦 DATABASE
│   └── scripts/
│       └── schema.sql           ← DB schema
│
├── 🔐 ENVIRONMENT
│   ├── .env.example             ← Template (share)
│   ├── .env.local               ← Real values (ignore)
│   └── .gitignore
│
├── 📋 META
│   ├── .copilot-instructions.md ← AI configuration
│   ├── OVERVIEW.md              ← Executive summary
│   ├── README.md                ← Link to projectInfo/
│   └── package.json
│
└── 🚀 GENERATED (Know exists but don't edit)
    ├── .next/                   ← Build output
    ├── node_modules/            ← Dependencies
    └── .eslintrc.json           ← Lint rules
```

---

## 🔴 Critical Files (Don't Touch)

Unless fixing bugs:
- ❌ `middleware.ts` (auth routing - fragile)
- ❌ `scripts/schema.sql` (db structure - manual update needed)
- ❌ `package.json` versions (coordinated)

---

## 🟢 Green Light Files (Edit Anytime)

Add features here:
- ✅ `src/app/` (new pages)
- ✅ `src/components/` (new components)
- ✅ `src/lib/actions.ts` (new server actions)
- ✅ `src/lib/types.ts` (new types)
- ✅ `src/lib/utils.ts` (new utilities)

---

## 📖 Documentation Map

**For Setup**:
- `projectInfo/QUICKSTART.md` - 15-minute setup
- `projectInfo/SETUP.md` - Detailed steps
- `projectInfo/DEPLOYMENT.md` - Deploy to prod

**For Development**:
- `.devtools/claude.md` - My instructions
- `.devtools/SKILLS.md` - Code patterns
- `.devtools/CODE_REVIEW.md` - Quality checklist
- `.devtools/ARCHITECTURE.md` - Tech decisions

**For Planning**:
- `projectInfo/V1_FEATURES.md` - What's done
- `projectInfo/ROADMAP.md` - What's next

**For Overview**:
- `OVERVIEW.md` - Executive summary
- `README.md` - Links to projectInfo/

---

## 🔄 Workflow

### Adding a Feature

1. **Check**: Read `projectInfo/ROADMAP.md`
2. **Plan**: Decide files to modify
3. **Code**: Follow `.devtools/SKILLS.md` patterns
4. **Test**: `npm run dev`
5. **Build**: `npm run build` (must pass)
6. **Commit**: Conventional commit message
7. **Deploy**: Vercel auto-deploys

### Code Review Before Commit

Run: `.devtools/CODE_REVIEW.md` checklist

✅ TypeScript strict?  
✅ Component marks (`'use client'`)?  
✅ Server Actions return union types?  
✅ Tailwind classes only?  
✅ No console.logs?  
✅ Spanish error messages?  

### Deployment Workflow

```
Feature branch → Push to GitHub → Vercel auto-builds & deploys
✅ If build passes → Live on vercel.app
❌ If build fails → Check logs, fix, push again
```

---

## 🎯 Code Organization Philosophy

### Why This Structure?

**Principle**: Keep what changes separate from what's stable

```
Stable:           Changing:
─────────         ──────────
config ✅         src/app/       ← Pages
scripts           src/components ← UI
src/types          src/lib/       ← Logic

Why?
- Config rarely changes
- App code constantly improves
- Easy to find similar files
- Clear responsibilities
```

### Naming Conventions

```typescript
// Files
PascalCase.tsx       ← Components
camelCase.ts         ← Logic/utils
CONSTANT_NAME        ← Variables

// Functions
handleClickEvent     ← Event handlers
getDataFromServer    ← Data fetchers
formatPriceAsARS     ← Formatters, utils

// Components
<CardItem />         ← UI piece
<CardGrid />         ← UI container
<NewCardForm />      ← Feature component
```

---

## ✅ Checklist for New Developer

- [ ] Read this MANIFEST.md
- [ ] Read `.devtools/claude.md`
- [ ] Read `.devtools/SKILLS.md`
- [ ] Run `npm install`
- [ ] Create `.env.local`
- [ ] Run `npm run dev`
- [ ] Check `projectInfo/` for questions

---

## 🐛 If Something Breaks

### Build Fails
```bash
npm run build
# Check error message
# Usually: missing dependency, TypeScript error, or env var

# Fix then retry:
npm run build  # Must pass
npm start      # Must work locally
git push       # Deploy
```

### Feature Not Working
```
1. Check console (F12)
2. Check network (F12 Network tab)
3. Check Supabase logs
4. Read error message (usually helpful)
5. Check .devtools/CODE_REVIEW.md
```

### Deployment Issue
```
1. Check Vercel dashboard → Build logs
2. Check if env vars set in Vercel
3. Check if .env.local is in .gitignore (should be)
4. Ask in GitHub Issues
```

---

## 📊 Metrics to Track

| What | Where | Target |
|------|-------|--------|
| Build time | Vercel logs | < 60s |
| Bundle size | `npm run build` | < 200kb |
| Type errors | `npm run build` | 0 |
| Lint errors | `npm run lint` | 0 |
| Test (manual) | `npm run dev` | All features work |

---

## 🚀 Deployment Checklist

Before pushing to main:
- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] `npm start` works locally
- [ ] Manual testing done (signup, create card)
- [ ] No console errors (F12)
- [ ] Commit message is clear
- [ ] `.env.local` NOT committed

---

## 🎓 Reading Order (New to Project)

**Day 1**:
1. This MANIFEST.md
2. `.devtools/claude.md`
3. `OVERVIEW.md`

**Day 2**:
1. `.devtools/ARCHITECTURE.md`
2. `projectInfo/V1_FEATURES.md`
3. Browse code in `src/lib/actions.ts`

**Day 3+**:
1. `.devtools/SKILLS.md` (while coding)
2. `.devtools/CODE_REVIEW.md` (before commit)
3. Build features!

---

## 📞 Help

| Need | Action |
|------|--------|
| Setup help | Read `projectInfo/QUICKSTART.md` |
| Code pattern | Check `.devtools/SKILLS.md` |
| Architecture Q | Read `.devtools/ARCHITECTURE.md` |
| Quality check | Use `.devtools/CODE_REVIEW.md` |
| Deployment Q | Read `projectInfo/DEPLOYMENT.md` |
| Feature idea | Check `projectInfo/ROADMAP.md` |

---

## 🎯 Project Philosophy

**Simple over Complex**: A feature that works > an abstraction  
**Secure by Default**: RLS + validation always  
**Type-Safe Always**: No `any` types  
**Semantic Naming**: Code reads like English  
**Mobile-First**: Test on phone  
**Spanish Native**: Everything in Spanish  

---

## 🏁 Expected Development Velocity

| Phase | Features | Time | Effort |
|-------|----------|------|--------|
| **V1** | MVP | Done | 40h |
| **V1.1** | Search+Filters | 2wks | 12h |
| **V2** | Payments | 2mo | 22h |

---

## ⭐ Special Notes

1. **Supabase**: Main data store. Learn RLS.
2. **Server Actions**: Never call from external services.
3. **Tailwind**: Single source of styling truth.
4. **TypeScript**: Strict mode always.
5. **Deployment**: Vercel handles everything.

---

## 🎓 You Should Know

- ✅ How to run `npm run dev`
- ✅ How to read TypeScript types
- ✅ How Server Actions work
- ✅ Basic Next.js App Router
- ✅ Tailwind CSS basics
- ✅ How Supabase auth works

---

**Status**: Active Development  
**Maintainers**: Team  
**Last Review**: March 2026

---

*This is your single source of truth for project structure and workflow.*

🏴‍☠️ **Go build great things.**
