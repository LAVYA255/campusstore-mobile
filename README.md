# CampusStore

My CampusStore app for the React Native course (Assignment 1, built in 5 milestones). It's a campus essentials app where you can browse stationery, snacks, study gear, bottles and hostel room stuff. It's only for browsing, so there's no cart, login or checkout.

## How to run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go on your phone. You can also press `a` for an Android emulator or `w` to open it in the browser.

## What I did in each milestone

### A1: Static home screen (`assignment-1`)
- Header with the app name, the tagline "Ready for your next class" and the campus location. The name and location are in one row using `flexDirection: 'row'`.
- A search box. It's a plain `TextInput` for now and isn't connected to any state yet.
- A `ScrollView` with the "Shop by Category" heading and a short intro line.
- The screen is wrapped in `SafeAreaView`, all styles are in `StyleSheet.create`, and all text is inside `<Text>`.

### A2: Search and category grid (`assignment-2`)
- The search box is now controlled with `useState` (`searchQuery`). The ✕ button only shows up when something is typed, and "Searching for: ..." appears when the trimmed text isn't empty. It doesn't filter anything yet.
- `src/data/categories.ts` has the `Category` type and 6 categories. I also added an `emoji` field so a card still shows something if its image doesn't load.
- `src/components/CategoryCard.tsx` takes a `category` and an `onPress` callback.
- Home loops over `categories` with `map` (using `id` as the key) and shows 2 cards per row with `flexWrap`.
- Tapping a card shows an alert with the category name.

### A3: Navigation (`assignment-3`)
- The root `src/app/_layout.tsx` is a `Stack`, and `src/app/(tabs)/_layout.tsx` has the Home and Explore tabs.
- There's one screen for every category: `src/app/category/[id].tsx`. It reads `id` with `useLocalSearchParams`, finds the category with `categories.find`, and sets the header title to `category?.name ?? 'Category'`.
- On Home, the alert is replaced with `router.push({ pathname: '/category/[id]', params: { id } })`.
- A wrong id like `/category/999` shows "Category not found" instead of crashing, and back goes to Home.

### A4: Products (`assignment-4`)
- `src/data/products.ts` has the `Product` type and 12 products. Every `categoryId` matches a real category `id`. The price is stored as a number and the ₹ sign is only added on screen.
- `src/components/ProductCard.tsx` takes `product` and `onAdd: (product: Product) => void`. Long names get cut off after 2 lines.
- The category screen gets its products with `products.filter(p => p.categoryId === id)` and shows them with `ScrollView` + `map`.
- ADD just shows an alert with the product name saying the cart is coming soon. There's no cart state.

### A5: FlatList catalog (`assignment-5`)
- I replaced ScrollView + map with a 2-column `FlatList`: `data`, `renderItem`, `keyExtractor={item => item.id}`, `numColumns={2}` and `columnWrapperStyle` for the spacing between the two cards.
- The category name and product count are in `ListHeaderComponent`.
- I left Lab Corner with no products on purpose so the empty state ("Nothing here yet") can be seen. A wrong id still shows the separate "Category not found" screen.
- ADD is still only an alert, and everything from A1 to A4 still works.
- Search now works live as you type. Matching products show up on Home with their ADD button (reusing `ProductCard`), and the category grid only keeps categories whose name or products match. For example "pen" shows Gel Pens and the Stationery card. If nothing matches, it says so.

## Navigation flow

```text
Root Stack
 ├─ (tabs)
 │   ├─ Home     search + category grid ── tap card ──┐
 │   └─ Explore  placeholder                          │
 └─ category/[id]  FlatList of products  <────────────┘
                   wrong id -> "Category not found"
```

## Folder structure

```text
src/
 ├─ app/
 │   ├─ _layout.tsx          root Stack
 │   ├─ (tabs)/
 │   │   ├─ _layout.tsx      Home / Explore tabs
 │   │   ├─ index.tsx        Home
 │   │   └─ explore.tsx
 │   └─ category/[id].tsx    category screen
 ├─ components/
 │   ├─ CategoryCard.tsx
 │   └─ ProductCard.tsx
 └─ data/
     ├─ categories.ts
     └─ products.ts
```

## Types

```ts
type Category = { id: string; name: string; image: string; emoji: string };

type Product = {
  id: string;
  categoryId: string; // matches Category.id
  name: string;
  price: number;      // in rupees, ₹ is added in the UI
  quantity: string;
  image: string;
};
```

## What I tested

| Test | What should happen |
| --- | --- |
| Type "pen" in search, letter by letter | Results narrow as I type. At "pen" only Gel Pens and the Stationery card are left. ✕ clears it and everything comes back |
| Type "xyz" | "Nothing matches" message |
| Type only spaces | No preview text |
| Open each of the 6 categories | Right title, and only that category's products |
| Open Lab Corner | "Nothing here yet", no crash |
| Open `/category/999` | "Category not found", and back goes to Home |
| Tap ADD | Alert with that product's name and "Cart is coming soon." |
| No internet for images | Emoji / "No image" shown instead |

`npm run typecheck` checks the TypeScript.

## Screenshots

Taken on my phone in Expo Go (the gear button is Expo's dev menu, not part of the app).

![Home](docs/screenshots/home.jpg)
![Snacks](docs/screenshots/category-snacks.jpg)
