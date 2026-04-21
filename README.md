# React Native Performance Lab

A hands-on performance lab I built to deeply understand React Native performance patterns — not by reading about them, but by seeing them break and fixing them myself.

Built with React Native CLI (v0.85.1, React 19) running on Android.

---

## What this is

Each lesson has an **unoptimized version** and an **optimized version** so you can feel the difference directly on device. No theory without evidence.

---

## Lessons

### 1. Re-render Hell
Unnecessary re-renders caused by passing new object/function references on every render. Fixed with `React.memo`.

### 2. FlatList Performance
Rendering 1000 items without optimization causes dropped frames. Fixed with `getItemLayout`, `removeClippedSubviews`, `maxToRenderPerBatch`, and `windowSize`.

### 3. Janky Animations
Animations that depend on the JS thread freeze under load. Fixed with `useNativeDriver: true`.

### 4. Expensive Computation
Recomputing 10,000 filtered items on every keystroke causes visible lag. Fixed with `useMemo`.

### 5. Image Performance
Default `<Image>` re-downloads on every render — no disk cache. Fixed with `@d11/react-native-fast-image` (Glide on Android, SDWebImage on iOS).

### 6. JS Thread vs UI Thread
Interactive demo showing exactly why animations freeze when the JS thread is blocked — and how moving animations to the UI thread with `useNativeDriver: true` fixes it completely.

### 7. useCallback
`React.memo` alone isn't enough — if the parent passes a new function reference on every render, the child re-renders anyway. `useCallback` caches the function so memo actually works.

---

## Hook Challenges

Alongside the lessons, I drilled the most misunderstood hooks through isolated code challenges:

### useMemo (3 challenges)
- Dashboard Stats — filter and aggregate user data
- Student Grade Calculator — compute averages from a large dataset
- Movie Theater Booking — derive seat availability from bookings

### useRef (5 challenges)
- Auto-focus input — `useRef` holds a native element, `.focus()` on mount
- Debounce auto-save — `useRef` holds a timer ID, `clearTimeout` cancels previous
- Scroll to position — `useRef` holds a FlatList, `.scrollToIndex()` on button press
- Track previous value — `useRef` holds a plain value, `useEffect` captures it after render
- Silent counter/flag — `useRef` counts without re-rendering, flushes to state on demand

---

## Key Concepts Drilled

| Concept | What I learned |
|---|---|
| `React.memo` | Prevents child re-renders when props haven't changed |
| `useMemo` | Caches expensive computed values across renders |
| `useCallback` | Caches function references so memo works correctly |
| `useRef` | Persists values/elements across renders without triggering re-renders |
| `useNativeDriver` | Moves animations off the JS thread onto the UI thread |
| FlatList optimization | `getItemLayout` + windowing props for large lists |
| FastImage | Disk + memory caching via native image libraries |
| JS/UI thread model | Why the bridge matters and how to work around it |

---

## Tech Stack

- React Native CLI 0.85.1
- React 19
- TypeScript
- React Navigation (Native Stack)
- @d11/react-native-fast-image
- Android (tested on API 36)

---

## Why I built this

I'm preparing to contribute to open source React Native projects and wanted to understand performance problems at a level where I can spot them in someone else's codebase, not just my own.

---

## Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

### Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

### Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

#### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

#### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

### Quick commands

```sh
1. npx react-native run-android
2. npx react-native start
3. Make sure you open Android Studio and then Virtual manager
```

### Step 3: Modify your app

Open `App.tsx` in your text editor of choice and make changes. When you save, your app will automatically update via [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

---

## Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

---

## Learn More

- [React Native Website](https://reactnative.dev)
- [Getting Started](https://reactnative.dev/docs/environment-setup)
- [Learn the Basics](https://reactnative.dev/docs/getting-started)
- [`@facebook/react-native`](https://github.com/facebook/react-native)
