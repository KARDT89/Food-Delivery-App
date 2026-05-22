# FoodDeliveryApp

A full-featured React Native food delivery UI built with Expo, demonstrating all major React Navigation patterns in one coherent app.

## Tech Stack

- **Expo** (SDK 56, blank-typescript template)
- **React Navigation v7**: Stack, Bottom Tabs, Drawer
- `@react-navigation/native-stack` — Stack navigation
- `@react-navigation/bottom-tabs` — Tab navigation
- `@react-navigation/drawer` — Drawer navigation
- `@expo/vector-icons` (Ionicons) — Tab + drawer icons
- `@react-native-async-storage/async-storage` — Auth persistence
- `react-native-gesture-handler`, `react-native-reanimated`, `react-native-screens`, `react-native-safe-area-context`

## How to Run Locally

```bash
git clone <your-repo-url>
cd FoodDeliveryApp
npm install
npx expo start
```

Scan the QR code with the Expo Go app (iOS / Android), or press `i` / `a` for simulator.

**Login**: any non-empty email + password (mock auth).

## Navigation Structure

```
NavigationContainer (deep linking: foodapp://)
│
├── [Unauthenticated] AuthStack (NativeStack)
│   └── LoginScreen
│
├── [Authenticated, not onboarded] OnboardingStack (NativeStack)
│   ├── OnboardingScreen  ← "Get Started" → replace → App
│   └── App (DrawerNavigator)
│
└── [Authenticated + onboarded] App (DrawerNavigator)
    ├── Tabs (BottomTabNavigator)           ← drawer item: Home
    │   ├── HomeStack (NativeStack)         ← tab: Home
    │   │   ├── HomeScreen
    │   │   ├── RestaurantDetailScreen      ← tab bar hidden
    │   │   └── CartScreen                 ← tab bar hidden
    │   ├── SearchScreen                   ← tab: Search
    │   ├── OrdersScreen                   ← tab: Orders (badge when cart > 0)
    │   └── ProfileScreen                  ← tab: Profile (opens drawer)
    ├── MyOrdersScreen                     ← drawer item
    ├── SettingsScreen                     ← drawer item
    └── HelpScreen                         ← drawer item
        [Logout button in custom drawer content]
```

> TLDraw diagram: https://www.tldraw.com/

## Programmatic Navigation Used

| Method | Where |
|--------|-------|
| `navigation.navigate(screen, params)` | Home → RestaurantDetail (passes `restaurantId`, `restaurantName`, `minOrder`) |
| `navigation.navigate('Cart')` | RestaurantDetail cart bar → Cart |
| `navigation.goBack()` | Cart empty state back button |
| `navigation.replace('App')` | Onboarding final slide → replaces self with App |
| `CommonActions.reset(...)` | Cart → places order → resets stack to Home |
| `navigation.openDrawer()` | Profile screen drawer button |

## Deep Linking

Scheme defined in `app.json`:
```json
"scheme": "foodapp"
```

Deep link config in `App.tsx` maps:
```
foodapp://restaurant/123  →  HomeStack > RestaurantDetail (restaurantId: "123")
```

**Test on device:**
```bash
npx uri-scheme open "foodapp://restaurant/123" --android
# or
npx uri-scheme open "foodapp://restaurant/123" --ios
```

**Test in Expo Go:**
```
exp+foodapp://expo-development-client/?url=...
```

## Auth Flow

1. App loads → reads `@foodapp_auth` from AsyncStorage
2. If no auth stored → shows `LoginScreen` (any creds work)
3. After login → checks `@foodapp_onboarded`:
   - Not onboarded → shows 3-slide `OnboardingScreen`
   - Already onboarded → skips straight to `DrawerNavigator`
4. Auth persists across app reloads
5. Logout clears `@foodapp_auth` → navigation auto-switches back to `LoginScreen`

## Hiding Tab Bar on Detail/Cart Screens

The tab bar is hidden on `RestaurantDetail` and `Cart` via the nested stack. Since these screens live inside `HomeStack` (which is a tab screen), the tab bar is naturally absent once you navigate deeper into the stack — React Navigation only shows the tab bar at the top-level tab screen. No explicit `tabBarStyle: { display: 'none' }` needed.

## Assumptions

- Auth is mock only — any non-empty email/password succeeds.
- Onboarding is shown once per install (persisted via AsyncStorage).
- Cart state is in-memory (not persisted across app restarts by design).
- Orders tab shows static mock data; real order history would require a backend.
- The deep-link restaurant ID `123` maps to a special "Deep Link Kitchen" restaurant in the mock data.

## Screenshots

_(Add screenshots from your device/simulator here)_
# Food-Delivery-App
