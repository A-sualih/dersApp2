# 🌟 መንሀጁ ሳሊኪን 2 (ክፍል 36-85) - Completely New Standalone App

This application has been configured as a **completely independent standalone app** so that it **will not overwrite or update your previous app** (`መንሀጁ ሳሊኪን 1-35`). Both applications can be installed and used simultaneously on any Android device!

---

## 📱 App Identification & Configuration

| Setting | Value |
|---|---|
| **App Name** | መንሀጁ ሳሊኪን 2 |
| **Package ID (Android)** | `com.menhajalsalikin2` *(Separate from `com.menhajalsalikin`)* |
| **Bundle ID (iOS)** | `com.menhajalsalikin2` |
| **Slug** | `menhajalsalikin2` |
| **URL Scheme** | `menhajalsalikin2` |
| **EAS Project ID** | `2b50c88f-7a92-4f76-9214-31702ab73eca` |
| **EAS Dashboard** | [expo.dev/accounts/expogo1122/projects/menhajalsalikin2](https://expo.dev/accounts/expogo1122/projects/menhajalsalikin2) |
| **Expo SDK** | `57.0.31` |
| **Content** | 50 Audio Lessons (Parts 36–85) + 1 Book PDF |

---

## 🛠️ Native Android Directory

The `android/` directory was completely cleared and regenerated from scratch:
- `android/app/build.gradle`:
  - `namespace`: `com.menhajalsalikin2`
  - `applicationId`: `com.menhajalsalikin2`
- `android/app/src/main/res/values/strings.xml`:
  - `app_name`: `መንሀጁ ሳሊኪን 2`

---

## 🚀 How to Build the New APK

### Option 1: Via EAS Cloud (Recommended)
Run the build command directly in your terminal:
```cmd
npx eas build -p android --profile preview
```
Or run `.\build.bat` and select **Option 4** (Build APK).

### Option 2: Local Android Build
```cmd
npx expo run:android
```
