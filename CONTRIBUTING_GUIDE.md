# Open Source Contribution Guide

A reference for contributing to React Native open source projects.

## Getting Started with Any Open Source Repo

### 1. Fork & Clone
```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Install iOS Pods
```bash
cd ios && pod install && cd ..
```

### 4. Run on Android
```bash
npx react-native run-android
```

### 5. Run on iOS
```bash
npx react-native run-ios
```

### 6. Create a Branch for Your Fix
```bash
git checkout -b fix/your-fix-description
```

### 7. Make Your Changes, Then Push
```bash
git add .
git commit -m "fix: description of what you fixed and why"
git push origin fix/your-fix-description
```

### 8. Open a Pull Request
Go to GitHub and open a PR from your fork to the original repo.

---

## Rules Before Submitting a PR

- Always read the repo's `CONTRIBUTING.md` first
- Follow their code style and linting rules
- Write a clear PR description explaining the problem and your fix
- Reference any related issues with `Fixes #123`

---

## Good Repos to Contribute To

- `react-native-community` repos
- `react-navigation`
- `react-native-paper`
- `shopify/flash-list` (performance focused FlatList replacement)

---

## Commit Message Format

```
fix: add getItemLayout to improve FlatList scroll performance
feat: add useCallback to prevent unnecessary re-renders
perf: wrap ExpensiveComponent in React.memo
docs: update README with Android setup instructions
```

---

## Performance Issues to Look For in Any Repo

- FlatList missing `getItemLayout`
- Components not wrapped in `React.memo`
- Functions passed as props not wrapped in `useCallback`
- Animations not using `useNativeDriver: true`
- Images using default `<Image>` instead of `react-native-fast-image`
