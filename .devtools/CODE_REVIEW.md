# Code Review Checklist (Self & Peer)

Use before committing any code.

## TypeScript

- [ ] No `any` types (use `unknown` if needed)
- [ ] All function returns typed
- [ ] Interfaces exported from `lib/types.ts` or `types/index.ts`
- [ ] Generic types used when applicable
- [ ] No implicit `any`

## Components

- [ ] Proper `'use client'` / `'use server'` marks
- [ ] Props interface defined
- [ ] Event handlers prefixed with `handle` (e.g., `handleClick`)
- [ ] No console.logs (debug-only)
- [ ] Accessibility: `alt` texts, semantic HTML

## Server Actions

- [ ] Try-catch block present
- [ ] Returns union type `{ error: string } | T`
- [ ] Validates user auth with `auth.uid()`
- [ ] `revalidatePath()` called on mutations
- [ ] Error messages in Spanish

## Forms

- [ ] Validation on client (UX)
- [ ] Validation on server (security)
- [ ] Error messages show in UI
- [ ] Loading state shows while submitting
- [ ] Inputs cleared on success

## Performance

- [ ] Images use `next/image`
- [ ] No unused imports
- [ ] Server rendering used when possible
- [ ] API calls batched (reduce round-trips)
- [ ] Expensive operations cached

## Security

- [ ] No secrets in code (use env vars)
- [ ] SQL injection prevented (Supabase typed)
- [ ] CORS headers correct (if needed)
- [ ] Auth checks in Server Actions
- [ ] User data not leaked in errors

## Styling

- [ ] Only Tailwind classes (no CSS files except globals.css)
- [ ] Responsive design tested (mobile/tablet/desktop)
- [ ] Colors from theme vars
- [ ] No inline styles

## Testing Checklist

Before pushing:
- [ ] Component renders without errors
- [ ] Form submits successfully
- [ ] Auth flow works (login/register/logout)
- [ ] Responsive on mobile (DevTools)
- [ ] Error states handled
- [ ] No console errors/warnings

## File Organization

- [ ] Component file named `PascalCase.tsx`
- [ ] Exported with named export (not default)
- [ ] Props interface above component
- [ ] Functions ordered: Component → Helpers
- [ ] No unused code

## Naming Convention

```
❌ Bad          ✅ Good
onClick         handleClick
fn              getUserCards
data            cards
val             userEmail
temp            cardName
obj             {name, price}
```

## Git Commit Message Format

```
feat: Add search functionality
fix: Resolve card deletion auth bug
refactor: Optimize card grid rendering
docs: Update setup instructions
chore: Update dependencies

✅ Conventional Commits style
```

## Review Workflow

1. **Read code** - Does it make sense?
2. **Run locally** - Does it work?
3. **Check types** - TypeScript strict?
4. **Test UX** - Is it intuitive?
5. **Verify auth** - Is it secure?
6. **Commit** - Is message clear?

---

**Elite Code** = Passes this checklist without exceptions
