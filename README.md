# @mertgulcann/rn-ui-kit

Cross-platform React Native UI kit. First component: **ConfirmationModal** (iOS-like UI on Android, native `Alert` on iOS).

Pure JavaScript/TypeScript — no custom native code, no `android/` / `ios/` folders, no Expo config plugin. Works in Expo and bare RN as long as peer deps are installed.

## Install

```bash
npm install @mertgulcann/rn-ui-kit
```

Required peers (already in most Expo apps):

- `react`, `react-native`
- `react-native-reanimated`
- `react-native-worklets`

Optional: `expo-blur` only if you import `@mertgulcann/rn-ui-kit/expo`.

## Usage (same as in-app hook)

No provider required for basic use:

```tsx
import { useConfirmationModal } from "@mertgulcann/rn-ui-kit";

function Screen() {
  const confirmation = useConfirmationModal();

  return (
    <>
      <Button
        onPress={() =>
          confirmation.show({
            title: "Çıkış Yap",
            message: "Çıkış yapmak istediğinize emin misiniz?",
            buttons: [
              { label: "İptal", role: "cancel", onPress: () => {} },
              { label: "Çıkış Yap", role: "destructive", onPress: () => {} },
            ],
          })
        }
      />
      {confirmation.modal}
    </>
  );
}
```

API: `{ show, hide, modal }` — identical to Pepapp’s `useConfirmationModal`.

## Optional: theme / haptics / blur (one-time at app root)

Only needed if you want Pepapp Unistyles colors, haptics, or expo-blur:

```tsx
import { RnUiProvider } from "@mertgulcann/rn-ui-kit";
import { UnistylesThemeBridge } from "@mertgulcann/rn-ui-kit/unistyles";
import { ExpoBlurBackdrop } from "@mertgulcann/rn-ui-kit/expo";
```

## Why no `android/` / `ios/` folders?

Those folders appear in **native modules** (`create-expo-module`, Turbo Modules, ViewManagers). This package only uses React Native’s built-in `Modal` + `Alert` and Reanimated — platform choice is in JS (`Platform.OS`). No native compile step, no autolinking.

## License

MIT
