# 📚 Project Information Hub

All setup, guides, and project info lives here.

## 🎯 Start Here

1. **[QUICKSTART.md](QUICKSTART.md)** - Get running in 15 minutes
2. **[SETUP.md](SETUP.md)** - Detailed setup with Supabase
3. **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deploy to production

## 📖 References

- **[ARCHITECTURE.md](../ARCHITECTURE.md)** - Tech decisions & why
- **[CODE_REVIEW.md](../CODE_REVIEW.md)** - Code quality checklist
- **[SKILLS.md](../SKILLS.md)** - Development patterns
- **[DEV_CLAUDE.md](../claude.md)** - My configuration

## 📂 Project Map

```
OnePieceMarketplace/
├── projectInfo/              ← You are here (setup docs)
├── .devtools/                ← Dev tools (claude.md, skills, etc)
├── app/                       ← Next.js pages
├── components/                ← React components
├── lib/                        ← Server logic & utilities
├── scripts/                    ← Database schema
├── package.json               ← Dependencies
└── .env.example               ← Template
```

## 🎯 Key Files

| File | Purpose |
|------|---------|
| `lib/actions.ts` | Server Actions (CRUD) |
| `lib/supabase-server.ts` | Auth & session |
| `lib/types.ts` | TypeScript interfaces |
| `middleware.ts` | Route protection |
| `app/page.tsx` | Home page |
| `scripts/schema.sql` | Database schema |

## 🚦 Status

- **V1**: ✅ Complete (V1.md)
- **V1.1**: 🔲 Planned (search, filters)
- **V2**: 🔲 Planned (payments, chat)

## 🤔 Questions?

| Question | Answer |
|----------|--------|
| How do I add a page? | Create in `app/feature/page.tsx` |
| How do I create a component? | Create in `components/Name.tsx` |
| How do I add server logic? | Add Server Action in `lib/actions.ts` |
| How do I deploy? | See DEPLOYMENT.md |
| How do I style? | Use Tailwind classes (no CSS files) |

---

**Last Updated**: March 2026  
**Maintained by**: Development Team
