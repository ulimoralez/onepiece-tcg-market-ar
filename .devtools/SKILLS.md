# OnePieceMarket Skill Set

**Specialization**: Full-stack marketplace development  
**Framework**: Next.js 15 + TypeScript + Supabase  
**Focus**: Elite code, token efficiency, production-ready

## Quick Reference

### When to Use Each Skill

| Task | Action | File |
|------|--------|------|
| Add new page | Create in `app/` with proper layout | `app/feature/page.tsx` |
| New component | Create in `components/` (Client/Server explicit) | `components/Name.tsx` |
| Server logic | Add Server Action in `lib/actions.ts` | `lib/actions.ts` |
| New type | Add to `lib/types.ts` or `types/index.ts` | Above files |
| Styling | Use Tailwind classes, no CSS files | Component classNames |
| Auth route | Middleware handles it automatically | See middleware.ts |
| Error handling | Return union: `{ error: string } \| T` | In actions + components |

### Code Patterns

**Server Action Template**
```typescript
'use server'

export async function actionName(input: Type): Promise<ResultType | { error: string }> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }
    
    // Logic here
    
    revalidatePath('/')
    return result
  } catch (error) {
    return { error: 'Message' }
  }
}
```

**Client Component + Server Action**
```typescript
'use client'

import { useState } from 'react'
import { actionName } from '@/lib/actions'

export function Component() {
  const [loading, setLoading] = useState(false)
  
  const handleSubmit = async (data: Type) => {
    setLoading(true)
    const result = await actionName(data)
    if ('error' in result) {
      // Handle error
    } else {
      // Handle success
    }
    setLoading(false)
  }
}
```

**Type-Safe Database**
```typescript
interface Card {
  id: string
  user_id: string
  name: string
  // ... all fields
}

const { data, error } = await supabase
  .from('cards')
  .select('*')
  .eq('user_id', userId)

if (error) throw error
const cards: Card[] = data || []
```

## Performance Rules

1. **Image Optimization**
   ```typescript
   import Image from 'next/image'
   <Image src={url} alt="card" width={300} height={400} />
   ```

2. **Server-Side Rendering**
   - Default to Server Components
   - Mark interactive with `'use client'`
   - Use Server Actions for mutations

3. **Caching**
   ```typescript
   export const revalidate = 60 // Cache 60s
   revalidatePath('/') // Invalidate on change
   ```

4. **Bundle Size**
   - No large libraries
   - Tree-shake unused code
   - Keep component count low

## Debugging Checklist

```
❓ Component not rendering?
→ Check 'use client' / 'use server' marks
→ Check useEffect dependencies

❓ Data not updating?
→ Check revalidatePath() called
→ Check user auth state

❓ Images not loading?
→ Check NEXT_PUBLIC_SUPABASE_URL correct
→ Check Storage bucket is public
→ Check image URL format

❓ Auth not working?
→ Check .env.local has keys
→ Check Supabase enabled Auth
→ Check middleware.ts protecting routes

❓ Server Action failing?
→ Check 'use server' directive
→ Check error object returned
→ Check async/await properly used
```

## Optimal Token Usage

- **Variables naming** is comment-free documentation
- **Type signatures** describe intent
- **Function names** are self-documenting
- **Error messages** provide context
- **No redundant comments**

Example:
```typescript
// ❌ Wasteful
// Check if user exists
const exists = user !== null

// ✅ Optimal
const userExists = user !== null
```

## Database Queries (Optimized)

```typescript
// ✅ Efficient - Select needed fields only
const { data } = await supabase
  .from('cards')
  .select('id, name, price')
  .limit(10)

// ❌ Wasteful - Full select
const { data } = await supabase
  .from('cards')
  .select('*')
```

---

**Prompt Design**: Minimal input, maximum output  
**Code Style**: Semantic, type-safe, optimized  
**Deliverables**: Production-ready features
