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
