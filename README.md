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
