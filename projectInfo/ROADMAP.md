# Roadmap - V1.1 & V2

## 🎯 Vision

Build the most reliable One Piece TCG marketplace in Argentina.

## Version Timeline

| Version | Focus | Timeline |
|---------|-------|----------|
| **V1** | MVP (cards + auth) | ✅ Done |
| **V1.1** | Discovery (search + filters) | 2-3 weeks |
| **V2** | Community (payments + messaging) | 6-8 weeks |
| **V3** | Advanced (analytics + mobile) | 3+ months |

## V1.1 - Discovery Phase (Focus: Finding Cards)

### Priority 1️⃣

**Search Cards**
```
- Search by name
- Search by set
- Real-time results
- Highlight matches
Location: lib/actions.ts + new SearchCards component
```

**Filter Cards**
```
- By condition (mint, near-mint, etc)
- By price range
- Active filters display
- Clear all button
Location: Home page + new FilterPanel component
```

**Sorting**
```
- Sort by: newest, price low→high, price high→low
- Remember selection in URL
Location: cardGrid component
```

### Priority 2️⃣

**User Profiles (Public)**
```
- View seller's all cards
- See total cards + sales
- Click on seller from card
- Contact info (email)
Location: app/sellers/[id]/page.tsx
```

**Favorites/Wishlist**
```
- Save cards to wishlist
- View saved cards
- Get notified on price drop
- Local storage for now
Location: lib/actions.ts + WishlistButton component
```

### Priority 3️⃣

**Pagination**
```
- Cards per page: 12
- Load more button
- Better performance
Location: app/page.tsx + CardGrid
```

### Estimated Effort
- Search: 3 hours
- Filters: 2 hours
- Sorting: 1 hour
- User profiles: 4 hours
- Favorites: 2 hours
- **Total**: ~12 hours = 1 sprint

---

## V2 - Community Phase (Focus: Transactions)

### Messaging System
```typescript
// New table: messages
CREATE TABLE messages (
  id UUID,
  sender_id UUID,
  receiver_id UUID,
  card_id UUID,
  content TEXT,
  created_at TIMESTAMP
)

// Features:
- Direct messaging between buyers/sellers
- Notification system
- Message history
- Mark as read/unread
```

### Shopping Cart
```typescript
// New table: carts
CREATE TABLE carts (
  id UUID,
  user_id UUID,
  cards [] (array of card IDs),
  total_price NUMERIC,
  created_at TIMESTAMP
)

// UI:
- Add to cart button
- Cart page (/cart)
- Checkout flow
```

### Payment Integration (MercadoPago)

```bash
npm install mercadopago
```

```typescript
// API route: app/api/checkout/route.ts
export async function POST(req: Request) {
  const { cartItems } = await req.json()
  
  const preference = await mercadopagoClient.preferences.create({
    items: cartItems,
    back_urls: { ... }
  })
  
  return Response.json(preference)
}
```

### User Ratings & Reviews
```typescript
// New table: reviews
CREATE TABLE reviews (
  id UUID,
  reviewer_id UUID,
  seller_id UUID,
  rating (1-5),
  comment TEXT,
  created_at TIMESTAMP
)

// UI: ReviewForm, ReviewList, StarRating components
```

### Transaction History
```
- View past purchases
- Track orders
- Seller sales dashboard
- Revenue stats
```

### Estimated Effort
- Messaging: 8 hours
- Cart: 4 hours
- Payments: 6 hours
- Reviews: 4 hours
- **Total**: ~22 hours = 3 sprints

---

## V3 - Advanced Phase (Focus: Scale)

### Real-time Updates
```typescript
// Supabase Realtime subscriptions
const subscription = supabase
  .from('cards')
  .on('*', payload => console.log(payload))
  .subscribe()
```

### Analytics Dashboard (Seller)
```
- Total revenue
- Top selling cards
- Price trends
- Visitor stats
```

### Mobile App
```
React Native with Expo
- Shared TypeScript code
- Same backend
- Push notifications
```

### AI-powered Recommendations
```
- Similar cards
- Popular cards
- Trending prices
- Price predictions
```

### Internationalization
```
- Portuguese (Brazil)
- English
- Currency conversion
```

---

## 🛠️ How to Add Features

### Process
1. Create new branch: `feature/search-cards`
2. Create components in `components/`
3. Add Server Actions in `lib/actions.ts`
4. Add types in `lib/types.ts`
5. Create page if needed in `app/`
6. Test locally
7. PR + deploy

### Code Template for New Feature

```typescript
// 1. Add type
interface SearchQuery {
  q: string
  filters?: FilterType
}

// 2. Server Action
'use server'
export async function searchCards(query: SearchQuery) {
  const supabase = await createClient()
  return supabase.from('cards')
    .select()
    .ilike('name', `%${query.q}%`)
}

// 3. Component
'use client'
export function SearchCards() {
  const [results, setResults] = useState([])
  
  const handleSearch = async (q: string) => {
    setResults(await searchCards({ q }))
  }
  
  return (...)
}

// 4. Use in page
// app/page.tsx
export default async function Home() {
  return <SearchCards />
}
```

---

## 📊 Development Velocity

| Metric | V1 | V1.1 | V2 |
|--------|----|----|---|
| Sprint length | 2 weeks | 2 weeks | 3 weeks |
| Person-hours | 40 | 12 | 22 |
| Total hours | 40 | 12 | 22 |
| Features | 7 | 5 | 4 |

---

## 🤔 What Gets Deprioritized?

❌ **Not planned** (unless user request):
- Admin dashboard
- Bulk import from CSV
- Card grading integration
- Insurance/shipping
- Subscription model
- API for third parties

---

## 💬 Feedback Loop

After each release:
1. Collect user feedback
2. Prioritize next features
3. Update roadmap
4. Communicate via in-app banner

---

**Last Updated**: March 2026  
**Questions?** Check projectInfo/README.md
